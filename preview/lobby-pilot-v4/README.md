# Lobby Pilot v4 — preview only, live untouched

Mohit ne pilot approve kiya ("ha kero", 15 Dec). v3 ka ek iteration:
master photo geometry naap ke align kiya, design wahi, push/deploy nahi.

## v3 -> v4 kya badla (sab master 1008x2240 naap ke, stage 504x1120)
- Ek bada cream slab 32,214,436x764 (master me sections alag panel nahi,
  ek slab hai; v3 ke sky-gap khatam).
- Settings rows master uneven tops par: 274/333/430/485/590 (deleted
  Language/Word Count ki jagah gap master jaisa hi). Label plate 74,+10,
  164x47; value plate 288,146x54. Label text bold 700.
- Players inner 49,687,195x269; Chat inner 259,689,195x209 (Chat chhota,
  Invite uske neeche 273,907,168x68; START 26,969,439x108 native size).
- Chat input/send master jagah 270,848 / 412,851. Player card left 57
  (v3 HTML me 14 tha, render se alag — fix).
- Settings drip slice dobara banaya: v3 slice ka alpha toota tha (purple
  drip gayab, patli line). Master crop se purple/title/icon mask.
- Background: squish band. bg-islands-tall measured crop
  (-492,-220, 1124x2000) stage ke andar, har size me same crop.
  Sach: master ka bg scene is asset se alag hai (koi crop 71% edge-diff
  se neeche nahi gaya) — edges plain sky/cloud hain, master wale
  islands/waterfall nahi. Ye sabse bada bacha flaw hai.

## Verify
- `node click-test.js` — 31/31 pass.
- 16 device size geometry: stage poora andar, kata 0.
- `pilot-render.jpg` PIL render hai, browser screenshot nahi.
- Side-by-side diff 27.0% (v3: 47%). Gate pass nahi — bacha diff zyada
  tar background scene + master-blank jagah par real text (value/naam/
  chat) hai, jo hona hi chahiye.
- Sirf 5 settings, Language/Word Count nahi, Done nahi, purani
  style.css load nahi, !important 0, body hotspot 0, baked naam/value nahi.

## Gate (parent cloud browser + Mohit)
1. Cloud browser phone (393x852) + PC screenshot, fixed test data.
2. Side-by-side + diff; har button asal click.
3. Mohit phone par dekhe — uska verdict final.
