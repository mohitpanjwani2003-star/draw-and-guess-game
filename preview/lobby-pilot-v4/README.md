# Lobby Pilot v5 — preview only, live untouched, push nahi
(folder naam v4 hi hai taaki preview link wahi rahe)

ChatGPT V3 verdict (visual FAIL, diff 47%) ke baad ka iteration.
Target sirf approved 5-settings master 1008x2240
(`~/workspace/lobby-pilot-v2/master-blank-clean.png`).

## V5 fixes (cloud browser 1920x959 screenshot defects)
1. 2 broken image ka kaaran case mismatch tha: JS key `drawTime` se
   `label-drawTime.webp` banta tha, file `label-drawtime.webp` hai.
   Ab har setting ka `file` naam alag lowercase hai; asset check
   click-test me hai — 25 src, missing zero.
2. Wide screen seam: landscape me `bg-islands-wide.webp` cover,
   body master-sky gradient, bg-master kinare 46px feather —
   vertical seam/pale strip band, stretch zero.
3. Chat header aadha pink aadha teal tha — slice me pink parivar
   Players jaisa solid teal (hue ghumaya, roshni wahi). Isi liye
   master se chat diff bada hai, ye jaan-bujh kar ka badlav hai.
4. Chat flow layout: bubble panel ke andar column flow, naya
   message neeche, bubble text ke hisaab se bada/wrap, scroll.
   Baked bubble slice se blank (panel gradient fill).
5. START: test player count 2 hai, 2 par "Starting game (pilot)"
   state; "Need 2+ players" sirf 2 se kam par.
6. Settings select ke baad pill blank: value image preload +
   span apni layer + agle frame repaint guard.
7. Invite modal dim gehra (rgba .48) aur box-shadow se stage ke
   bahar bhi dim.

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
- Diff (PIL render vs master, threshold channel>25) V5:
  **full 2.665%**, static dynamic-mask 1.082%. Chat region 22.689%
  — ye V5 ke jaan-bujh kar teal chat header + flow bubble ki wajah
  se hai, master ka pink/teal jagged header ab target nahi hai.
  Header/invite/start/background 0.000%; settings 1.091%,
  players 1.514% dynamic text ki wajah se.
- Click test **35/35 pass** (`node click-test.js`, DOM stub),
  missing image zero (25 src case-sensitive check).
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
