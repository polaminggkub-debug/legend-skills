#!/bin/bash
# Puts the demo back to its start, opens it, and copies ChatGPT's instructions.
cd "$(dirname "$0")" || exit 1
P="$HOME/Library/Caches/my-demo"; URL="http://stage.localhost:4581/stage.html"
echo "1/3 กำลังตั้งข้อมูลกลับจุดเริ่ม (ประมาณ 20 วินาที)…"
pkill -f "user-data-dir=$P" ; rm -rf "$P"; mkdir -p "$P/Default"
ssh poo 'work/my-demo/bin/serve.sh && work/my-demo/bin/snap.sh restore' || { echo "ตั้งข้อมูลไม่สำเร็จ ยังไม่ต้องเปิด ChatGPT"; exit 1; }
echo "2/3 กำลังต่อเข้าเครื่องเดโม…"
# its own connection, not the shared one of ssh (that ends with whoever opened it); it comes back by itself after a drop, for 4 hours
pkill -f "demo-tunnel-4581"; pkill -f "^ssh -N -o ControlMaster=no .*-L 4581:"   # only this demo's own connection
ssh -O cancel -L 4581:127.0.0.1:4581 -L 63821:127.0.0.1:63821 poo 2>/dev/null
busy=$(lsof -nP -tiTCP:4581 -tiTCP:63821 -sTCP:LISTEN | wc -l)
for k in 1 2 3; do [ "$busy" -eq 0 ] && break; sleep 1; busy=$(lsof -nP -tiTCP:4581 -tiTCP:63821 -sTCP:LISTEN | wc -l); done
[ "$busy" -eq 0 ] || { echo "ช่องทาง 4581 หรือ 63821 มีโปรแกรมอื่นใช้อยู่ ยังไม่ต้องเปิด ChatGPT"; exit 1; }
nohup bash -c 'end=$((SECONDS+14400)); while [ $SECONDS -lt $end ]; do ssh -N -o ControlMaster=no -o ControlPath=none -o BatchMode=yes -o ExitOnForwardFailure=yes -o ServerAliveInterval=15 -o ServerAliveCountMax=3 -L 4581:127.0.0.1:4581 -L 63821:127.0.0.1:63821 poo; sleep 2; done' demo-tunnel-4581 >/dev/null 2>&1 &
ok() { curl -fs -o /dev/null -m 3 "$URL" && curl -fs -o /dev/null -m 3 "http://[::1]:63821/auth/v1/health"; }   # both must really answer
for k in 1 2 3 4 5 6 7 8; do ok && break; sleep 1; done
ok || { echo "ต่อไม่สำเร็จ ยังไม่ต้องเปิด ChatGPT"; exit 1; }
# a clean Chrome of its own: no saved passwords, no pop-ups
echo '{"credentials_enable_service":false,"profile":{"password_manager_enabled":false,"password_manager_leak_detection":false},"translate":{"enabled":false}}' > "$P/Default/Preferences"
pbcopy < script.txt
open -na "Google Chrome" --args --user-data-dir="$P" --no-first-run --no-default-browser-check --disable-features=Translate --window-position=0,0 --window-size=1440,900 --app="$URL"
echo "3/3 พร้อมแล้ว: เปิด Skydive, กด Cmd+D เป็นโหมดพิมพ์, กด Cmd+V แล้ว Enter"
