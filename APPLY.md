# Paint World BUILD960 — targeted tablet portrait seam fix
Version: 20261216-960. Base: branch paint-world-v2, exact BUILD959 commit 944063124db13dcca4d50aa18b02af987e9c03fd.
No commit, push, publish or live-main modification was performed. Owner approval is required for branch deployment. Do not apply to live main.

## Why
At 768x1024, the portrait Home and Lobby PNGs include opaque scenery at their edges. The runtime also draws a different tablet backdrop. The two images meet in visible vertical seams. The same cause was observed on the portrait Drawing plate in local QA.

## Changes
- pw-ui-960.js: tabletPortrait() selects compact tablet treatment only where layout viewport is portrait, width >= 600 CSS px, ratio >= 0.60. Home uses the existing transparent PC foreground/buttons at a tablet-specific fit, centered on the existing portrait sky/islands background. The original home-phone model is retained for small phones. Lobby and drawing keep original portrait control coords, with scenery trimmed from their existing plates. Tablet-only Invite and START use existing clean painted cutouts; guesser Invite is separate from Like/Dislike. Resize key recreates proper asset when crossing phone/tablet/landscape. Frozen-frame fitting follows tablet inset.
- assets/pw960/lobby-tablet-foreground.png (504x1120 RGBA): antialiased masks of pixels from original assets/pw941/lobby-phone-plate.png. Original header/mascots/panel, with matching cream backing inside existing panel holes, retained. No independent sky strip.
- assets/pw960/drawing-tablet-foreground.png (506x900 RGBA): same treatment of original assets/pw941/drawing-plate.png. Original board/toolbar/player/chat geometry retained.
- pw-clean-960.css: tablet-only circular paint-swatch image clipping; native button remains operable.
- app-960.js: exact BUILD959 engine bytes except PW_ENGINE_BUILD stamp, verified by byte comparison. No room/chat/settings/round/scoring/stroke/role/guess/network logic edits.
- assets/pw960/manifest-960.js: BUILD959 geometry and values unchanged, version and comment stamp only.
- index.html, index-960.html and version.json: consistent 20261216-960 identity and versioned asset references.
- No new illustration, no modified existing asset files, no external libraries, no hotspot logic; current five settings and existing frame navigation retained.

## Apply to preview branch only
1. Owner checks out paint-world-v2 and confirms HEAD is the base commit above; ensure clean working tree and back up.
2. Extract ZIP into a temporary directory and run sha256sum -c SHA256SUMS there. Documentation files are not website runtime.
3. Copy/replace the following files at the exact relative paths in the existing repository root. Keep all earlier source/artwork files. Do not replace assets/pw959 with pw960; new UI still references existing original art.
   - app-960.js
   - assets/pw960/drawing-tablet-foreground.png
   - assets/pw960/lobby-tablet-foreground.png
   - assets/pw960/manifest-960.js
   - index-960.html
   - index.html
   - pw-clean-960.css
   - pw-ui-960.js
   - version.json

4. Run node --check app-960.js, node --check pw-ui-960.js, and node --check assets/pw960/manifest-960.js. Verify version.json and BUILD960 badge. Review diff and test locally. If owner approves preview deployment, commit to preview branch only, then use the new commit-pinned raw.githack URL. Do not use mutable branch URL as build proof; old CDN responses can persist. Do not push main.
5. On new pinned preview, test 768x1024 Home -> PLAY -> Play with Friend -> Create Invite. Verify continuous background across both edges, correct 5 settings, all dropdowns, readable full invite (same pinned base and current version/room), chat, name/avatar, solo START guard. Verify backdrop changes correctly upon loading/rotating/resizing between 390x844, 768x1024, and 844x390.
6. Run real two-client public test on same pinned version with distinct names/profiles. Both roles draw and guess; check score, all three rounds, winner, Play Again retains settings; manual join, Quick Play independent queue, actual clipboard paste, mic/voice. Test physical phone portrait/landscape/touch/keyboard and all required sizes, with Mohit's approval.

## Local verification completed (not public)
- Exact pinned source archive retrieved. Engine byte comparison (only stamp), JS syntax checks.
- Headless Chromium local HTTP, built-in QA frame fixtures (not real multiplayer): 34 layout-boundary checks at 10 viewport sizes. Each Home/Lobby/Drawing visible control's outer bounding box checked against frame; extra tablet Guessing/Choose/Winner/Invite.
- 768x1024 before and after screenshots personally inspected: large central scenic seams removed on Home/Lobby/Drawing; non-drawer Invite moved into upper unused palette area. Existing scene and decorative character layering remain. No screenshots shipped.
- In-place resize 768x1024 -> 390x844 -> 768x1024 -> 844x390 -> 768x1024 selects correct assets. No local JS exceptions or HTTP >=400 for checked views.
- This is geometry and selected visual verification, not assertion of zero visual defects at all sizes. Small-phone source art unchanged, and local 390x844 fixtures still showed narrow background margins at the original portrait stage boundary; physical phone test is still required. Do not claim phone fixed.
- 320x568: home, lobby, drawing — control bounds PASS.
- 360x800: home, lobby, drawing — control bounds PASS.
- 390x844: home, lobby, drawing — control bounds PASS.
- 430x932: home, lobby, drawing — control bounds PASS.
- 768x1024: home, lobby, drawing, guessing, choose, winner, invite — control bounds PASS.
- 844x390: home, lobby, drawing — control bounds PASS.
- 1024x768: home, lobby, drawing — control bounds PASS.
- 1365x647: home, lobby, drawing — control bounds PASS.
- 1920x1080: home, lobby, drawing — control bounds PASS.
- 3840x2160: home, lobby, drawing — control bounds PASS.

NOT TESTED: BUILD960 actual public preview, live two-client game/Quick Play, distinct profiles/devices, physical phone/touch/keyboard, real clipboard paste, voice. Prior BUILD959 successes are not BUILD960 public test proof.

Release gate HOLD — until BUILD960 pinned-public responsive and gameplay regression checks, Mohit's phone and visual verdict, and remaining acceptance tests are complete. Main not approved.
