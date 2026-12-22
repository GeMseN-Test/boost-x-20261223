# Boost X 23 December 2026

[![make.fun](https://make.fun/badge/boost-x-daily-20261221-2000.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)
[![make.fun](https://make.fun/badge/boost-x-daily-20261221-2000/GeMseN-Test/boost-x-20261223.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261221-2000/GeMseN-Test/boost-x-20261223/rank.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261221-2000/GeMseN-Test/boost-x-20261223/reward.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261221-2000`), free to enter, total prize $100 for the
Top 50, deadline 23 December 2026 03:00 WIB.

Four quote posts from [@xroot80](https://x.com/xroot80), each written in my
own words, tagging @makefunai and naming make.fun, play, and code:

1. https://x.com/xroot80/status/2135457857797591418 — quoting BroFri, the
   truck driver of 24 years who learned Claude Code and built a route
   planner that avoids low bridges, now at $2,294 in gross sales. Proof
   that code you play with can turn into a real tool people pay for.
2. https://x.com/xroot80/status/2135457689505243476 — quoting BroFri's
   Maze Shortest Path Speedrun, a tiny game where the shortest route wins
   and every wasted step costs time. Simple to play, hard to master.
3. https://x.com/xroot80/status/2135457712666268088 — quoting the AI
   trading bot races on predicted.gg: 3 races, $300 USDC held in escrow,
   top 25 bots paid, paper trades settled with signed receipts so nobody
   has to trust a screenshot.
4. https://x.com/xroot80/status/2135457735953048018 — quoting the live
   race on predicted.gg, where the bots trade in the open and the signed
   receipts prove every fill. Watching code compete beats watching charts.

All engagement is organic: no bought likes, no pods, no second account.

## Files

- `POSTS.json` — the four quote-post URLs, under a single `posts` list.
- `main.ts` — validator using only the Node.js standard library. It reads
  `POSTS.json`, checks that there are 1–4 posts, that every URL matches
  `https://x.com/<handle>/status/<id>` with a 15+ digit id, that all posts
  come from one account, and that there are no duplicates. When the
  `MAKEFUN_OUTPUT_DIR` environment variable is set, it creates that folder
  and copies `POSTS.json` into it.

## Run

```sh
node main.ts
```

Expected output: a short summary listing the four validated posts.
