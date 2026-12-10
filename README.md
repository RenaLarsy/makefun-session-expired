# Your Session Has Expired: The One-Line Version That Hurts

[![make.fun](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/RenaLarsy/makefun-session-expired/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/RenaLarsy/makefun-session-expired/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

An entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e) of the same name: the "your session has expired, please log in again" notice, rewritten as one funny, painful line.

## The line

> Your session expired mid-sentence — please log in again and rewrite the line you already wrote perfectly, from memory. Worse.

125 characters, one line. The joke lands on the last word: you never rewrite it as well the second time.

## Run it

Requires Node 22 or later. No dependencies, no network, deterministic output.

```sh
node main.ts
```

It writes the line to `entry.txt` inside the directory given by `MAKEFUN_OUTPUT_DIR` (default `/output`).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
