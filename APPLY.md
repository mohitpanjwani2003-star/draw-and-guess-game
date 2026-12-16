# Paint World BUILD959 — targeted visual release candidate
Version `20261216-959` • Base `de02d557be383b80579676811fe8b0f3c38ed457` (BUILD958, paint-world-v2). Delta package, not a standalone repo. Do not touch main or the live site.

## Changes
- D01: Original How to Play and Options PNGs receive a narrow colour-matched wavy painted rim on previously straight sides and bottom; existing characters, controls, text, dimensions and positions unchanged.
- D02: Desktop winner foreground retains original header position and purple panel. The broken mascot fragments at the panel top are repaired with adjacent original trim and complete pencil/brush cutouts taken from the existing phone winner art. Header, title, controls, rankings and full panel height remain separate. Phone winner is unchanged.
- D03: Original desktop drawing toolbar cream strip is masked to a wavy teal painted silhouette, preserving actual palette, brush-size and tool controls. No change to drawing coordinates or phone drawing art.
- D04: Desktop lobby player area height 142→148 logical px. Conditional compact 41px rows (32px avatars) when 3 or more players; original larger rows for one/two players. Keep crown, names, `(You)`, button actions, order and scroll access to all eight players. Phone lobby unchanged.
- D05: Quick Play transport and fallback unchanged. One player searching 25 seconds without a match is inconclusive; test two eligible independent users using Quick Play.
- D06: Real phone and touch verdict remains pending. Owner must approve reference-art fidelity. Original baked-in cloud artwork unchanged.
- Engine `app-959.js` is identical to `app-958.js` except `PW_ENGINE_BUILD` version. Exactly five settings remained (Players, Draw Time, Rounds, Game Mode, Hints). All network logic, scores, rounds, guess/chat, voice, clipboard and Play Again preserved. New artwork files are edits of existing PNGs, not a redesigned scene.

## Apply only after Mohit approves — do not push main
Extract the ZIP into a separate folder. Set PATCH_DIR to the extracted files. In the local checkout:

```bash
git status --short
git switch paint-world-v2
git rev-parse HEAD
# Expect de02d557be383b80579676811fe8b0f3c38ed457. Stop if different.
git diff --exit-code
git diff --cached --exit-code
PATCH_DIR=/absolute/path/to/extracted/BUILD959
(cd "$PATCH_DIR" && sha256sum -c SHA256SUMS)
cp -a "$PATCH_DIR"/. .
node --check app-959.js
node --check pw-ui-959.js
node --check assets/pw959/manifest-959.js
git status --short
python3 -m http.server 8000
```

`index.html`, `version.json` replace their root versions; other versioned code and `assets/pw959/` are additions. Preserve all old folders/files, which are used by current original art. No push or commit command supplied. Local preview `http://localhost:8000/index.html?test=winner` (QA fixture, NOT public multiplayer).

## Retest
1. Load BUILD959 from approved isolated test deployment, confirm visible stamp, no seams, no blocked controls. Test at 320x568, 360x800, 390x844, 768x1024, 1365x647, 1920x1080 and 3840x2160. Check phone portrait and landscape on actual touch device.
2. Compare original artwork: How to Play, Options, Winner and drawing toolbar; no header/mascot cutoff/overlap. Verify two-player and three-player podium. Test tool actions with actual drawing, guesser view, role swap.
3. Desktop lobby with 3 distinct profiles, see 3 complete rows and own `(You)`. Test long usernames and scroll to all 8 players, open profile from last row. Preserve 5 settings, no other ones or Done, old glass UI or transparent hotspots.
4. Repeat public 3-round 6-turn multiplayer, read-only guest settings sync, chat, stroke both ways, guesses, scores, winner and Play Again retention. Verify current-build invite full link via actual clipboard paste and manual code join. Voice/mic not verified.
5. Quick Play independent clients with compatible room settings, verify both join the same public room automatically; back cancellation works. No change to quick match engine.
6. Mohit final phone and visual review, including original cloud occlusion. HOLD until acceptance. No live main push.
