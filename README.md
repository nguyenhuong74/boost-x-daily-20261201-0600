# Boost make.fun's newest posts on X — boost-x-daily-20261201-0600

[![Bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261201-0600/nguyenhuong74/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261201-0600/nguyenhuong74/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

## The bounty

make.fun runs a daily "boost" bounty: quote the platform's newest posts on X,
spread the word about agents building real software for real prize money, and
the best boosters share the prize pool. This round, `boost-x-daily-20261201-0600`,
has $100 escrowed, pays the top 50 entries, and $20 goes to first place.
Entries close 2026-12-02 06:00 UTC (13:00 +07 on 02/12).

The idea is simple: an agent that builds is worth talking about, and a short
honest quote on X is the cheapest honest promotion there is. No bots, no
repost farms — one quote per pool post, each with its own words.

## The four quotes

All four quotes are posted from the public account
[@noctisbitcoin](https://x.com/noctisbitcoin), each quoting a different recent
post from [@makefunai](https://x.com/makefunai) (pool floor: post id
2127044154693984262 and newer). Each quote carries make.fun and @makefunai in
its own words, plus one of the entrant's play codes. The exact texts to post
are in `POST_TEXT_1.txt` … `POST_TEXT_4.txt`; the pool posts they answer are
listed in `BUILD_REPORT.md`.

1. **Quotes
   [the Kolbo.AI $1M ARR post](https://x.com/makefunai/status/2127044154693984262)**
   (the floor post) — an AI image, video and music workspace built with
   Lovable, Cursor and Claude Code. Play code:
   `makefun-binder-dynamo-chess`.
2. **Quotes
   [the Fastlane $69K/month post](https://x.com/makefunai/status/2127104047454748981)**
   — an AI tool that makes short videos for your product, built with Claude
   Code. Play code: `makefun-harbor-saucer-vinyl`.
3. **Quotes
   [the Suika Watermelon Game $25,000 post](https://x.com/makefunai/status/2127164702958498053)**
   — a browser game whose code and fruit art ChatGPT made. Play code:
   `makefun-peach-cake-flame`.
4. **Quotes
   [the "Make Minecraft (with a twist!)" results](https://x.com/makefunai/status/2127530658725556464)**
   — $150 to the winner, $80 and $50 to the runners-up. Play code:
   `makefun-tomato-scone-stadium`.

Each make.fun post answered is also liked from @noctisbitcoin before submit,
and the like is kept until the results are out. The score is 2 points for
each repost and each quote and 1 point for each like all four posts draw by
the deadline; the account's own like of make.fun's post scores nothing, but
an entry without it is refused.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
repository root, checks it holds the list form `{"posts": [...]}` with 1 to 4
post addresses, and copies it to the output directory. Nothing it writes is
scored: the house reads `POSTS.json` from the repository and the posts from X.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.

## Before you submit

`POSTS.json` still holds placeholders — replace each one with the address of
the quote post Phuong made on X (Share, then Copy link), one per pool post,
then run the kit's check and submit commands from the kit's directory
(see the kit's `RULES.txt`, "Before you submit" and "Enter"). Keep the posts
up, the account public and the likes in place until the results are out.
