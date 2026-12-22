#!/usr/bin/env python3
"""Keeps the cloud saves of the games on the disk.

The games send their saves to the board-games message server on this machine (mosquitto-bg), which holds them only in
memory. This service listens there, writes every save to a file, and puts back whatever is missing after a restart.

Kept, for every game, today's and tomorrow's:   bg/<game>/[v1/]save/<id>   and   bg/<game>/[v1/]acct/<id>
and the all-time ranks of Endless Highway Dodge: bg/highway/lb/<id>

It opens no port and changes nothing of the games or of the message server. Python standard library only.
  game_saves.py            run
  game_saves.py --status   what is kept
"""
import json, os, re, shutil, socket, sys, tarfile, time

HOST, PORT = os.environ.get('MQTT_HOST', '127.0.0.1'), int(os.environ.get('MQTT_PORT', '1884'))
DATA = os.environ.get('DATA', '/var/lib/game-saves')
FILTERS = ['bg/+/save/+', 'bg/+/acct/+', 'bg/+/+/save/+', 'bg/+/+/acct/+', 'bg/highway/lb/+']
NAME = re.compile(r'^bg/([a-z0-9_-]{2,40})/(?:v\d{1,3}/)?(save|acct)/[A-Za-z0-9_-]{4,64}$|^bg/(highway)/(lb)/[A-Za-z0-9_-]{4,64}$')
COPIES, COPY_EVERY = 5, 6 * 3600   # older copies of each save, at least 6 hours apart
DAYS = 14                          # daily archives of everything
YOUNG = 3600                       # deleted within an hour of its birth: a test cleaning up, let it go
MAX_ONE, MAX_FILES, MAX_ALL = 300_000, 60_000, 1_500_000_000
BATCH = 100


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


def strings(raw, *keys):
    try:
        o = json.loads(raw)
    except (ValueError, UnicodeDecodeError):
        return False
    return isinstance(o, dict) and all(isinstance(o.get(k), str) and o[k] for k in keys)


def good(topic, raw):
    """True if the game itself could have sent this. Games not named here are kept as they come."""
    if not raw or len(raw) > MAX_ONE:
        return False
    game, kind = [x for x in NAME.match(topic).groups() if x]
    if kind == 'acct' and game in ('gyros', 'dungeondraft'):
        return strings(raw, 'salt', 'wrapP', 'rsalt', 'wrapR')
    if game == 'gyros':
        return strings(raw, 'd', 'dev')
    if game == 'dungeondraft':
        return strings(raw, 's')
    if game == 'highway':
        return strings(raw, 'n') if kind == 'lb' else raw.startswith(b'HWSAVE1\n')
    return True


def write(path, raw):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path + '~', 'wb') as h:
        h.write(raw)
        h.flush()
        os.fsync(h.fileno())
    os.replace(path + '~', path)


class Store:
    def __init__(self):
        self.now, self.born, self.size = {}, {}, 0
        base = f'{DATA}/now'
        os.makedirs(base, exist_ok=True)
        for d, _, files in os.walk(base):
            for f in files:
                p = os.path.join(d, f)
                t = os.path.relpath(p, base)
                if NAME.match(t):
                    with open(p, 'rb') as h:
                        raw = h.read()
                    for i in range(1, COPIES + 1):   # spoiled on the disk: take the newest good copy
                        if good(t, raw):
                            break
                        c = f'{DATA}/old/{t}.{i}'
                        if os.path.exists(c):
                            with open(c, 'rb') as h:
                                raw = h.read()
                    if good(t, raw):
                        self.now[t] = raw
                        self.size += len(raw)

    def put(self, t, raw):
        old = self.now.get(t)
        if old == raw:
            return
        if (old is None and len(self.now) >= MAX_FILES) or self.size + len(raw) > MAX_ALL:
            print('full: a new save was not kept', flush=True)
            return
        if old is None:
            self.born[t] = time.time()
        else:
            p = f'{DATA}/old/{t}'
            if not os.path.exists(p + '.1') or time.time() - os.path.getmtime(p + '.1') > COPY_EVERY:
                for i in range(COPIES - 1, 0, -1):
                    if os.path.exists(f'{p}.{i}'):
                        os.replace(f'{p}.{i}', f'{p}.{i + 1}')
                write(p + '.1', old)
        write(f'{DATA}/now/{t}', raw)
        self.now[t] = raw
        self.size += len(raw) - len(old or b'')

    def drop(self, t):
        self.size -= len(self.now.pop(t))
        self.born.pop(t, None)
        os.remove(f'{DATA}/now/{t}')

    def daily(self):
        d = f'{DATA}/daily'
        os.makedirs(d, exist_ok=True)
        p = time.strftime(f'{d}/saves-%Y-%m-%d.tar.gz')
        if os.path.exists(p):
            return
        with tarfile.open(p + '~', 'w:gz') as z:
            z.add(f'{DATA}/now', 'now')
        os.replace(p + '~', p)
        for f in sorted(f for f in os.listdir(d) if f.endswith('.tar.gz'))[:-DAYS]:
            os.remove(f'{d}/{f}')


