#!/bin/bash
# Re-grade lessons one at a time under the lock (root, 30 Nov). Usage: bash regrade.sh key1 key2 ...
cd /c/lesson-video-generator
for k in "$@"; do
  timeout 1500 bash work/tsc-scope/withlock.sh npm run -s grade:explainer -- Explainer-$k --no-lock > /dev/null 2>&1
  echo "$k exit $? | $(grep -m1 -o 'Result: \*\*[^*]*\*\* ([^)]*)' out/explainer/Explainer-$k/grade/Explainer-$k-grade.md) | $(grep -m1 -o 'Checked [0-9-]* [0-9:]*' out/explainer/Explainer-$k/grade/Explainer-$k-grade.md)"
done
