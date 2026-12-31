#!/usr/bin/env bash
# snap.sh save|restore : keep or put back the demo's starting database (only this demo's own volume)
set -euo pipefail
S=mydemo; DB=supabase_db_$S; IMG=$(docker inspect -f '{{.Config.Image}}' $DB)
[ "$1" = restore ] && docker volume inspect ${DB}_start >/dev/null
[ "$1" = save ] && docker volume create ${DB}_start >/dev/null
docker stop -t 10 $DB >/dev/null
if [ "$1" = save ]; then from=$DB; to=${DB}_start; else from=${DB}_start; to=$DB; fi
docker run --rm --entrypoint sh -v $from:/from:ro -v $to:/to $IMG -c 'find /to -mindepth 1 -delete; cp -a /from/. /to/'
docker start $DB >/dev/null
until docker exec $DB pg_isready -U postgres -q; do read -t 0.3 < <(:) || true; done
# set the running numbers back here when your program numbers its documents, for example:
# docker exec $DB psql -U postgres -Atqc "select setval(pg_get_serial_sequence('public.jobs','no'), (select coalesce(max(no),1) from public.jobs))" >/dev/null
docker restart -t 2 supabase_rest_$S supabase_auth_$S supabase_realtime_$S supabase_storage_$S supabase_edge_runtime_$S >/dev/null
docker restart -t 2 supabase_kong_$S >/dev/null
K=$(sed -n 's/^ANON_KEY="\(.*\)"/\1/p' $HOME/work/my-demo/stack.env)
for i in $(seq 80); do
  c=""; for p in auth/v1/health "rest/v1/departments?limit=1" storage/v1/status functions/v1/sign-in-username; do c="$c $(curl -s -o /dev/null -w '%{http_code}' -m 4 -H "apikey: $K" "http://127.0.0.1:63821/$p" || true)"; done
  case "$c" in *" 000"*|*" 5"*) read -t 0.4 < <(:) || true;; *) echo "ready ($c )"; exit 0;; esac
done
echo "not ready:$c"; exit 1
