#!/usr/bin/env bash
# put the demo pages beside the built app and serve it on poo's loopback, port 4581
set -euo pipefail
R=$HOME/work/leave-demo; K=$(sed -n 's/^ANON_KEY="\(.*\)"/\1/p' $R/stack.env)
sed "s|__ANON__|$K|" $R/bin/demo-enter.html > $R/dist/demo-enter.html; cp $R/bin/stage.html $R/dist/
curl -fs -o /dev/null http://127.0.0.1:4581/stage.html && { echo serving; exit 0; }
cd $R/wt/apps/erp; nohup setsid npx vite preview --outDir $R/dist --port 4581 --strictPort --host 127.0.0.1 > $R/serve.log 2>&1 < /dev/null &
curl -fs --retry 30 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:4581/stage.html && echo serving
