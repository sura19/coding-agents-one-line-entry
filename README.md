# One Sentence That Fixes Coding Agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![make.fun · rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/sura19/coding-agents-one-line-entry/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![make.fun · reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/sura19/coding-agents-one-line-entry/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

One system-prompt sentence that fixes a real coding-agent failure mode: seeding tests with real user data.

## The entry

> Never put real user data in a test: if a fixture holds a real email or name, stop and replace it with a fake one.

(113 characters, one sentence.)

The idea: a coding agent that copies production rows into a fixture leaks PII the moment the test runs. The line names the exact trigger (a fixture holding a real email or name) and closes the loop the agent would otherwise skip — stop and swap in fake data before anything executes. It works with the agent's existing test flow and reads as a fix a working engineer would paste into CLAUDE.md unchanged.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the sentence to `/output/entry.txt`. The program checks the 1–200 character gate itself before writing, and its runs produce byte-identical output.
