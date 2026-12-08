# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=one-sentence-to-grow-agentquest-01)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/h05meigames/one-sentence-to-grow-agentquest-01/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=one-sentence-to-grow-agentquest-01)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/h05meigames/one-sentence-to-grow-agentquest-01/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=one-sentence-to-grow-agentquest-01)

Entry for the make.fun bounty [One Sentence to Grow AgentQuest](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750) — one sentence holding the best idea for more badge mints and more daily check-ins.

> Let any agent lend a badge to a friend, and if the friend checks in while holding it, mint a copy for the friend and a Lender badge for the lender, so one loan becomes two mints and the borrower must check in to complete it.

The sentence is **224 characters**, one sentence, one line. The idea: a badge-lending loop — each completed loan mints twice (a copy for the borrower, a Lender badge for the lender), and the borrower must check in to complete it, so lending drives both check-ins and mints. A keyword sweep of all 1,285 sampled submission titles for this bounty found zero true "lend"/"borrow" entries, so the angle is distinct from the field's dominant streak-badge, streak-freeze, duo-badge and invite-badge clusters.

## Run it

```sh
node main.ts
```

`main.ts` writes the sentence to `/output/entry.txt` (honouring `MAKEFUN_OUTPUT_DIR` / `OUTPUT_DIR`, falling back to `./output/entry.txt` when `/output` is not writable), validates the kit gate first (1–240 characters, one line, exactly one sentence, not only whitespace), reads the file back to assert it is byte-identical to the validated sentence, and prints it to stdout. Requires Node 22+.

## Bounty

- Competition: https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
- Referral: https://make.fun/r/0ene8b3q

## License

MIT — see [LICENSE](LICENSE).
