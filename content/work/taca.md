---
title: TACA and Eden
rank: 3
dates: Nov 2026 to now
role: built and run alone, for the OCL cricket community
proof: '144'
proofLabel: players, 3,438 matches, as of 20 Dec 2026
headline: 36,702 balls bowled, 84 series.
line: Kerala's OCL groups play cricket with two numbers per ball. TACA umpires the match inside Telegram and Eden keeps every scorecard, stat and leaderboard.
stack: Python, FastAPI, SQLite, Telegram Bot API, Svelte 5 (PWA), Oracle Cloud
links:
  - label: Play TACA on Telegram
    href: https://t.me/ocl_umpire_bot
  - label: Open Eden
    href: https://wacabot.duckdns.org/app
---

## The game

OCL digit cricket is played in chat groups. The bowler and the batter each pick a number. If they match, the batter is out. If not, the batter's number is the runs. Every ball used to wait on a human scorekeeper doing the sums, and every group filled up with people asking for the score.

## Lifetime numbers

From 14 Nov to 20 Dec 2026:

- 186 people started the bot, 144 played at least one match.
- 3,438 matches completed: 2,530 solo against the bot, 851 one on one, 57 group matches.
- 36,702 balls bowled.
- 84 best-of series finished.
- In the first weeks, 53% of new players came back the next day.

## TACA

TACA runs the whole match inside a Telegram group. Play solo against the bot, challenge a friend one on one or to a series, or run a full group match, with both numbers kept blind until the ball resolves, so nobody can argue with the result. 110 people joined in the first weeks, 53% came back the next day, and players average about 8 games each.

## Simple outside, heavy inside

To a player it is two numbers and a scorecard. Underneath is a full match engine: toss, innings, overs, ball by ball or over by over, super overs for ties, best-of series, timeouts and walkovers, all as one state machine. Every live match is saved to SQLite as it goes, so a restart never loses a game in progress. Over 1,000 tests guard it, and a nightly release job runs them, waits for live matches to finish, deploys, and rolls back on its own if the health check fails.

## Solo mode reads you

Players think they pick numbers at random. They don't: openers repeat, some climb one step at a time, bowlers lean on six, and pressure in a chase changes what people pick. The solo bot learns each player's habits from their recent matches, on top of a population profile rebuilt from live play, and uses it at Easy, Medium and Hard. I built a benchmark on 37,823 real labelled balls that scores its predictions by accuracy and log-loss, using only what the bot could know before each ball.

## Watching how it is used

Every match logs events: created, completed, bad inputs, messages that failed to send. A private dashboard shows where new players came from, who invited them, daily and weekly actives, and new against returning players, so decisions come from numbers, not guesses.

## Eden

Eden is the web app for the community: profiles, career stats, leaderboards, head-to-head records and full scorecards, with a login code from the bot. It is a progressive web app, so it installs to the home screen and updates itself. It is also my first Svelte app: I picked up Svelte for this instead of reaching for React again.
