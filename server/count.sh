#!/bin/bash
# Counts how many people play Gyros of the World: one small service of its own (gyros-count).
# Safe to run again: it updates itself, the numbers and the code stay. It touches only /opt/gyros-count, /var/lib/gyros-count,
# the command gyros-count and its own service file. Nothing of the other games, of Agora or of Warhammer Survivors.
set -eu
[ "$(id -u)" = 0 ] || { echo "Βάλε sudo μπροστά: sudo bash count.sh"; exit 1; }
SRC=https://raw.githubusercontent.com/polemarxos/Android-Gyros-of-the-World/main/server/gyros_count.py
if ! (exec 3<>/dev/tcp/127.0.0.1/1884) 2>/dev/null; then echo "ΠΡΟΒΛΗΜΑ: ο server των επιτραπέζιων (mosquitto-bg) δεν τρέχει σε αυτό το μηχάνημα"; exit 1; fi
id gyroscount >/dev/null 2>&1 || useradd -r -s /usr/sbin/nologin -d /var/lib/gyros-count gyroscount
mkdir -p /opt/gyros-count /var/lib/gyros-count
curl -fsSL "$SRC" -o /opt/gyros-count/new.py
python3 -c "import ast;ast.parse(open('/opt/gyros-count/new.py').read())"
python3 -c "from zoneinfo import ZoneInfo;ZoneInfo('Europe/Athens')"
mv /opt/gyros-count/new.py /opt/gyros-count/gyros_count.py
cat > /usr/local/bin/gyros-count <<'C'
#!/bin/sh
[ "$(id -u)" = 0 ] || exec sudo "$0" "$@"
case "${1:-}" in code) A=--code;; *) A=--status;; esac
exec runuser -u gyroscount -- /usr/bin/python3 /opt/gyros-count/gyros_count.py $A
C
chmod 755 /usr/local/bin/gyros-count
chown -R gyroscount:gyroscount /var/lib/gyros-count; chmod 700 /var/lib/gyros-count
cat > /etc/systemd/system/gyros-count.service <<'U'
[Unit]
Description=Gyros of the World: how many people play
After=network.target mosquitto-bg.service
StartLimitIntervalSec=0
[Service]
Type=notify
User=gyroscount
ExecStart=/usr/bin/python3 /opt/gyros-count/gyros_count.py
Restart=always
RestartSec=5
TimeoutStartSec=180
WatchdogSec=300
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=/var/lib/gyros-count
[Install]
WantedBy=multi-user.target
U
systemctl daemon-reload; systemctl enable gyros-count >/dev/null 2>&1; SINCE=$(date '+%F %T'); systemctl restart gyros-count || true
OK=; for _ in 1 2 3 4 5 6 7 8 9 10; do sleep 2; if systemctl is-active --quiet gyros-count && journalctl -u gyros-count --since "$SINCE" --no-pager | grep -q connected; then OK=1; break; fi; done
if [ -n "$OK" ]; then
  echo "OK: ο μετρητής παικτών δουλεύει"; echo
  echo "Ο κωδικός σου για το παιχνίδι: $(gyros-count code)"
  echo "(μην τον δώσεις σε κανέναν· τον ξαναβλέπεις με: gyros-count code)"
else echo "ΠΡΟΒΛΗΜΑ: στείλε μου ό,τι γράφει εδώ κάτω"; journalctl -u gyros-count -n 15 --no-pager; exit 1; fi
