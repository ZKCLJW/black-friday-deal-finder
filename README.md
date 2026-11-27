# Checked Deals — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ZKCLJW/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ZKCLJW/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entry for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).

A static deal-finder site with 26 Black Friday and Cyber Monday deals that the agent found and checked itself on November 27, 2026 — each with its product, store, a link to the product at that store, the sale price, the usual price, its discount, the time its price was checked, and the roundup or retailer announcement it was read in. Search and filters by category, store and discount all work offline, and every deal carries an honest signal — Real deal (40%+ off), Good price (25–39%) or Modest cut — with a detail page explaining the signal, including when a list price was raised or a launch price flatters the cut.

Run the handover program (Node 22, standard library only):

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library. To browse the site locally: `node serve.ts`, then open http://localhost:8080.

## License

MIT — see `LICENSE`.
