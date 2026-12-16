# Paint World — BUILD957 fix package
Version: `20261216-957`. Base: **paint-world-v2**, pinned **0340847f1c2fffe1984cd1b8e2c20b9115a35372** (BUILD956). This is a delta, not a standalone replacement repository. Only apply to the verified base or review the diff against any later commit. Do not apply to live main.

## What changed
- Removed the full-width pasted purple/pink strip from the PC drawing foreground. Invite+ remains the real existing button, with its original painted slice and handler.
- Reinforced existing painted edge treatment using existing reference pixels: PC lobby settings/Players/Chat, drawing Players/Chat and header, and Play/Friend/Join/How/Record/Options/Invite plates. No new generated images, logo or character art. Original background and phone lobby/drawing controls/coordinates are unchanged. Exact reference matching still needs the owner's visual review.
- Winner PC: centered original rank badge, avatar, name and score, with the existing podium art separated below; 1st/2nd/3rd have descending pedestal heights and 2-player case still hides 3rd. No podium ranking logic change.
- Render the authoritative player name without ellipsis and show (You) in a separate non-clipping line. Longer names may wrap where necessary. Previously saved shortened names cannot be reconstructed; re-enter the full name (up to 24 characters) in Options and save by Enter or blur. Crown and settings behavior unchanged.
- All active runtime version stamps, cache keys and invite-version guard updated to 957. Prior frozen-frame transition, guest waiting behavior and 3-round/Play Again behavior retained.
- Engine file is byte-for-byte BUILD956 except the build version stamp. Rejoin announcement rate limiting (host 30 seconds, chat duplicate 20 seconds) is deliberately retained; an immediate rejoin may not emit a second join message. This does not change joining or chat transport. A separate explicit leave/rejoin announcement feature requires owner-approved event semantics and multiplayer regression testing.
- Baked original cloud occlusion is not repaired or claimed repaired.

## Apply safely
1. Download this archive, extract it into a separate temporary directory (not main). Set PATCH_DIR to that extraction directory.
2. In the game repository, ensure your working tree is clean. No push is required or authorized by this package.

```bash
git status --short
git switch paint-world-v2
git rev-parse HEAD
# Must be 0340847f1c2fffe1984cd1b8e2c20b9115a35372.
# If it isn't, stop and review differences before applying.
git diff --exit-code
git diff --cached --exit-code
PATCH_DIR=/absolute/path/to/extracted/BUILD957
(cd "$PATCH_DIR" && sha256sum -c SHA256SUMS)
cp -a "$PATCH_DIR"/. .
git status --short
git diff -- index.html version.json
node --check app-957.js
node --check pw-ui-957.js
node --check assets/pw957/manifest-957.js
python3 -m http.server 8000
```

3. `index.html` and `version.json` replace the existing root files. The new versioned root files and `assets/pw957/` are additions; leave every previous asset file intact. `index-957.html` is a versioned backup. APPLY.md, release-957.json and SHA256SUMS are documentation/checksums. Don't delete old assets because BUILD957 still references earlier original reference slices.
4. Test at http://localhost:8000/index.html locally. Use ?test=home, ?test=lobby, ?test=choose, ?test=drawing, ?test=guessing, ?test=winner, ?test=invite, ?test=join to access the existing QA frame navigation; this is **mock state**, not public multiplayer.
5. Only after Mohit explicitly approves a test deployment, use an isolated preview commit on paint-world-v2 (never main). Use the commit-pinned URL; raw.githack branch URLs can serve a cached old index independently of query strings. Verify the badge, the loaded runtime stamps, and version.json all say 957. Do not reuse older-build invitation links; generate a fresh invitation.

## Required acceptance tests (public + devices)
- At 320x568, 360x800, 390x844, 768x1024, 1365x647, 1920x1080, 3840x2160: home, menus, panels, lobby settings and player rows, chooser/waiting, both drawing roles, winner, invite. Verify no unintended clipping/overlap; real device keyboard, touch drawing, scrolling, and tablet orientation are not covered by desktop viewport emulation.
- Two distinct browser profiles/devices, two distinct names (including a 24-character name): fresh room, correct 2 player rows and host crown, full name and (You), actual manual code and invite-link join/rejoin. Verify room/version in clipboard after pasting elsewhere. Check both ways chat, earlier history and intentional rapid-rejoin announcement suppression.
- Host settings exactly Players, Draw Time, Rounds, Game Mode, Hints; guest read-only. Check all options and sync. No Done, Language, Word Count or Custom Words UI.
- Set Rounds=3, Draw Time=30, Easy; solo START rejects, second client joins, START starts. Each of 6 turns gets exactly three word choices for drawer, guesser sees waiting and never secret, host and guest each draw with stroke visible to other, guesses/points correct. Verify timer/hint, toolbar, Invite+ no pasted strip, game header and panel rim artwork. Verify winner order/score, visible two unequal-height podiums only, Play Again returns both with settings retained.
- Quick Play, tools, audio, clipboard paste, actual phone and distinct device remain acceptance tasks. Mohit must approve artwork and original cloud occlusion separately.

## Gate
HOLD until public BUILD957 test, actual phone/other device tests and visual owner approval. No live main update is authorized. See release-957.json and QA results for checks actually performed in this packaging run.
