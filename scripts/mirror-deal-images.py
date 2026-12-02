#!/usr/bin/env python3
"""Mirror each deal's retailer photo into public/deal-images/<slug>.jpg (600x450, white background, JPEG).
Email clients and retailers block hotlinked images, so emails use our own copy at https://offthetruckhq.com/deal-images/<slug>.jpg.

  python3 scripts/mirror-deal-images.py                 # every active deal that has an image_url but no local file yet
  python3 scripts/mirror-deal-images.py --force         # re-make all files
  python3 scripts/mirror-deal-images.py --map map.json  # {"slug": "https://image-url"}: use this URL for that slug (deals with no image_url yet)
  python3 scripts/mirror-deal-images.py --slug a b      # only these slugs
Then `git add public/deal-images && git commit && git push`. Only use the retailer's photo of THAT exact item.
Token: ADMIN_TOKEN or /home/box/agent-data/offthetruck/admin_token (never printed). Needs Pillow."""
import argparse, io, json, os, subprocess, sys, urllib.request
from PIL import Image

W, H = 600, 450
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "deal-images")
BASE = os.environ.get("OTT_BASE", "https://offthetruckhq.com")
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36"

def token():
    t = os.environ.get("ADMIN_TOKEN")
    if t: return t.strip()
    return open(os.environ.get("ADMIN_TOKEN_FILE", "/home/box/agent-data/offthetruck/admin_token")).read().strip()

def fetch(url):
    r = subprocess.run(["curl", "-sL", "-m", "30", "-A", UA, "-w", "\n%{http_code}", url], capture_output=True)
    body, _, code = r.stdout.rpartition(b"\n")
    if code != b"200": raise RuntimeError(f"HTTP {code.decode()}")
    return body

def to_jpeg(raw):
    im = Image.open(io.BytesIO(raw))
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA"); bg = Image.new("RGB", im.size, "white"); bg.paste(im, mask=im.split()[3]); im = bg
    else:
        im = im.convert("RGB")
    if im.width < 200 or im.height < 100: raise RuntimeError(f"image too small {im.size}")
    im.thumbnail((W, H), Image.LANCZOS)
    canvas = Image.new("RGB", (W, H), "white")
    canvas.paste(im, ((W - im.width) // 2, (H - im.height) // 2))
    buf = io.BytesIO(); canvas.save(buf, "JPEG", quality=84, optimize=True, progressive=True)
    return buf.getvalue()

ap = argparse.ArgumentParser()
ap.add_argument("--force", action="store_true"); ap.add_argument("--map"); ap.add_argument("--slug", nargs="*")
a = ap.parse_args()
override = json.load(open(a.map)) if a.map else {}
req = urllib.request.Request(f"{BASE}/api/admin/deals?status=active", headers={"Authorization": f"Bearer {token()}", "User-Agent": "OTT-MirrorImages", "X-OTT-Internal": "1"})
deals = json.load(urllib.request.urlopen(req))["deals"]
os.makedirs(OUT, exist_ok=True)
done = skipped = 0; missing = []
for d in deals:
    s = d["slug"]
    if a.slug and s not in a.slug: continue
    path = os.path.join(OUT, f"{s}.jpg")
    if os.path.exists(path) and not a.force: skipped += 1; continue
    url = override.get(s) or d.get("image_url")
    if not url or "/deal-images/" in url and "offthetruckhq.com" in url and not os.path.exists(path):
        missing.append((s, "no image_url (add one: PATCH /api/admin/deals {slug,image_url} or --map)")); continue
    try:
        open(path, "wb").write(to_jpeg(fetch(url))); done += 1; print("ok  ", s)
    except Exception as e:
        missing.append((s, f"{url[:70]}: {e}"))
print(f"mirrored {done}, already had {skipped}, no photo {len(missing)}")
for s, why in missing: print("MISSING", s, "-", why)
