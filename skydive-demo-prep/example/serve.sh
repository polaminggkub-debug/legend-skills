#!/usr/bin/env bash
# put the demo pages beside the built app and serve it on poo's loopback, port 4581
set -euo pipefail
R=$HOME/work/my-demo; K=$(sed -n 's/^ANON_KEY="\(.*\)"/\1/p' $R/stack.env)
sed "s|__ANON__|$K|" $R/bin/demo-enter.html > $R/dist/demo-enter.html; cp $R/bin/stage.html $R/bin/scenes.js $R/bin/guide.js $R/bin/demo-file.js $R/dist/
mkdir -p $R/dist/slides; cp $R/bin/slides/*.jpg $R/dist/slides/ 2>/dev/null || true # one picture per slide named in scenes.js
# the app's own page loads the guide first: it draws the red box in every person's screen
grep -q demo-file.js $R/dist/index.html || sed -i "s|<head>|<head><script src=/demo-file.js></script>|" $R/dist/index.html # file buttons take a made-up picture at once
grep -q guide.js $R/dist/index.html || sed -i "s|<head>|<head><script src=/guide.js></script>|" $R/dist/index.html
curl -fs -o /dev/null http://127.0.0.1:4581/stage.html && { echo serving; exit 0; }
cd $R/wt/apps/erp; nohup setsid npx vite preview --outDir $R/dist --port 4581 --strictPort --host 127.0.0.1 > $R/serve.log 2>&1 < /dev/null &
curl -fs --retry 30 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:4581/stage.html && echo serving
