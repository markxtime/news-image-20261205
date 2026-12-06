[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/markxtime/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/markxtime/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

# The Daily World — Saturday 5 December 2026

A newspaper front page for 5 December 2026, drawn as a single 1024×1024 image
(`entry.png`). Six real stories from that day, one per box, each with a small
illustration and a short headline. Every fact below was checked against a news
report published on 5 December 2026 (or, for the two late-Friday events, first
reported that evening and carried on 5 December) before it went on the page —
no dates, numbers or names were invented.

Bounty: https://make.fun/c/news-image-20261205

## The six stories

1. **F-16 down near Hormuz.** A US Air Force F-16 went down near the Strait
   of Hormuz on Friday 4 December and the pilot ejected; US Central Command
   said the pilot was rescued — first by an uncrewed drone boat off Oman —
   and remains in good condition. The cause was still under investigation;
   US officials said early indications were that the jet was shot down. —
   *Source: CNN / The Wall Street Journal / USA Today, 4–5 December 2026*
2. **Tunnel fire kills 26 in China.** Twenty-six people died after a
   semi-trailer truck caught fire in the Jikeng Tunnel on the
   Shenyang–Haikou Expressway in Fujian province late on Friday 4 December;
   the blaze trapped a passenger bus behind the truck. State broadcaster
   CCTV reported 22 dead at the scene and four more in hospital; the driver
   was detained. — *Source: Reuters / CCTV / Xinhua, 5 December 2026*
3. **China tests space weapon.** China's first-ever test of a weapon fired
   from an orbital satellite has lifted the veil on space warfare, a top US
   admiral said on Saturday, expressing surprise at Beijing's brazenness.
   Reuters had reported on Friday that China conducted the groundbreaking
   test in late October. — *Source: Reuters, 5 December 2026*
4. **Hegseth seeks $1.5 trillion defence budget.** US Defense Secretary Pete
   Hegseth urged Congress on Saturday to fulfil President Donald Trump's
   request for $1.5 trillion for the Defense Department in 2027, a sharp
   increase from the $901 billion approved for 2026, in a speech at the
   Reagan National Defense Forum in California. — *Source: Reuters,
   5 December 2026*
5. **India's IOC in $1.8bn green plan.** Indian Oil Corporation approved
   projects worth 166.49 billion rupees ($1.79 billion), including a
   500,000-ton-per-year green ammonia plant at Nagapattinam and
   petrochemical expansions at three refineries. — *Source: Reuters,
   5 December 2026*
6. **England reach World Cup.** England secured a place at a seventh Women's
   World Cup on Saturday, beating Ukraine 3–0 at Wembley to complete a 7–0
   aggregate win in their European qualifying playoff; Iceland qualified for
   their first Women's World Cup with a 3–1 win over Portugal. — *Source:
   Reuters, 5 December 2026*

## Files

- `entry.png` — the front page, 1024×1024, 763,803 bytes (under the 1 MiB limit).
- `main.ts` — copies `entry.png` to the output directory and verifies the copy.
- `LICENSE` — MIT.

## Run it locally

Requires Node.js 22 or newer. No dependencies, standard library only.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `entry.png` to `out/entry.png`. The script exits non-zero if the
source is missing, is not a valid PNG, is over 1 MiB, or if the copy differs
from the source in size or SHA-256. Without `MAKEFUN_OUTPUT_DIR` it writes to
`/output/entry.png`, the path the scorer uses.