def alive():
    """Tells systemd that all is well; without it for a few minutes, systemd starts the service again."""
    a = os.environ.get('NOTIFY_SOCKET')
    if a:
        try:
            with socket.socket(socket.AF_UNIX, socket.SOCK_DGRAM) as s:
                s.sendto(b'READY=1\nWATCHDOG=1', '\0' + a[1:] if a[0] == '@' else a)
        except OSError:
            pass


def run(store):
    s = socket.create_connection((HOST, PORT), 10)
    s.settimeout(20)
    s.sendall(packet(0x10, text('MQTT') + bytes([4, 2, 0, 90]) + text(f'game-saves-{os.getpid()}')))
    buf, seen, state, todo, batch, back = b'', set(), 'start', [], [], 0
    pong = ask = time.time()

    def send(t):
        s.sendall(packet(0x31, text(t) + store.now[t]))

    def subscribe(topics):
        s.sendall(packet(0x82, b'\0\1' + b''.join(text(t) + b'\0' for t in topics)) + packet(0xc0))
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
        if time.time() - ask > 30 and state == 'on':
            ask = time.time()
            s.sendall(packet(0xc0))
            store.daily()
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
                state = 'reading'
                subscribe(FILTERS)
            elif head >> 4 == 3:
                k = int.from_bytes(body[:2], 'big')
                t, raw = body[2:2 + k].decode('utf-8', 'replace'), body[2 + k:]
                if not NAME.match(t):
                    continue
                if good(t, raw):
                    seen.add(t)
                    store.put(t, raw)
                elif t in store.now:
                    if not raw and time.time() - store.born.get(t, 0) < YOUNG:
                        store.drop(t)
                    elif state == 'on':              # wiped or spoiled by someone: the good one goes back
                        send(t)
            elif head == 0xd0:
                pong = time.time()
                alive()
                if state == 'reading':               # what the message server still had has arrived
                    todo, state = [t for t in store.now if t not in seen], 'checking'
                elif state == 'checking':
                    for t in batch:                  # asked for one by one and still nothing: it is really gone
                        if t not in seen and t in store.now:
                            send(t)
                            back += 1
                    if batch:
                        s.sendall(packet(0xa2, b'\0\2' + b''.join(text(t) for t in batch)))
                if state == 'checking':
                    batch, todo = todo[:BATCH], todo[BATCH:]
                    if batch:
                        subscribe(batch)
                    else:
                        state, seen = 'on', set()
                        print(f'connected: {len(store.now)} files kept, {back} put back', flush=True)
                        store.daily()


def status():
    games = {}
    for d, _, files in os.walk(f'{DATA}/now'):
        for f in files:
            p = os.path.join(d, f)
            m = NAME.match(os.path.relpath(p, f'{DATA}/now'))
            if m:
                game, kind = [x for x in m.groups() if x]
                g = games.setdefault(game, {'save': 0, 'acct': 0, 'lb': 0, 't': 0})
                g[kind] += 1
                g['t'] = max(g['t'], os.path.getmtime(p))
    print(f"{'παιχνίδι':16}{'saves':>7}{'λογαριασμοί':>13}{'κατατάξεις':>12}  τελευταία αλλαγή")
    for k, g in sorted(games.items()):
        print(f"{k:16}{g['save']:>7}{g['acct']:>13}{g['lb']:>12}  {time.strftime('%d/%m/%Y %H:%M', time.localtime(g['t']))}")
    if not games:
        print('κανένα save ακόμα')
    z = sorted(os.listdir(f'{DATA}/daily')) if os.path.isdir(f'{DATA}/daily') else []
    print(f"ημερήσια αντίγραφα: {len(z)}" + (f", τελευταίο {z[-1]}" if z else ''))
    print(f"ελεύθερος χώρος στον δίσκο: {shutil.disk_usage(DATA).free // 10 ** 9} GB")


def main():
    if '--status' in sys.argv:
        return status()
    store, wait = Store(), 1
    while True:
        t = time.time()
        try:
            run(store)
        except OSError as e:
            wait = 1 if time.time() - t > 60 else min(wait * 2, 30)
            print(f'message server: {e}; again in {wait} s', flush=True)
        alive()
        time.sleep(wait)


if __name__ == '__main__':
    sys.exit(main())
