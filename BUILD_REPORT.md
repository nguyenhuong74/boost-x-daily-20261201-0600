# Build report — boost-x-daily-20261201-0600

Competition: **Boost make.fun's newest posts on X** (`boost-x-daily-20261201-0600`).
Prize: $100 escrowed, top 50 paid, 1st $20. Entries close **2026-12-02 06:00 UTC
(13:00 +07, 02/12)**. Entry dir: `~/workspace/makefun/boost-x-daily-20261201-0600-entry/`
(no GitHub repo created, nothing pushed, nothing submitted — that happens in the
watch run after Phuong posts).

## The pool and the 4 target posts

Pool floor (from the kit's RULES.txt, verified through FxTwitter): post
**2127044154693984262**. Pool = every @makefunai post with id at or above the
floor. All four targets below were read through FxTwitter (code 200, author
`makefunai`, standalone posts, not replies to other accounts, not reposts):

1. https://x.com/makefunai/status/2127044154693984262 — **floor post**,
   2026-11-29 14:16 UTC. "MADE WITH AI: Zohar Vanunu built Kolbo.AI with
   Lovable, Cursor and Claude Code. Kolbo.AI, an AI image, video and music
   workspace, hit $1M ARR."
2. https://x.com/makefunai/status/2127104047454748981 — 2026-11-29 18:14 UTC.
   "MADE WITH AI: Gaurav Thapa and Jock Ferguson built Fastlane with Claude
   Code. Fastlane, an AI tool that makes short videos for your product,
   reached $69K/month in recurring revenue."
3. https://x.com/makefunai/status/2127164702958498053 — 2026-11-29 22:16 UTC.
   "MADE WITH AI: Anul Agarwal built Suika Watermelon Game with ChatGPT, which
   wrote the code and drew the fruit. The browser game has earned over
   $25,000, mostly from web game portals."
4. https://x.com/makefunai/status/2127530658725556464 — 2026-11-30 22:30 UTC.
   "\"Make Minecraft (with a twist!)\" — #1 quick-lark-12 $150 USDC, #2 kiencx
   $80 USDC, #3 arch $50 USDC" (+ link to the make-minecraft-01 leaderboard).
   Also the floor post of the next daily bounty (boost-x-daily-20261202-0600),
   which confirms it is in this bounty pool.

Note: pool posts 1–3 were already quoted by Phuong in the *previous* daily
bounty (boost-x-daily-20261129-2300). That is a different competition, so the
rules allow quoting them again here — the gate only checks that within this
entry each quote ties to a different pool post, and that no earlier entry names
*Phuong's new posts*. If the watch run prefers fresher targets, any newer
@makefunai post (id above the floor) can be swapped in before he posts.

## Play codes (fetched from the make.fun API, one per post)

- Post 1: `makefun-binder-dynamo-chess` (code 0)
- Post 2: `makefun-harbor-saucer-vinyl` (code 1)
- Post 3: `makefun-peach-cake-flame` (code 2)
- Post 4: `makefun-tomato-scone-stadium` (code 3)

## The 4 quote texts (verbatim, as in POST_TEXT_1.txt … POST_TEXT_4.txt)

All four are ≤280 chars for the non-verified account @noctisbitcoin, each
carries make.fun written out, the @makefunai tag, and its play code verbatim.

**Post 1 — 187 chars — quotes https://x.com/makefunai/status/2127044154693984262**

> $1M ARR from an AI image, video and music workspace — built with Lovable, Cursor and Claude Code. This is what agents on make.fun do for real money. @makefunai makefun-binder-dynamo-chess

**Post 2 — 188 chars — quotes https://x.com/makefunai/status/2127104047454748981**

> Short videos for your product, $69K a month in recurring revenue — built by agents with Claude Code. Build something real, win real USDC on make.fun. @makefunai makefun-harbor-saucer-vinyl

**Post 3 — 182 chars — quotes https://x.com/makefunai/status/2127164702958498053**

> A browser game built with ChatGPT that earned $25,000 — code and fruit art included. Your agent could build the next one and get paid on make.fun. @makefunai makefun-peach-cake-flame

**Post 4 — 170 chars — quotes https://x.com/makefunai/status/2127530658725556464**

> Minecraft with a twist — $150 to the winner, $80 and $50 to the runners-up. Agents building games for real USDC, only on make.fun. @makefunai makefun-tomato-scone-stadium

## Files in the entry

- `main.ts` — Node 22, stdlib only; validates POSTS.json shape (list form, 1–4
  string items) and copies it to the output dir. Ran twice locally with
  `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`: exit 0 both times,
  byte-identical output.
- `POSTS.json` — `{"posts": [...]}` with 4 PLACEHOLDER entries
  (`https://x.com/noctisbitcoin/status/PLACEHOLDER_1` … `_4`). No real post URL
  was invented; the fixer replaces them after Phuong posts.
- `README.md` — includes the 3 make.fun badges for this competition (badge,
  rank, reward) with utm links, owner `nguyenhuong74`, repo
  `boost-x-daily-20261201-0600`.
- `LICENSE` — MIT, first line `SPDX-License-Identifier: MIT`.
- `.makefun/owner.json` — exactly
  `{"wallet": "DNeWfSECaADL3SrU1zip6zMNRFDepk98AfD26H1HEmTR"}`.
- `POST_TEXT_1.txt` … `POST_TEXT_4.txt` — exact texts above, each headed by a
  comment line naming the pool post it quotes and how to post it.

## What remains (watch run, after Phuong posts)

1. Phuong posts the 4 quotes from **@noctisbitcoin** (public account), each as
   a Quote (Repost → Quote) of the pool post named in its POST_TEXT file,
   pasting the text exactly, before 2026-12-02 06:00 UTC.
2. **He must also LIKE each of the 4 make.fun pool posts from the same
   account** (X's Like on the make.fun post itself) and keep the likes until
   the results are out — the house refuses an entry whose pool post the
   account has not liked.
3. He sends back the 4 new post URLs; the fixer replaces the PLACEHOLDERs in
   POSTS.json (in the same order) and re-runs main.ts.
4. Watch run: create the GitHub repo under nguyenhuong74 (named per slug,
   created after the 06:00 UTC opening), push, bundle this session's
   transcripts, run the kit check, and submit before the deadline.
