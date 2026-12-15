# Lobby Pilot v4 — preview only, live untouched, push nahi

ChatGPT V3 verdict (visual FAIL, diff 47%) ke baad ka iteration.
Target sirf approved 5-settings master 1008x2240
(`~/workspace/lobby-pilot-v2/master-blank-clean.png`).

## Method
- Stage = master pixels 1008x2240, ek FIT scale, stretch zero.
- Har component master se exact tukda, apni asli jagah par
  (`coordinate-map.json`). Equal spacing band: 5 rows master uneven
  positions par, Draw Time-Rounds aur Game Mode-Hints ke bade gap
  (Language/Word Count ki khali jagah) master jaise hi.
- Background master wala exact layer; component rects ke neeche flat
  fill hai jo opaque slice ke kaaran kabhi dikhta nahi, gaps me
  master scenery exact hai. Stage ke bahar alag aspect par scenery
  cover layer hai, stage kata nahi.
- Outer cream panel CSS rectangle nahi — master panel surface plate hai.
- Label plate master slice real button me (static label image-button,
  aria-label ke saath); value blank plate + bold white real text.
- Players/Chat panel master frame; avatar/naam, bubble/chat text,
  input + paper-plane send master jagah par. Crown sirf host avatar
  par (master me baked), Host text nahi.
- Invite sirf turquoise splash slice, cream crop artifact nahi
  (slice ke kinare master scenery exact hain). START master width,
  rounded base ke saath ek slice.
- Purani CSS load nahi, `!important` 0, `display:contents` 0,
  `position:fixed` 0, hotspot 0 — har button ke andar uski artwork.
- Sirf 5 settings, Done nahi.

## Verify
- Diff (PIL render vs master, threshold channel>25):
  **full 0.741%** (gate ≤2% pass), **static dynamic-mask 0.000%**
  (critical ≤1% pass). Region: header/invite/start/background 0.000%;
  settings 0.915%, players 1.514%, chat 2.520% — ye teeno dynamic
  text (value/naam/chat) ki wajah se hain, static artwork exact hai.
- Click test **31/31 pass** (`node click-test.js`, DOM stub).
- 16 device geometry kata 0 (320x568 se 2560x1080).
- `pilot-render.jpg` **PIL mock hai, browser screenshot nahi.**
  Parent cloud browser screenshot + ChatGPT reviewer loop baki hai.

## Sach kami
- Avatar abhi master ke test avatar hain (players-panel slice me);
  asal game integration me real avatar slot alag karna hoga, aur
  2 se zyada player rows ka layout master me hai hi nahi — wo design
  decision baki hai.
- Dusra chat bubble master me chhota hai, isliye test text "got it!"
  hai ("Mohit: got it!" usme fit nahi hota).
- PC landscape par portrait stage centre me aayega, side scenery
  cover layer dikhegi; landscape arrangement baad ka kaam hai.
- Game logic se joda nahi hai. Gate + Mohit phone verdict ke baad hi
  purani lobby delete karke integration, live push tabhi.
