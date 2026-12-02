#!/usr/bin/env python3
"""Build a Resend POST /broadcasts JSON payload without shell-expanding '$' in the subject.

On 2026-12-02 an unquoted heredoc ate $25 and $45, so the broadcast went out as
"...cutters 5 (KC Tool compare-at 5)". This script reads the subject with
json.load and writes the payload with json.dump. Never put the subject in an
unquoted shell heredoc, unquoted echo, eval, or envsubst.

Usage (from the repo root):
  python3 scripts/build-daily-broadcast-payload.py 2026-12-02 \\
      --html /tmp/daily-2026-12-02.html \\
      --out /tmp/daily-2026-12-02-broadcast.json

  python3 scripts/build-daily-broadcast-payload.py --self-test

Does not create or send a broadcast. Does not print secrets.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
DEFAULT_FROM = "Off the Truck <deals@offthetruckhq.com>"
# Production "Off the Truck" segment. Override with --segment-id or RESEND_AUDIENCE_ID.
DEFAULT_SEGMENT_ID = "1e8f39ac-feec-4bc0-b02f-5e22eb98181d"
# The 2026-12-02 subject and the mangled string that actually went out.
INTENDED_2026_12_02 = "Stahlwille 6600 VDE side cutters $25 (KC Tool compare-at $45)"
MANGLED_2026_12_02 = "Stahlwille 6600 VDE side cutters 5 (KC Tool compare-at 5)"


def load_post(date: str, repo: Path = REPO) -> dict:
    path = repo / "content" / "daily" / f"{date}.json"
    post = json.loads(path.read_text(encoding="utf-8"))
    subject = post.get("subject")
    if not isinstance(subject, str) or not subject.strip():
        raise SystemExit(f"missing subject in {path}")
    return post


def build_payload(
    *,
    post: dict,
    html: str,
    text: str,
    segment_id: str,
    from_email: str,
) -> dict:
    subject = post["subject"]
    date = post.get("date", "")
    payload = {
        "name": f"Daily {date}".strip() if date else subject,
        "from": from_email,
        "segment_id": segment_id,
        "subject": subject,
        "html": html,
        "text": text,
    }
    if payload["subject"] != post["subject"]:
        raise SystemExit("subject changed while building the payload")
    if "$" in post["subject"] and "$" not in payload["subject"]:
        raise SystemExit("subject lost dollar amounts while building the payload")
    return payload


def write_payload(payload: dict, out: Path) -> dict:
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    # Re-read so a later shell typo cannot silently ship a mangled subject.
    saved = json.loads(out.read_text(encoding="utf-8"))
    if saved.get("subject") != payload["subject"]:
        raise SystemExit(f"subject mismatch after writing {out}")
    if "$" in payload["subject"] and "$" not in saved["subject"]:
        raise SystemExit(f"dollar amounts missing from subject in {out}")
    return saved


def heredoc_mangle(subject: str) -> str:
    """What bash does to a subject pasted into an unquoted heredoc."""
    script = "cat <<EOF\n" + subject + "\nEOF\n"
    return subprocess.check_output(["bash", "-c", script], text=True).rstrip("\n")


def self_test() -> None:
    intended = INTENDED_2026_12_02
    mangled = heredoc_mangle(intended)
    if mangled != MANGLED_2026_12_02:
        raise SystemExit(f"expected unquoted heredoc to mangle to {MANGLED_2026_12_02!r}, got {mangled!r}")

    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        post = {
            "date": "2026-12-02",
            "subject": intended,
            "summary": "test",
            "body": ["test"],
            "deals": [],
        }
        html = "<html><body>Stahlwille 6600 VDE side cutters $25</body></html>"
        text = "Stahlwille 6600 VDE side cutters $25 (KC Tool compare-at $45)"
        out = tmp_path / "broadcast.json"
        saved = write_payload(
            build_payload(
                post=post,
                html=html,
                text=text,
                segment_id=DEFAULT_SEGMENT_ID,
                from_email=DEFAULT_FROM,
            ),
            out,
        )
        if saved["subject"] != intended:
            raise SystemExit(f"payload subject was {saved['subject']!r}, expected {intended!r}")
        if saved["html"] != html or saved["text"] != text:
            raise SystemExit("html/text were not preserved")
        if saved["segment_id"] != DEFAULT_SEGMENT_ID or saved["from"] != DEFAULT_FROM:
            raise SystemExit("from/segment_id were not preserved")
        if saved["name"] != "Daily 2026-12-02":
            raise SystemExit(f"unexpected broadcast name {saved['name']!r}")

    # Also verify the real 2026-12-02 post JSON, which is what went wrong in production.
    real = load_post("2026-12-02")
    if real["subject"] != intended:
        raise SystemExit(f"content/daily/2026-12-02.json subject is {real['subject']!r}, expected {intended!r}")
    print("ok: unquoted heredoc would eat $25/$45; JSON payload keeps the subject intact")
    print(f"ok: subject={saved['subject']}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("date", nargs="?", help="YYYY-MM-DD daily post date")
    parser.add_argument("--html", help="Rendered HTML from npm run email:daily")
    parser.add_argument("--text", help="Rendered text (defaults to the HTML path with .txt)")
    parser.add_argument("--out", help="Payload JSON path (default: <html> with -broadcast.json)")
    parser.add_argument("--from-email", default=None, help="From header")
    parser.add_argument("--segment-id", default=None, help="Resend segment id")
    parser.add_argument("--self-test", action="store_true", help="Run the $ subject regression test and exit")
    parser.add_argument("--repo", default=str(REPO), help="Repo root (default: parent of scripts/)")
    args = parser.parse_args()

    if args.self_test:
        self_test()
        return
    if not args.date or not args.html:
        parser.error("date and --html are required unless --self-test")

    repo = Path(args.repo)
    post = load_post(args.date, repo)
    html_path = Path(args.html)
    text_path = Path(args.text) if args.text else html_path.with_suffix(".txt")
    if not html_path.is_file():
        raise SystemExit(f"missing HTML: {html_path}")
    if not text_path.is_file():
        raise SystemExit(f"missing text: {text_path}")
    out = Path(args.out) if args.out else html_path.with_name(html_path.stem + "-broadcast.json")
    import os

    payload = build_payload(
        post=post,
        html=html_path.read_text(encoding="utf-8"),
        text=text_path.read_text(encoding="utf-8"),
        segment_id=args.segment_id or os.environ.get("RESEND_AUDIENCE_ID") or DEFAULT_SEGMENT_ID,
        from_email=args.from_email or os.environ.get("EMAIL_FROM") or DEFAULT_FROM,
    )
    saved = write_payload(payload, out)
    # Print a small JSON summary (subject included, no secrets) so callers can capture a file, not a heredoc.
    print(json.dumps({"ok": True, "out": str(out), "subject": saved["subject"], "name": saved["name"]}, ensure_ascii=False))


if __name__ == "__main__":
    main()
