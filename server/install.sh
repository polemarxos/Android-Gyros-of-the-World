#!/bin/bash
# Cloud saves of the games: one small service of its own (game-saves) that keeps them on the disk.
# Safe to run again: it updates itself and the saves stay. It changes nothing of the games, of Agora or of Warhammer Survivors:
# only /opt/game-saves, /var/lib/game-saves, the command game-saves and its own service file.
set -eu
[ "$(id -u)" = 0 ] || { echo "Βάλε sudo μπροστά: sudo bash install.sh"; exit 1; }
SRC=https://raw.githubusercontent.com/polemarxos/Android-Gyros-of-the-World/main/server/game_saves.py
if ! (exec 3<>/dev/tcp/127.0.0.1/1884) 2>/dev/null; then echo "ΠΡΟΒΛΗΜΑ: ο server των επιτραπέζιων (mosquitto-bg) δεν τρέχει σε αυτό το μηχάνημα"; exit 1; fi
id gamesaves >/dev/null 2>&1 || useradd -r -s /usr/sbin/nologin -d /var/lib/game-saves gamesaves
mkdir -p /opt/game-saves /var/lib/game-saves/now
curl -fsSL "$SRC" -o /opt/game-saves/new.py
python3 -c "import ast;ast.parse(open('/opt/game-saves/new.py').read())"
mv /opt/game-saves/new.py /opt/game-saves/game_saves.py
printf '#!/bin/sh\nexec /usr/bin/python3 /opt/game-saves/game_saves.py --status\n' > /usr/local/bin/game-saves; chmod 755 /usr/local/bin/game-saves
# the first version kept only Gyros: take its saves along
if [ -d /var/lib/gyros-cloud ]; then
  systemctl disable --now gyros-cloud >/dev/null 2>&1 || true
  for k in acct save; do
    mkdir -p "/var/lib/game-saves/now/bg/gyros/v1/$k"
    for f in /var/lib/gyros-cloud/$k/*; do case "$f" in *.*|*\*) ;; *) [ -e "/var/lib/game-saves/now/bg/gyros/v1/$k/${f##*/}" ] || cp "$f" "/var/lib/game-saves/now/bg/gyros/v1/$k/";; esac; done
  done
  rm -f /etc/systemd/system/gyros-cloud.service
fi
chown -R gamesaves:gamesaves /var/lib/game-saves; chmod 700 /var/lib/game-saves
cat > /etc/systemd/system/game-saves.service <<'U'
[Unit]
Description=Cloud saves of the games (keeps them on the disk)
After=network.target mosquitto-bg.service
StartLimitIntervalSec=0
[Service]
Type=notify
User=gamesaves
ExecStart=/usr/bin/python3 /opt/game-saves/game_saves.py
Restart=always
RestartSec=5
TimeoutStartSec=180
WatchdogSec=300
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=/var/lib/game-saves
[Install]
WantedBy=multi-user.target
U
systemctl daemon-reload; systemctl enable game-saves >/dev/null 2>&1; SINCE=$(date '+%F %T'); systemctl restart game-saves || true
OK=; for _ in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15; do sleep 2; if systemctl is-active --quiet game-saves && journalctl -u game-saves --since "$SINCE" --no-pager | grep -q connected; then OK=1; break; fi; done
if [ -n "$OK" ]; then
  echo "OK: τα cloud saves γράφονται πια στον δίσκο του server"; echo; game-saves
else echo "ΠΡΟΒΛΗΜΑ: στείλε μου ό,τι γράφει εδώ κάτω"; journalctl -u game-saves -n 15 --no-pager; exit 1; fi
