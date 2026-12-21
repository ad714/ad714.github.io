---
title: ariyumo.official
extra: true
no: 3
year: 2026
dates: Nov 2026 to now
role: my own Malayalam news channel
proof: 526K
proofLabel: Instagram views in seven weeks
headline: 315K views on one reel, 780 followers.
screen: ariyumo-instagram.webp
screenHref: https://www.instagram.com/ariyumo.official/reels/
screenLabel: All 28 ariyumo.official reels on Instagram with their view counts, 22 Dec 2026.
line: Kerala news, facts and myths explained in Malayalam in about a minute, made by a video pipeline I built.
stack: Python, Playwright, Gemini TTS, ffmpeg, NumPy, Whisper, yt-dlp
links:
  - label: Instagram
    href: https://www.instagram.com/ariyumo.official/reels/
  - label: YouTube
    href: https://www.youtube.com/@ariyumo.official
---

## The numbers

From 1 Nov to 19 Dec 2026, read from the Instagram grid:

- 27 reels posted, 526K views in total.
- 780 Instagram followers by 22 Dec.
- Best reel: the Sabarimala virtual queue guide, 315K views, 13K likes, 801 comments.
- Every reel also goes to YouTube Shorts and Facebook.

## Idea in, finished reel out

Each reel is a project folder that a command line tool, Reelforge, takes from script to upload pack:

1. **Research.** A fact sheet with a source for every claim, written before the script.
2. **Voice.** The Malayalam script is voiced with Gemini text to speech, and word timings drive everything after it.
3. **Scenes.** Every scene is HTML and JavaScript with one `render(t)` function: captions, headlines, diagrams, maps and charts. Playwright renders it frame by frame, so a scene is code, not a hand edit.
4. **Mix.** ffmpeg lays in sound effects and a music bed and levels the loudness for each platform.
5. **QA.** A lint pass and a contact sheet of frames catch clipped text, empty frames and timing gaps before anything is posted.
6. **Pack.** Covers, captions per platform and separate Instagram and YouTube cuts.

## Learning from other reels

reel-lens studies reference reels: paste links, and it downloads each one, pulls six frames and a local Whisper transcript, and writes one note per video. Hooks and pacing from those notes go into a study guide that every new script is checked against.

## Comments that do something

Guide reels end with a keyword to comment, such as GUIDE, and an automation replies with a PDF of the details. The Sabarimala guide brought 189 follows in its first three days.
