#!/usr/bin/env python3
"""Check the Amazon prices of the book deals in content/books.json (the /books page).

Reads every entry in content/books.json -> "deals", fetches the Amazon product page for its
ASIN through the mobile path https://www.amazon.com/gp/aw/d/<ASIN> (the /dp/ and /gp/product/
paths were timing out or returning Amazon's bot page from our box on 2026-12-09), and reads:
  - the buy-box price for a new copy (id="apex-pricetopay-accessibility-label")
  - the list price (class "apex-basisprice-offscreen-label", e.g. "List Price: $149.95")

It prints one JSON line per book and a summary. It does NOT edit content/books.json unless
you pass --write. With --write it:
  - updates price, listPrice and checkedAt for books it could verify,
  - removes books whose price could not be verified, that are no longer below list,
    or that are less than --min-pct (default 1) percent off list,
  - writes a UTF-8 JSON file with 2-space indent, same shape as before.
Review `git diff content/books.json` before committing.

Usage (from the repo root):
  python3 scripts/check-book-prices.py                 # report only
  python3 scripts/check-book-prices.py --write         # report + update books.json
  python3 scripts/check-book-prices.py --min-pct 5 --write
  python3 scripts/check-book-prices.py --date 2026-12-10 --write   # set checkedAt explicitly

No secrets are read or printed.
"""
from __future__ import annotations

import argparse
import datetime as dt
import gzip
import html
import json
import re
import sys
import time
import urllib.request
from pathlib import Path
from zoneinfo import ZoneInfo

REPO = Path(__file__).resolve().parents[1]
BOOKS = REPO / "content" / "books.json"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"


def fetch(asin: str) -> str:
    req = urllib.request.Request(
        f"https://www.amazon.com/gp/aw/d/{asin}",
        headers={"User-Agent": UA, "Accept-Language": "en-US,en;q=0.9", "Cookie": "i18n-prefs=USD"},
    )
    raw = b""
    for attempt in range(5):  # Amazon often cuts the response short (IncompleteRead); retry
        try:
            with urllib.request.urlopen(req, timeout=45) as r:
                raw = r.read()
            break
        except Exception:
            if attempt == 4:
                raise
            time.sleep(3)
    if raw[:2] == b"\x1f\x8b":
        raw = gzip.decompress(raw)
    return raw.decode("utf-8", "ignore")


def money(s: str) -> float | None:
    m = re.search(r"\$\s*([\d,]+(?:\.\d\d)?)", s)
    return float(m.group(1).replace(",", "")) if m else None


def txt(x: str) -> str:
    return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", x))).strip()


def parse(page: str) -> dict:
    s = re.sub(r"<style.*?</style>|<script.*?</script>", "", page, flags=re.S)
    out: dict = {"price": None, "listPrice": None, "title": None, "savingsPct": None}
    m = re.search(r'id="productTitle"[^>]*>(.*?)</span>', s, re.S)
    if m:
        out["title"] = txt(m.group(1))
    labels = [txt(x) for x in re.findall(r'id="apex-pricetopay-accessibility-label"[^>]*>(.*?)</span>', s, re.S)]
    if labels:
        out["price"] = money(labels[0])
        p = re.search(r"with (\d+) percent savings", labels[0])
        if p:
            out["savingsPct"] = int(p.group(1))
    basis = [txt(x) for x in re.findall(r'class="[^"]*apex-basisprice-offscreen-label[^"]*"[^>]*>(.*?)</span>', s, re.S)]
    if basis and basis[0].lower().startswith("list price"):
        out["listPrice"] = money(basis[0])
    return out


def today_ct() -> str:
    return dt.datetime.now(ZoneInfo("America/Chicago")).date().isoformat()


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--write", action="store_true", help="Update content/books.json")
    ap.add_argument("--min-pct", type=float, default=1, help="Drop books under this percent off list (default 1)")
    ap.add_argument("--date", default=None, help="checkedAt to write (YYYY-MM-DD, default today in Chicago)")
    ap.add_argument("--delay", type=float, default=4, help="Seconds between Amazon requests (default 4)")
    args = ap.parse_args()

    data = json.loads(BOOKS.read_text(encoding="utf-8"))
    deals = data.get("deals", [])
    checked = args.date or today_ct()
    kept, dropped = [], []
    for i, d in enumerate(deals):
        if i:
            time.sleep(args.delay)
        asin = d["asin"]
        try:
            page = fetch(asin)
            got = parse(page)
        except Exception as e:  # network error, 503, bot page
            got = {"price": None, "listPrice": None, "error": str(e)[:120]}
        price, lst = got.get("price"), got.get("listPrice")
        pct = round((lst - price) / lst * 100, 1) if price and lst else None
        if price is None or lst is None:
            status = "drop: price or list price not verified"
        elif price >= lst:
            status = "drop: not discounted"
        elif pct < args.min_pct:
            status = f"drop: under {args.min_pct}% off"
        else:
            status = "keep"
        print(json.dumps({"asin": asin, "title": d.get("title"), "old": [d.get("price"), d.get("listPrice")],
                          "new": [price, lst], "pctOff": pct, "status": status, "error": got.get("error")}, ensure_ascii=False))
        if status == "keep":
            d = dict(d, price=price, listPrice=lst, checkedAt=checked)
            kept.append(d)
        else:
            dropped.append(asin)

    print(json.dumps({"checked": len(deals), "keep": len(kept), "drop": len(dropped), "droppedAsins": dropped, "write": args.write}))
    if args.write:
        data["deals"] = kept
        BOOKS.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"wrote {BOOKS}")


if __name__ == "__main__":
    sys.exit(main())
