#!/usr/bin/env bash
# Root release of one checked lesson (owner ruling 4 Dec 2026: release straight from checks).
# Usage: bash work/brief245/root/release-one.sh <lesson-key> <rev> <playlistId> <route,ids,in,order> "<review note>"
# Needs: prep-new-v1.mjs already run (work/brief245/root/bio/<key>/), root 3 s playback sample passed.
# Queues (position from the live playlist), uploads public with captions into the playlist slot, files the queue entry, logs.
set -euo pipefail
key=$1; rev=$2; pl=$3; route=$4; note=$5
cd "$(dirname "$0")/../../.."
[ -e "out/youtube/$key-$rev.json" ] && { echo "already uploaded: out/youtube/$key-$rev.json"; exit 1; }
python work/brief245/root/queue-any.py "$key" "$rev" "work/brief245/root/bio/$key" "$pl" "$route" "$note" | tail -1
q="work/release-queue/$key-$rev.json"
field() { python -I -c "import json,sys;d=json.load(open(sys.argv[1],encoding='utf-8'));v=eval(sys.argv[2]);sys.stdout.buffer.write(str(v).encode('utf-8'))" "$q" "$1"; }
master=$(field "d['master']"); title=$(field "d['title']"); desc=$(field "d['descriptionFile']"); srt=$(field "d['captionFile']"); pos=$(field "d['playlists'][0]['position']")
YT_PUBLISH_OK=1 node scripts/youtube-upload.mjs --video "$master" --title "$title" --description-file "$desc" --srt "$srt" --privacy public --playlist "$pl" --position "$pos" --record "out/youtube/$key-$rev.json"
url=$(python -I -c "import json,sys;print(json.load(open(sys.argv[1],encoding='utf-8'))['url'])" "out/youtube/$key-$rev.json")
mv "$q" "work/release-queue/$key-$rev.description.txt" work/release-queue/done/
echo "$(date +%F) | $key | $rev | $url | $pl at $pos | none | uploaded public (root, release from checks)" >> docs/production/claude-pm/release-log.md
echo "RELEASED $key $rev $url at $pos"
