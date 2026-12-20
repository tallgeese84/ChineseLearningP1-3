# Family Chinese classroom

Shark Academy, Hana’s Studio and Mochi each launch Chinese from the usual home screen. Each app loads a local copy of this folder with one fixed learner and its own books. No profile picker or separate installation is needed. The original 华文馆 app remains available.

## Practice

| Course | Daily Chinese target | Writing | Other tasks |
| --- | --- | --- | --- |
| First words | 10 active minutes | 90 characters in 18 small sets, three writes per round | Listen, match a character and choose a tone |
| Primary 3 | 20 active minutes | 219 lesson characters, five writes per round, plus a P1–2 review bank | 285 recognition targets, pinyin, dictation, comprehension, sentence order and short writing |
| Upper primary | 25 active minutes | 202 P5 and 138 P6 characters, six writes per round, plus earlier review | Word choice, dictation, pinyin, contextual vocabulary, inference and extended responses |

Open **Characters** to choose a course, unit or individual character. **Today** resumes the mixed practice. **Stories** offers independent passage practice. **Progress** shows the daily log, assisted and independent writing and lifetime counts. Tap the timer to pause. The clock counts active practice and pauses while hidden or after 45 seconds without interaction.

Each character has a shared count across lessons for this child. A complete stroke sequence earns one write. The guide fades after 15 and disappears after 35. Only unaided, error-free hidden attempts count as independent recall. Passing 50 retains the record and makes room for another character. A dictation may test a character earlier. Higher priority reviews return after difficulty. Repeated successful dictations extend review intervals up to 28 days. A story draft is a self-checked response for a grown-up to read. Reopen its story and complete the short exercises to revisit it.

Stars or coins are earned on each fifth daily write and on reaching 50, once when these coincide, up to ten per day. Existing academic scores and any family cash-reward rules stay separate.

## Storage and migration

After the first online load, let the offline files finish downloading. A Mandarin system voice is needed for sound. Each device keeps its own composition drafts. If the old 华文馆 has exactly one same-name profile in this browser, use **Progress → Bring in my earlier 华文馆 writing** with the existing PIN if set. Only higher matching counts are copied. The old profile and its PIN remain unchanged.

The existing optional family sync carries aggregate character counts, daily totals and skill results. Concurrent offline work merges by maximum per counter. For accurate totals use one device per child at a time and let it sync before switching. Exports and configured review mirrors have a top-level `chinese` section including a recent event sample and draft lengths. They exclude essay text, ink paths and PINs. No additional remote service is required.

## Scope and references

The thematic names, exercises, short texts and response prompts are original practice material. This collection is supplementary and is not a complete MOE course or a calibrated assessment.

- [Singapore MOE primary Chinese syllabus, 2024 cohort](https://www.moe.gov.sg/-/media/files/primary/cl-syllabus-pri-2024.pdf)
- [MOE P1–P2 lists](https://www.moe.gov.sg/-/media/files/primary/2024-character-list-primary-one-to-two-chinese.pdf) for the early reference. The starter and revision courses are selected sets.
- [P3 欢乐伙伴 2.0 character mapping](https://joshuawwy.com/learn/p3-chinese) for lesson membership in standard Chinese. The lists for recognising and writing overlap.
- [MOE previous primary Chinese character list](https://www.moe.gov.sg/-/media/files/primary/2015characterlistprimarychinese.pdf) for upper-primary writing practice. These are difficulty bands, not a claim of exact alignment with a particular school.
- See [NOTICE.txt](NOTICE.txt) for the Hanzi Writer engine, stroke data and pinyin licences.

### Optional assessment in Mochi

Only Euna’s host registers the [Chinese level check](https://github.com/tallgeese84/Mochi_MathP4-6/blob/main/family/LEVEL.md). The shared classroom checks for the host’s level modules before offering the extra tab. Mochi owns its assessment bank, UI and tests. Completed responses can join the usual review and family backup. Unfinished answers and pen paths are excluded from sync.

## Maintenance

The canonical classroom lives in the ChineseLearningP1-3 repository. Run `node family/check.cjs` there. Copy the shared Chinese script, CSS, writer and notices with only the selected course files into each host's family directory. Each host references its own versioned copies and includes them in the offline cache. Keep the query version on the script and in the worker in agreement. The script derives the CSS and book versions from its own URL. When publishing an update, change those versions together with the host cache release. The original standalone site has its own service worker scoped to its own caches.
