#!/bin/zsh
cd "$(dirname "$0")"
echo "网站地址: http://127.0.0.1:8080  (按 Ctrl+C 停止)"
(sleep 1; open "http://127.0.0.1:8080") &
python3 -m http.server 8080 --bind 127.0.0.1
