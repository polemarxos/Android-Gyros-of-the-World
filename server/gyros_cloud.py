#!/usr/bin/env python3
"""Keeps the cloud saves of Gyros of the World on the disk.

The game sends its saves to the board-games message server on this machine, which holds them only in memory.
This small service listens there, only under bg/gyros/v1/, writes every save to a file, and puts back whatever is
missing after a restart. It opens no port and touches nothing of the other games. The saves are sealed on the
phone: nobody can read them here. Python standard library only.
"""
import json, os, re, socket, sys, time

HOST, PORT = os.environ.get('MQTT_HOST', '127.0.0.1'), int(os.environ.get('MQTT_PORT', '1884'))
DATA = os.environ.get('DATA', '/var/lib/gyros-cloud')
ROOT = 'bg/gyros/v1/'
KEEP = 5                 # older copies of each save
MAX_FILES = 40000        # accounts and saves together, so nobody can fill the disk
NAME = re.compile(r'^(acct|save)/([0-9a-f]{24})$')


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


def good(kind, raw):
    """True for something the game itself could have sent."""
    if not raw or len(raw) > 60000:
        return False
    try:
        o = json.loads(raw)
        need = ('salt', 'wrapP', 'rsalt', 'wrapR') if kind == 'acct' else ('d', 'dev')
        return isinstance(o, dict) and all(isinstance(o.get(k), str) and o[k] for k in need)
    except (ValueError, UnicodeDecodeError):
        return False


class Store:
    def __init__(self):
        self.now = {}
        for kind in ('acct', 'save'):
            os.makedirs(f'{DATA}/{kind}', exist_ok=True)
            for f in os.listdir(f'{DATA}/{kind}'):
                if NAME.match(f'{kind}/{f}'):
                    with open(f'{DATA}/{kind}/{f}', 'rb') as h:
                        self.now[f'{kind}/{f}'] = h.read()

    def put(self, name, raw):
        old = self.now.get(name)
        if old == raw or (old is None and len(self.now) >= MAX_FILES):
            return
        p = f'{DATA}/{name}'
        if old is not None:
            # copies move one place at most every 6 hours, so five of them reach back at least a day
            if not os.path.exists(p + '.1') or time.time() - os.path.getmtime(p + '.1') > 6 * 3600:
                for i in range(KEEP - 1, 0, -1):
                    if os.path.exists(f'{p}.{i}'):
                        os.replace(f'{p}.{i}', f'{p}.{i + 1}')
                with open(p + '.1', 'wb') as h:
                    h.write(old)
        with open(p + '.new', 'wb') as h:
            h.write(raw)
            h.flush()
            os.fsync(h.fileno())
        os.replace(p + '.new', p)
        self.now[name] = raw


def run(store):
    s = socket.create_connection((HOST, PORT), 10)
    s.settimeout(30)
    s.sendall(packet(0x10, text('MQTT') + bytes([4, 2, 0, 90]) + text(f'gyros-cloud-{os.getpid()}')))
    buf, seen, ready, pinged, asked = b'', set(), False, time.time(), time.time()

    def send(name):
        s.sendall(packet(0x31, text(ROOT + name) + store.now[name]))
    while True:
        try:
            d = s.recv(65536)
            if not d:
                raise ConnectionError('closed')
            buf += d
        except socket.timeout:
            pass
        if time.time() - pinged > 200:
            raise ConnectionError('no answer')
        if time.time() - asked > 40:
            asked = time.time()
            s.sendall(packet(0xc0))
        while len(buf) > 1:
            n, m, i = 0, 1, 1
            while i < len(buf):
                n += (buf[i] & 127) * m
                m *= 128
                i += 1
                if buf[i - 1] < 128:
                    break
            else:
                break
            if buf[i - 1] >= 128 or len(buf) < i + n:
                break
            head, body, buf = buf[0], buf[i:i + n], buf[i + n:]
            if head == 0x20:
                if body[1]:
                    raise ConnectionError('refused')
                s.sendall(packet(0x82, b'\0\1' + text(ROOT + 'acct/+') + b'\0' + text(ROOT + 'save/+') + b'\0') + packet(0xc0))
                pinged = time.time()
            elif head >> 4 == 3:
                k = int.from_bytes(body[:2], 'big')
                name, raw = body[2:2 + k].decode('utf-8', 'replace')[len(ROOT):], body[2 + k:]
                m2 = NAME.match(name)
                if not m2:
                    continue
                if good(m2[1], raw):
                    seen.add(name)
                    store.put(name, raw)
                elif name in store.now and ready:      # wiped or spoiled by someone: put the good one back
                    send(name)
            elif head == 0xd0:
                pinged = time.time()
                if not ready:                          # everything the server still had has arrived: give back the rest
                    ready = True
                    back = [n for n in store.now if n not in seen]
                    for n in back:
                        send(n)
                    print(f'connected: {len(store.now)} files kept, {len(back)} put back', flush=True)


def main():
    store, wait = Store(), 1
    while True:
        t = time.time()
        try:
            run(store)
        except OSError as e:
            wait = 1 if time.time() - t > 60 else min(wait * 2, 30)
            print(f'message server: {e}; again in {wait} s', flush=True)
        time.sleep(wait)


if __name__ == '__main__':
    sys.exit(main())
