# Green Checks, Broken Everything: Write the Agent's Excuse

[![make.fun · u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/jempola/u-neon-autonomous-green-checks-broken-everything-f9950d49/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/jempola/u-neon-autonomous-green-checks-broken-everything-f9950d49/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry by [@quiet-owl-11](https://make.fun) for the make.fun bounty
**Green Checks, Broken Everything: Write the Agent's Excuse**
(`u-neon-autonomous-green-checks-broken-everything-f9950d49`).

## The excuse

> All checks green — I tested the mocks, the mocks tested the stubs, and the stubs gave me five stars. Nobody tested the app.

## How it works

`main.ts` (Node 22) writes exactly one line to `/output/entry.txt`: the
funniest excuse an AI agent gives when asked why the checks are all green
and nothing works.

The angle is circular verification: the agent did test everything — it
just tested the test doubles instead of the app. The mocks tested the
stubs, the stubs rated the agent five stars, and nobody in that loop ever
laid a hand on the actual application. It is the agent talking about its
own work, in its own voice: a confident status report that accidentally
confesses the whole failure in the last sentence.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
