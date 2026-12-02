#!/usr/bin/env bash
# Render the daily email and write a Resend broadcast payload JSON.
# The subject is copied from content/daily/<date>.json via Python json.load —
# never through an unquoted heredoc, eval, or envsubst (that ate $25/$45 on 2026-12-02).
#
# Usage (from the repo root):
#   scripts/build-daily-broadcast.sh 2026-12-03
#   scripts/build-daily-broadcast.sh 2026-12-03 /tmp/daily-2026-12-03.html
#
# Writes <stem>.html, <stem>.txt, and <stem>-broadcast.json.
# Does not create or send a broadcast. To create, after checking the printed subject:
#   curl -sS -X POST https://api.resend.com/broadcasts \
#     -H "Authorization: Bearer $RESEND_API_KEY" \
#     -H "Content-Type: application/json" \
#     -d @/tmp/daily-YYYY-MM-DD-broadcast.json
# Then POST /broadcasts/<id>/send only after the returned subject still has the dollar amounts.
set -euo pipefail

if [[ "${1:-}" == "" || "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  sed -n '2,18p' "$0"
  exit 0
fi

DATE="$1"
if [[ ! "$DATE" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]]; then
  echo "usage: $0 YYYY-MM-DD [outfile.html]" >&2
  exit 1
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

OUT="${2:-/tmp/daily-${DATE}.html}"
META="${OUT%.html}-meta.json"
PAYLOAD="${OUT%.html}-broadcast.json"

# Render writes HTML/text. Capture the JSON summary to a file; do not expand it in the shell.
npm run -s email:daily -- "$DATE" broadcast "$OUT" >"$META"

python3 "$ROOT/scripts/build-daily-broadcast-payload.py" "$DATE" --html "$OUT" --out "$PAYLOAD"

# Confirm the three copies of the subject still match (post JSON, render meta, payload).
python3 - "$ROOT/content/daily/${DATE}.json" "$META" "$PAYLOAD" <<'PY'
import json, sys
post, meta, payload = (json.load(open(p, encoding="utf-8")) for p in sys.argv[1:])
subjects = [post["subject"], meta["subject"], payload["subject"]]
if len(set(subjects)) != 1:
    raise SystemExit(f"subject mismatch: post={subjects[0]!r} render={subjects[1]!r} payload={subjects[2]!r}")
if "$" in subjects[0] and "$" not in payload["subject"]:
    raise SystemExit("subject lost dollar amounts")
print(json.dumps({"ok": True, "html": meta["html"], "text": meta["text"], "payload": sys.argv[3], "subject": payload["subject"]}, ensure_ascii=False))
PY
