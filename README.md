# Draw & Guess

An original multiplayer draw-and-guess game for the browser. Create a private
room, share the link or code, and friends on any phone can join, draw, guess
in chat, and talk on voice chat.

Play: https://mohitpanjwani2003-star.github.io/draw-and-guess-game/

## Features

- Home page shows your username as your identity (avatar + username chip,
  big "Set your username" field with Save, saved on device and restored);
  your short 5-character UID (no prefix/dash, e.g. K7P2X) is a small secondary row. Customisable avatar (saved)
- Create/join rooms by short 5-character code (e.g. K7P2X) or shareable `?room=K7P2X` link
- Menu with Home, Friends, Settings and Back navigation
- Friends list with persistent short 5-character UIDs (old long codes still accepted and normalised), mutual add (adding someone adds you to their list too, delivered when both pages are open; removed friends are not re-added), online/offline presence,
  in-game invites (online friends get an invite popup with a Join button;
  offline falls back to copying the room link)
- Click any player in game for their profile: Add Friend, mute, vote kick
- Recently Played section on the Friends page: recent co-players (UID,
  username, avatar, last played) saved on device, most recent first,
  with Add Friend and Invite buttons and online/offline dot
- Lobby settings like the reference: Players (default 8), Language
  (English/Hindi/Spanish/French/German/Portuguese/Italian word lists),
  Drawtime (default 80), Rounds (default 3), Game Mode
  (Normal = hints reveal over time, Hidden = no hint letters,
  Combination = fewer hints in the second half), Word Count (default 3),
  Hints (default 2, controls how many letters reveal), custom words
  (minimum 10, 1-32 characters each, 20000 maximum, comma separated)
  with "Use custom words only". Settings sync from host to all joiners.
- Top hint bar: GUESS THIS / DRAW THIS, underscores per letter with the
  letter count beside each word (e.g. 6 7), hint letters revealing in place
- Auto-rotating turns — host starts once, next drawer is automatic
- Hint letters reveal over time, close-guess feedback, speech bubbles,
  turn-end points, podium, then back to lobby
- ~26 colours, 5 brush sizes, flood fill, eraser, undo, clear
- Real WebRTC voice chat between players (mic is for talking, not guessing)
- Original WebAudio sounds with volume/mute settings
- Glass, phone-first responsive UI (single-column home and canvas-first
  game screen at phone widths, no horizontal overflow)

## Tech

Vanilla JavaScript + Canvas + PeerJS (WebRTC data + voice). No framework:
browser games run JavaScript/WebAssembly, and for this game network sync is
the bottleneck, so lightweight vanilla JS with batched stroke sync keeps it
fast with no lag feel. Hosted as static files on GitHub Pages.

## Limits

- Name, avatar and friends are stored in `localStorage` on each device only;
  they do not sync across devices/browsers, and clearing browser data resets
  them. True accounts would need a backend (e.g. Firebase/Supabase) later.
- "Online" means the friend has the game page open. Mutual friend-add
  delivery needs both pages open at some overlapping time (no server).
- The host's browser runs the game logic, so the host must stay in the room.
  Connection help included: multiple STUN servers, heartbeat ping/pong,
  auto-reconnect with backoff (score/place kept for a 45s grace period,
  state + canvas resync on rejoin), and reconnect on tab-visible/network
  back. There is no TURN server or game server, so a host closing their
  tab, or very strict NAT/firewalls, can still end a room.
- Voice chat is a WebRTC mesh, best with small groups.
- Two-device live gameplay/voice should be tested with a real friend.

## Auto-update / deploying (cache-busting)

Every deploy MUST bump the build version in all three places to the same
new value (e.g. `20261207-9`):

1. `window.BUILD_VERSION` in `index.html`
2. The `?v=` query on `style.css` and `app.js` in `index.html`
3. `"version"` in `version.json`

On load the page fetches `version.json` with `cache: 'no-store'`. If the
server version differs from the page's `BUILD_VERSION`, it reloads once
with `?v=<server version>` added (existing params such as `?room=K7P2X`
are preserved, so invite links keep working). A `sessionStorage` guard
(`dg-reloaded-for`) prevents reload loops. This makes cache-bypass
automatic for everyone on every update — no manual link needed.
