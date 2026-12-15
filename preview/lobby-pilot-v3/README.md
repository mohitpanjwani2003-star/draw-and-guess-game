# Lobby Pilot v3 — ChatGPT method, preview only

Live site untouched hai. Ye `paint-world-v2` branch par preview hai,
gate pass bina push/deploy nahi hoga.

## Method
- Purani `style.css` load hi nahi hoti (BUILD902 `display:none` wala bug
  yahan aa hi nahi sakta). `!important` 0, `display:contents` 0,
  `position:fixed` 0, body hotspot 0.
- Artwork approved master photo (1008x2240) se **tukde** kaat ke:
  header, pencil/brush characters, settings drip, label plate,
  pink/teal/purple blank value plates, Players/Chat drip headers,
  blank chat bubbles, Invite splash, START splash.
  Coordinate rang-component naap ke mile (`slice_assets.py`), andaza nahi.
- Baked naam/chat/value kisi slice me nahi — sab real text real button par.
  Static text (title, Invite +, START GAME) photo wala hi hai.
- Sirf 5 settings: Players, Draw Time, Rounds, Game Mode, Hints.
  Language/Word Count nahi, Options Done nahi (Mohit ki order).
- Fixed canvas 504x1120, ek FIT scale (`min(w/504,h/1120)`), stretch zero,
  kuch kata nahi. Background alag layer cover. Fredoka self-hosted.
- Real button apni slot me: back/mic/deafen, 5 label+value dropdown,
  chat input/send, Invite modal Copy Link/Code + confirmation,
  START real state (Need 2+ players). Crown sirf host avatar par,
  Host text nahi.

## Verify (is round me)
- `node click-test.js` — 31/31 pass (har click ka result assert).
- 16 device size geometry: stage har size me poora andar, kata 0.
- `pilot-render.jpg` PIL render hai, **browser screenshot nahi**.
  Side-by-side master vs render diff 47% hai kyunki layout recompose
  kiya (rows barabar, panel jagah badli, background alag crop) —
  ye gate pass nahi hai, sach number hai.

## Gate (parent cloud browser + Mohit)
1. Cloud browser phone (393x852) + PC screenshot, fixed test data.
2. Side-by-side + diff; har button asal click.
3. Mohit phone par dekhe — uska verdict final.
4. Pass ho tabhi asal game logic se jodna (purani lobby DOM/CSS delete,
   overlay nahi), phir baaki screens ek-ek karke.
