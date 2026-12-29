#!/usr/bin/env python3
"""Counts how many people play Gyros of the World. Only sums are kept: nothing here belongs to one phone.

Once a day every phone says only the day it last said so (empty the first time). From that alone the players of any
stretch of days can be counted once each, without a name or a number for the phone. While the game is open it also says
"still here" every two minutes, with a random word that is new every time the game opens and is never written down.

  bg/gyros/v1/cnt/in        a phone -> here      {n, p}
  bg/gyros/v1/cnt/ok/<n>    here -> that phone   {d}   (n is a new random word every time)
  bg/gyros/v1/cnt/on        a phone -> here      {n}      still open ({n, x: 1}: just closed)
  bg/gyros/v1/cnt/ask       the owner's window   {n, t, m}   m = signature made with the owner's code
  bg/gyros/v1/cnt/ans/<n>   here -> the window   {c, s}      sealed with the same code

It opens no port. Python standard library only.
  gyros_count.py            run
  gyros_count.py --status   the numbers
  gyros_count.py --code     the owner's code
"""
import datetime, hashlib, hmac, json, os, re, secrets, socket, sys, time
from zoneinfo import ZoneInfo

HOST, PORT = os.environ.get('MQTT_HOST', '127.0.0.1'), int(os.environ.get('MQTT_PORT', '1884'))
DATA = os.environ.get('DATA', '/var/lib/gyros-count')
ROOT = 'bg/gyros/v1/cnt/'
KEEP = 400                      # days
GONE = float(os.environ.get('GONE', '300'))   # seconds without a word: not online any more
PER_MINUTE, PER_DAY = 600, 50_000   # more than this is not people
WORD = re.compile(r'^[0-9a-f]{16,40}$')
AZ = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'


def day():
    return datetime.datetime.now(ZoneInfo('Europe/Athens')).date().toordinal()


def write(path, text, mode=0o600):
    with open(path + '~', 'w') as h:
        os.chmod(path + '~', mode)
        h.write(text)
        h.flush()
        os.fsync(h.fileno())
    os.replace(path + '~', path)


def code():
    p = f'{DATA}/code'
    if not os.path.exists(p):
        write(p, ''.join(secrets.choice(AZ) for _ in range(12)))
    with open(p) as h:
        return h.read().strip()


class Count:
    def __init__(self):
        self.path = f'{DATA}/count.json'
        self.o = {'start': day(), 'total': 0, 'days': {}, 'words': {}}
        for p in (self.path, self.path + '.old'):
            try:
                with open(p) as h:
                    o = json.load(h)
                if isinstance(o['days'], dict) and isinstance(o['total'], int) and isinstance(o['words'], dict):
                    self.o = o
                    break
            except (OSError, ValueError, KeyError, TypeError):
                continue
        self.minute, self.n, self.here = 0, 0, {}

    def add(self, raw):
        """Counts one message. Returns the word to answer to, or None."""
        try:
            o = json.loads(raw)
            n, p = o.get('n'), o.get('p')
        except (ValueError, AttributeError, UnicodeDecodeError, RecursionError):
            return None
        t = day()
        whole = lambda x: isinstance(x, int) and not isinstance(x, bool)
        if not (isinstance(n, str) and WORD.match(n) and (p is None or whole(p))):
            return None
        if n in self.o['words'] or p is not None and p >= t:     # already counted: only the answer was lost
            return n
        if time.time() // 60 != self.minute:
            self.minute, self.n = time.time() // 60, 0
        self.n += 1
        d = self.o['days'].setdefault(str(t), {'n': 0, 'new': 0, 'last': {}})
        if self.n > PER_MINUTE or d['n'] >= PER_DAY:
            return None
        if p is not None and p < self.o['start']:
            p = self.o['start']
        d['n'] += 1
        if p is None:
            d['new'] += 1
            self.o['total'] += 1
        else:
            d['last'][str(p)] = d['last'].get(str(p), 0) + 1
        self.o['words'][n] = t
        self.o['words'] = {k: x for k, x in self.o['words'].items() if x >= t - 2}
        for k in [k for k in self.o['days'] if int(k) < t - KEEP]:
            del self.o['days'][k]
        self.save()
        return n

    def save(self):
        if os.path.exists(self.path) and (not os.path.exists(self.path + '.old') or time.time() - os.path.getmtime(self.path + '.old') > 86400):
            with open(self.path) as h:
                write(self.path + '.old', h.read())
        write(self.path, json.dumps(self.o))

    def players(self, days):
        """Different phones in the last so many days: each is counted at its first message of the stretch."""
        t, x = day(), 0
        first = t - days + 1
        for k, d in self.o['days'].items():
            if int(k) >= first:
                x += d['new'] + sum(c for p, c in d['last'].items() if int(p) < first)
        return x

    def report(self):
        t = day()
        g = lambda i: self.o['days'].get(str(t - i)) or {'n': 0, 'new': 0}
        a, b = g(0), g(1)
        return {'day': datetime.date.fromordinal(t).isoformat(), 'since': datetime.date.fromordinal(self.o['start']).isoformat(),
                'today': a['n'], 'new': a['new'], 'yesterday': b['n'], 'week': self.players(7), 'month': self.players(30), 'total': self.o['total'],
                'on': self.online(), 'top': self.o.get('top', [0, 0])[1] if self.o.get('top', [0, 0])[0] == t else 0,
                'days': [[g(i)['n'], g(i)['new']] for i in range(29, -1, -1)]}

    def online(self):
        self.here = {k: x for k, x in self.here.items() if time.time() - x < GONE}
        return len(self.here)

    def still(self, raw):
        try:
            o = json.loads(raw)
            n, x = o['n'], o.get('x')
        except (ValueError, KeyError, TypeError, AttributeError, UnicodeDecodeError, RecursionError):
            return
        if not (isinstance(n, str) and WORD.match(n)):
            return
        if x:
            self.here.pop(n, None)
            return
        if n not in self.here and len(self.here) >= 20_000:
            return
        self.here[n] = time.time()
        on, t = self.online(), day()
        top = self.o.get('top', [0, 0])
        if top[0] != t or on > top[1]:
            self.o['top'] = [t, on]
            self.save()


