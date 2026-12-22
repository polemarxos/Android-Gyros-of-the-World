#!/bin/bash
# Cloud saves of Gyros of the World: one small service of its own (gyros-cloud). Safe to run again: it updates itself, the saves stay.
# It changes nothing of the other games: only /opt/gyros-cloud, /var/lib/gyros-cloud and its own service file.
set -eu
[ "$(id -u)" = 0 ] || { echo "Βάλε sudo μπροστά: sudo bash install.sh"; exit 1; }
SRC=https://raw.githubusercontent.com/polemarxos/Android-Gyros-of-the-World/main/server/gyros_cloud.py
if ! (exec 3<>/dev/tcp/127.0.0.1/1884) 2>/dev/null; then echo "ΠΡΟΒΛΗΜΑ: ο server των επιτραπέζιων (mosquitto-bg) δεν τρέχει σε αυτό το μηχάνημα"; exit 1; fi
id gyroscloud >/dev/null 2>&1 || useradd -r -s /usr/sbin/nologin -d /var/lib/gyros-cloud gyroscloud
mkdir -p /opt/gyros-cloud /var/lib/gyros-cloud
curl -fsSL "$SRC" -o /opt/gyros-cloud/gyros_cloud.py.new
python3 -m py_compile /opt/gyros-cloud/gyros_cloud.py.new
mv /opt/gyros-cloud/gyros_cloud.py.new /opt/gyros-cloud/gyros_cloud.py
rm -rf /opt/gyros-cloud/__pycache__
chown -R gyroscloud:gyroscloud /var/lib/gyros-cloud; chmod 700 /var/lib/gyros-cloud
cat > /etc/systemd/system/gyros-cloud.service <<'U'
[Unit]
Description=Gyros of the World cloud saves (keeps them on the disk)
After=network.target mosquitto-bg.service
[Service]
User=gyroscloud
ExecStart=/usr/bin/python3 /opt/gyros-cloud/gyros_cloud.py
Restart=always
RestartSec=5
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=/var/lib/gyros-cloud
MemoryMax=512M
[Install]
WantedBy=multi-user.target
U
systemctl daemon-reload; systemctl enable gyros-cloud >/dev/null 2>&1; systemctl restart gyros-cloud; sleep 3
if systemctl is-active --quiet gyros-cloud && journalctl -u gyros-cloud -n 5 --no-pager | grep -q connected; then echo "OK: τα cloud saves του Γύρου γράφονται πια στον δίσκο του server"
else echo "ΠΡΟΒΛΗΜΑ: στείλε μου ό,τι γράφει εδώ κάτω"; journalctl -u gyros-cloud -n 15 --no-pager; exit 1; fi
