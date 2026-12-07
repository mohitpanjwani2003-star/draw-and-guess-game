# Draw & Guess

An original multiplayer draw-and-guess game built with vanilla HTML/CSS/JS.
No framework, no build step — open `index.html` or host the folder anywhere static.

## Features
- Create a private room, share the link (`?room=XXXXX`) or 5-letter code; friends join from their own phones, anywhere.
- Player name and avatar are saved on the device (localStorage) and pre-filled next time.
- Customisable original SVG avatar (face, eyes, mouth, hat, background), shown in the player list.
- Real voice chat between players (WebRTC via PeerJS) with mute/unmute and per-player mic indicator. Game works without mic permission too.
- Skribbl-style layout: player list with rank/avatar/score, top timer + round + word hint with letters revealing over time, centre canvas, drawing tools (colours, brush sizes incl. thinnest, fill background, eraser, undo, clear), side chat/guess box.
- Drawer picks 1 of 3 easy words; guesses are case-insensitive; points by speed plus drawer bonus; close-guess hint.
- Turns auto-rotate through all players, rounds continue automatically to the final podium. Host only presses Start once.
- Original WebAudio sounds (join, correct, round start/end, ticking) with mute toggle.
- Lightweight: batched canvas stroke sync over PeerJS data connections for a no-lag feel. Responsive phone layout.

## Files
- `index.html` — page structure
- `style.css` — all styling
- `app.js` — game logic, networking (host-authoritative), voice, sounds

## Friends & storage
- Username, avatar, a persistent friend code (`DG-XXXXXX`) and the friends list are saved in **localStorage on that device/browser** and restored on every visit.
- Add friends by their friend code; green dot = online, grey = offline. Presence uses PeerJS: a player is "online" while their game page is open. Status refreshes every 30s or with the Status button. Invite creates a room and copies the room link to send to the friend.
- Honest limit: this is device-local storage with **no account server**, so username/friends do not sync across devices or browsers, and clearing browser data resets them. True accounts would need a backend (e.g. Firebase/Supabase) later.

## Notes
- Multiplayer uses the public PeerJS cloud for signalling; the room host's browser runs the game logic, so the host should stay in the room.
- Voice is a WebRTC mesh; best with small groups.
