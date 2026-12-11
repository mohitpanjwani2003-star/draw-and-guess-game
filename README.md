# Draw & Guess

An original multiplayer draw-and-guess game for the browser. Create a private
room, share the link or code, and friends on any phone can join, draw, guess
in chat, and talk on voice chat. Quick Play finds a public room or creates a
public waiting room.

Play: https://mohitpanjwani2003-star.github.io/draw-and-guess-game/

## Features

- Username + avatar (random character or your own photo), saved on device
- Create/join rooms by short code or shareable `?room=CODE` link; joining
  after the game has started works, and the host role transfers if the host
  leaves so the room keeps going
- Lobby settings: Players (2–8), Language, Draw Time, Rounds, Game Mode
  (Easy / Medium / Hard word mix), Word Count (3), Hints, and custom words
  (minimum 10). Settings sync from host to all joiners.
- Pick 1 of 3 words, draw it, everyone else guesses in chat — faster guess,
  more points. Turns rotate automatically; podium at the end, then Play Again
  back to the lobby.
- Your Record on the home screen: your games played, games won, likes and
  dislikes received.
- Brush colours/sizes, flood fill, eraser, undo/redo, clear
- Real WebRTC voice chat with mic and deafen controls
- Home-page music and original WebAudio sound effects, with volume/mute
  settings
- Glass, phone-first responsive UI

## Tech

Vanilla JavaScript + Canvas + PeerJS/MQTT transports. No framework, no game
server: the host's browser runs the game logic, with heartbeat, auto-reconnect
(score kept through a grace period) and canvas resync on rejoin. Hosted as
static files on GitHub Pages.

## Limits

- Name, avatar and Your Record are stored in `localStorage` on each device
  only; they do not sync across devices/browsers.