def sign(key, s):
    return hmac.new(key.encode(), s if isinstance(s, bytes) else s.encode(), hashlib.sha256)


def seal(key, n, o):
    raw = json.dumps(o, separators=(',', ':')).encode()
    pad = b''.join(sign(key, f'pad:{n}:{i}').digest() for i in range(len(raw) // 32 + 1))
    c = bytes(x ^ y for x, y in zip(raw, pad)).hex()
    return {'c': c, 's': sign(key, f'ans:{n}:{c}').hexdigest()}


class Desk:
    """Answers the owner's window."""
    def __init__(self, count, key):
        self.count, self.key, self.bad = count, key, []

    def ask(self, raw):
        try:
            o = json.loads(raw)
            n, t, m = o['n'], o['t'], o['m']
            if not (isinstance(n, str) and WORD.match(n) and isinstance(t, int) and isinstance(m, str) and re.match('^[0-9a-f]{64}$', m)):
                return None
        except (ValueError, KeyError, TypeError, UnicodeDecodeError, RecursionError):
            return None
        self.bad = [x for x in self.bad if time.time() - x < 60]
        if len(self.bad) >= 20:
            return None
        if abs(time.time() - t / 1000) > 86400 or not hmac.compare_digest(m, sign(self.key, f'ask:{n}:{t}').hexdigest()):
            self.bad.append(time.time())
            return n, {'no': 1}
        return n, seal(self.key, n, self.count.report())


def text(s):
    b = s.encode()
    return len(b).to_bytes(2, 'big') + b


def packet(head, body=b''):
    n, out = len(body), bytes([head])
    while True:
        d, n = n % 128, n // 128
        out += bytes([d | (128 if n else 0)])
        if not n:
            return out + body


def alive():
    a = os.environ.get('NOTIFY_SOCKET')
    if a:
        try:
            with socket.socket(socket.AF_UNIX, socket.SOCK_DGRAM) as s:
                s.sendto(b'READY=1\nWATCHDOG=1', '\0' + a[1:] if a[0] == '@' else a)
        except OSError:
            pass


def run(count, desk):
    s = socket.create_connection((HOST, PORT), 10)
    s.settimeout(20)
    s.sendall(packet(0x10, text('MQTT') + bytes([4, 2, 0, 90]) + text(f'gyros-count-{os.getpid()}')))
    buf, pong, ping = b'', time.time(), time.time()
    while True:
        try:
            d = s.recv(65536)
            if not d:
                raise ConnectionError('closed')
            buf += d
        except socket.timeout:
            pass
        if time.time() - pong > 150:
            raise ConnectionError('no answer')
        if time.time() - ping > 30:
            ping = time.time()
            s.sendall(packet(0xc0))
        while len(buf) > 1:
            n, m, i = 0, 1, 1
            while i < len(buf) and i < 5:
                n += (buf[i] & 127) * m
                m *= 128
                i += 1
                if buf[i - 1] < 128:
                    break
            if buf[i - 1] >= 128 or len(buf) < i + n:
                break
            head, body, buf = buf[0], buf[i:i + n], buf[i + n:]
            if head == 0x20:
                if body[1]:
                    raise ConnectionError('refused')
                s.sendall(packet(0x82, b'\0\1' + text(ROOT + 'in') + b'\0' + text(ROOT + 'ask') + b'\0' + text(ROOT + 'on') + b'\0') + packet(0xc0))
            elif head == 0x90:
                print('connected', flush=True)
            elif head == 0xd0:
                pong = time.time()
                alive()
            elif head >> 4 == 3 and not head & 1:
                k = int.from_bytes(body[:2], 'big')
                t, raw = body[2:2 + k].decode('utf-8', 'replace'), body[2 + k:]
                if len(raw) > 600:
                    continue
                if t == ROOT + 'in':
                    w = count.add(raw)
                    if w:
                        s.sendall(packet(0x30, text(f'{ROOT}ok/{w}') + json.dumps({'d': day()}).encode()))
                elif t == ROOT + 'on':
                    count.still(raw)
                elif t == ROOT + 'ask':
                    r = desk.ask(raw)
                    if r:
                        s.sendall(packet(0x30, text(f'{ROOT}ans/{r[0]}') + json.dumps(r[1]).encode()))


def status():
    r = Count().report()
    print(f"Ο Γύρος του Κόσμου, από {r['since']}")
    for k, n in (('top', 'μαζί online, το πιο πολύ σήμερα'), ('today', 'σήμερα'), ('new', 'νέοι σήμερα'), ('yesterday', 'χθες'), ('week', '7 μέρες'), ('month', '30 μέρες'), ('total', 'συνολικά')):
        print(f'  {n:34}{r[k]:>8}')


def main():
    os.makedirs(DATA, exist_ok=True)
    if '--status' in sys.argv:
        return status()
    if '--code' in sys.argv:
        return print(code())
    count, wait = Count(), 1
    desk = Desk(count, code())
    while True:
        t = time.time()
        try:
            run(count, desk)
        except OSError as e:
            wait = 1 if time.time() - t > 60 else min(wait * 2, 30)
            print(f'message server: {e}; again in {wait} s', flush=True)
        alive()
        time.sleep(wait)


if __name__ == '__main__':
    sys.exit(main())
