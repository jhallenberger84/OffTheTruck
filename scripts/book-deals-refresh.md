# Refreshing the book deals on /books

The /books page ("Books for auto techs") reads its deals from `content/books.json` → `"deals"`.
Each deal has: `asin`, `title`, `author`, `format`, `category`, `url` (plain `https://www.amazon.com/dp/<ASIN>`),
`price`, `listPrice`, `listPriceLabel`, `checkedAt` (YYYY-MM-DD), `source`, `image`, `imageWidth`, `imageHeight`.
The page adds the Amazon Associates tag at render time through `amazonAffiliateUrl()` in `lib/affiliate.ts`,
sorts deals by percent off list, and marks deals 20% or more off as "Top deal".
The owner's own books are in `"live"` and `"comingSoon"`; don't change those in a price refresh.

## Daily steps

1. From the repo root, run the report (changes nothing):
   ```
   python3 scripts/check-book-prices.py
   ```
   It fetches each Amazon product page via `https://www.amazon.com/gp/aw/d/<ASIN>` and reads the
   buy-box price for a new copy and the list price. One JSON line per book, then a summary.
2. Look at the lines:
   - `keep`: price and list price verified and still discounted.
   - `drop: price or list price not verified`: Amazon returned a bot page, a partial page, or no list price.
     Re-run once before dropping it; if it fails twice, drop it.
   - `drop: not discounted`: price is at or above list.
3. Apply:
   ```
   python3 scripts/check-book-prices.py --write
   git diff content/books.json
   ```
   `--write` updates `price`, `listPrice` and `checkedAt` for kept books and removes dropped ones.
4. Build and push to main (Vercel deploys from main):
   ```
   npm run build
   git add content/books.json && git commit -m "Book deals refresh YYYY-MM-DD" && git push origin main
   ```
5. Check the live page: `curl -s https://offthetruckhq.com/books` and confirm every Amazon link has
   `tag=offthetruck01-20`.

## Adding a book

1. Pick a professional automotive book (ASE test prep, engine performance, electrical/diagnostics, diesel,
   HVAC, brakes, steering/suspension, transmissions, shop management, Haynes/Chilton service manuals).
2. Open `https://www.amazon.com/gp/aw/d/<ASIN>` and read the new buy-box price and the "List Price".
   Don't use used-copy prices or price ranges from "Other sellers".
3. Add an entry to `"deals"` in `content/books.json` with both prices and today's `checkedAt`.
   Save the cover to `public/books/deals/<ASIN>.jpg` and set `image`, `imageWidth`, `imageHeight`.
4. Only list it if the Amazon price is below list. Never estimate a price.

## Notes

- On 2026-12-09 Amazon's `/dp/<ASIN>` and `/gp/product/<ASIN>` paths timed out or returned the bot page
  from our box, while `/gp/aw/d/<ASIN>` worked. If the mobile path stops working, check manually in a browser.
- Keep the Amazon Associates disclosure on /books.
