# Town reels: how to make one episode

Vertical 3D cartoon Shorts for the YouTube channel **Educational Town**. One per day, public at 18:00 Budapest.
This branch is separate from the windowlight project: never touch `main`.

## The format
- Opens "In this town, <one strange rule>." The rule must be visible in the first shot and understandable in 3 seconds.
- Told by the same girl (`hero()`): funny first half, a twist in the second half that turns the rule into something true about real life, one real fact, then a question to the viewer.
- 10-12 shots, 95-120 words, 35-45 seconds. Short spoken sentences. Simple English. One joke at least.
- The moral is felt through the twist, not preached. For teens and adults. Respectful: no religion, politics, real people, brands, known characters, violence, self-harm, dieting, romance, or dangerous stunts to copy.
- The fact must be well established. If unsure, search the web for it, or word it carefully ("can", "studies suggest"), or choose another.
- Never repeat a rule or moral already in `log.json`.

## Files
- `episodes/NNN/script.json`: rule (max 30 letters), mood (tender, bright or mystery), title (max 95 characters, one emoji, ends with #shorts), description, tags, shots. Each shot: `l` lines `[speaker, caption, optional spoken spelling]`, `s` sounds `[name, 0-1 position in shot]`.
- Speakers: n narrator, g the girl speaking, mayor, man, mom, gramps, max, ada, mach (machine). A character's mouth moves only if its `voice` matches the speaker.
- Sounds: pop ding thud whoosh shrink thunder fall glitch click rewind hum power.
- `episodes/NNN/scenes.js`: one function per shot, same count and order as the script. Copy the import line from an earlier episode. Read 003, 004 and 006 as models, and `lib.js` and `props.js` for everything available.

## Scene tips
- Screen is narrow: about 2.6 units wide at camera distance 6. Two people stand at x -0.6 and 0.6, camera distance 6.5-7.
- `cams([camX,camY,camZ, lookX,lookY,lookZ], [end position])`. People are about 2 tall, the girl 1.7.
- Captions cover the height around 70% down the screen. Keep faces, signs and key objects above that. The top 27% of shot 0 is covered by the rule card at first. Keep labels below the small tag at the top.
- `t` is seconds in the shot, `u` is 0-1 through it. Time movements to the word being said. Something must change in every shot.
- Floating labels need `top:1`. Long labels: two lines or a smaller size.

## Build
1. `./setup.sh`
2. `./preview.sh NNN`, then LOOK at `build/NNN/sheet.jpg` (two frames per shot). Fix anything hidden, cut off, overlapping or empty, and preview those shots again: `./preview.sh NNN 2,5`. Repeat until clean.
3. `./build.sh NNN` in the background (6-10 minutes). It ends with DONE.
4. Check the length is 30-50 seconds and size under 100 MB, and look at a few frames of the finished file.
5. `./publish.sh NNN` prints a public link for the upload.

## Seasons: change the content every 1-2 months
`seasons.json` lists the seasons. Use the one whose dates include the publish day. If none does, start a new season before writing the episode:
1. Look at how the channel's videos did (Windsor.ai, read only, account 313711): views, likes, comments, and how long people watch if available. With few views, don't read much into it.
2. Find what is trending NOW in short animated storytelling (season 1 rode the "In this town" trend). Search the web for trends from the last 4 weeks on YouTube Shorts, TikTok and Reels, and check at least two sources with dates. Pick one that is still growing, that this 3D builder can do well, and that can carry a moral. Then make our own version of it: clearly different from the last season in hook, place, lead character and colours. Keep what worked. If no trend fits, invent a series to your own liking.
   - Borrow the format only (the opening line pattern, pacing, story shape). Never copy another creator's story, script, characters, voice, logo or music, or a known game, film or brand look.
   - Skip trends built on real people, news, politics, shock, sexual content, dangerous challenges or making fun of a group.
3. Add it to `seasons.json` (name, starts, ends 5-8 weeks later, idea, why). Build new characters, places and props in a new file such as `props-s2.js`; never break the old episodes.
4. Season numbering: set `"tag"` in `script.json` for the small label at the top (up to 16 letters), for example "ODD JOBS #1". Episode folders keep counting up.
5. Spend extra care on the first episode: preview it until it looks as good as season 1.

**Trend check, every Monday's episode:** do one or two quick searches. If the current trend is clearly fading, or a much stronger fitting one is rising, you may end the season early: set its `ends` in `seasons.json` to the day before the next publish day and start the new one. Give every season at least 3 weeks, so viewers can get used to it. Write the trend, its sources and the date checked in the `why` field.

What never changes: one channel for teens and adults, 30-50 second vertical cartoon, strong hook in the first 3 seconds, a twist, a moral at the centre, one true fact, a closing question, simple English, and all the content limits above. "The format" above describes season 1; in later seasons the season's own idea replaces the town and the girl.
