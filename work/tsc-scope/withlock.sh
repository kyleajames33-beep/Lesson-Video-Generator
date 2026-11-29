#!/bin/bash
# usage: withlock.sh <command...>  (takes out/explainer/.stills-lock; waits 60 s while held, while voicing runs, or 18:30-19:00)
# NOTE (root, 30 Nov 2026): grade:explainer takes the same lock itself, so pass --no-lock to it inside this wrapper or it waits on its own lock.
LOCK=/c/lesson-video-generator/out/explainer/.stills-lock
while true; do
  hm=$(date +%H%M)
  if [ "$hm" -ge 1830 ] && [ "$hm" -lt 1900 ]; then echo "quiet window, waiting"; sleep 60; continue; fi
  v=$(powershell.exe -NoProfile -Command "@(Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object { \$_.CommandLine -match 'daily-voice-continuation|generate-google-audio' }).Count" | tr -d '\r')
  if [ "$v" != "0" ]; then echo "voicing running ($v), waiting"; sleep 60; continue; fi
  if mkdir "$LOCK" 2>/dev/null; then break; fi
  echo "lock held, waiting"; sleep 60
done
trap 'rmdir "$LOCK" 2>/dev/null || rm -rf "$LOCK"' EXIT
"$@"
