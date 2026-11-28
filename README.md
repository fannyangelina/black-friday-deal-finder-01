# DealHound — Black Friday Deal Finder 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/fannyangelina/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/fannyangelina/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for the make.fun bounty **black-friday-deal-finder-01**:
43 real Black Friday deals, checked by the agent on **Nov 28, 2026**, across
Amazon, Best Buy and Walmart — each with its store link, sale price, usual
price, discount, check time, source, and an honest verdict on whether the
cut is really a deal.

## What it does

- Search, category chips (10 categories), store / discount filters, and
  sorting by discount %, dollars saved, price or name.
- Every deal card shows sale price, struck-through usual price, % off,
  dollars saved, the verdict (New low / Strong deal / Good price /
  Routine sale) with its evidence, and the source it was checked against.
- Deal detail pages (`#/deal/<slug>`) with the full verdict, the facts,
  and a same-product-elsewhere comparison where we found one
  (Beats Studio Pro: $99 at Walmart vs $149 at Amazon; Kindle Paperwhite
  $129.99 at Amazon and Target; iPad A16 $399 at Best Buy vs $399.99 at Target).
- Shareable filtered views (`/?cat=tvs&store=Amazon&min=40&sort=savings`).
- Phone layout: single-column cards, one scrollable row of category chips.
- Fully offline: no network requests, no external assets, no build step.

## Verification

- **Walmart (5 deals):** read live from walmart.com on Nov 28, 2026
  (KitchenAid Deluxe $279, Hisense 65" H5R1 $228, TCL 55" $168,
  Beats Studio Pro $99, Shark Navigator NV380 $124.99).
- **Amazon (22 deals):** Popular Science's Amazon Black Friday roundup
  (updated Nov 24, 2026) and Inksight's kitchen roundup (checked Nov 26, 2026);
  most prices corroborated by a second independent roundup.
- **Best Buy (16 deals):** TechRadar's Best Buy Black Friday roundup, Nov 2026.
- Prices change by the hour on Black Friday weekend — every card says when
  it was checked, and the site tells the reader to confirm at checkout.
- Two deals are flagged honestly as routine sales, not bargains
  (Keurig K-Duo, TCL 55"), and one list price is called out as inflated
  (Shark AI Ultra).

## Run it

```sh
# serve the site locally
node shots-tool/serve-test.mjs 8091   # then open http://127.0.0.1:8091/

# build the entry output (what the grader runs)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — entry point: copies `app/` + `screenshots/` to the output
  directory and writes `dossier.json` via the vendored make.fun library.
- `app/index.html`, `app/style.css`, `app/main.js`, `app/data.js`,
  `app/views.js` — the site. Data (43 deals) in `data.js`; rendering in
  `views.js`; state, filters, sort and hash routing in `main.js`.
- `screenshots/` — four real renders of the running site (desktop list,
  desktop deal detail, phone deal detail, filtered TV list).
- `vendor/makefun-frontend.ts` — make.fun's dossier library, unchanged.
