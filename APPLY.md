# Paint World BUILD958 — targeted fix
Version: 20261216-958. Verified base: branch paint-world-v2, **17207e19d5bceeb6283ba48e17c647b2adc9dcd6** (BUILD957). This delta is NOT a standalone repository. No live main change is authorized.

## Scope and exact changes
- D01: pw-ui-958.js registers a click listener on the existing visible frame (no overlay or hotspot). Only a ready auxiliary popup can close, via its existing X/button handler. The same-origin transparent art's row bounds distinguish panel contents (including cutout interiors) from outer sky; controls inside are excluded. Applies to Play, Friend, Join, How, Record, Options, Invite and Profile. Never dismisses active lobby/game/identity/connecting or a frozen frame. Native close actions remain unchanged.
- D02/D03: assets/pw958/play-foreground.png, friend-foreground.png, join-foreground.png and drawing-pc-foreground.png retain all original art except narrow outer rim treatment. Stronger wavy side contours and original paint-toned rim relief; Join bottom between mascots and PC drawing panels' lower rim curved. No new photos, no new characters, no stretching of original full artwork. Phone drawing plate, background artwork and lobby layout untouched.
- D04: assets/pw958/manifest-958.js insets actual Copy Link and Copy Code buttons to [180,851,166,86] and [353,851,166,86] in the existing 709x1280 invite coordinates (PC existing y-184). Keeps full URL area and original button actions.
- D05: name and optional (You) share one label, auto-size to available width with reasonable text floor, allow full long names and self marker to wrap rather than ellipsize. Crown remains a separate inline icon. The engine's 24-character name cap remains unchanged. Existing already-truncated stored names cannot be reconstructed.
- D06: pw-ui-958.js normalizes image-cache keys and prewarms drawing plate and controls for both roles ahead of the transition; immediate visible-tab flush cancels any pending animation-frame update on visibility/focus/pageshow. Existing server/transport authority and waiting panel retained. This mitigates UI decode/render lag, but does not prove the reported delay was only rendering. Live latency test required.
- D07: Quick Play unchanged. Existing 14-second search cap and public waiting-room fallback are intentional; a lone search does not prove a defect. Test two independent players through Quick Play (not by sharing a code); same-room auto matchmaking must be verified.
- app-958.js exactly matches app-957.js except version stamp. No scoring/rules/rounds/Play Again/network logic modifications. No settings added. Phone device tests still required.

## Apply (only after owner approves; never main)
Extract archive to a separate directory. Set PATCH_DIR to that directory. In the local working repository:

```bash
git status --short
git switch paint-world-v2
git rev-parse HEAD
# Expected: 17207e19d5bceeb6283ba48e17c647b2adc9dcd6. Stop if different.
git diff --exit-code
git diff --cached --exit-code
PATCH_DIR=/absolute/path/to/extracted/BUILD958
(cd "$PATCH_DIR" && sha256sum -c SHA256SUMS)
cp -a "$PATCH_DIR"/. .
node --check app-958.js
node --check pw-ui-958.js
node --check assets/pw958/manifest-958.js
git status --short
python3 -m http.server 8000
```

index.html and version.json replace root files. Other root versioned files and assets/pw958/ are additions. All earlier artwork paths must remain. APPLY.md, release-958.json and SHA256SUMS document scope and results. No commit/push command is provided.
Visit http://localhost:8000/index.html and existing ?test=... frames for local mock checks. For a public preview only after owner approval, use an isolated commit on paint-world-v2, not main. Verify version label and current-version room links on the pinned commit URL; raw.githack branch cache can be stale.

## Next acceptance tests
- At 320x568, 360x800, 390x844, 768x1024, 1365x647, 1920x1080 and 3840x2160: compare original Paint World art and check fitting, scroll and controls. Record/Play/Friend/Join/How/Options/Invite: clicks inside do not close, outside clicks and real X close. Check touch on real phone. Check character feet, wavy contour and actual button borders.
- In Invite click both Copy buttons, verify visible Copied! caption is clear of mascots and paste exact full link/code; invite link version=958 and room correct. Do not reuse old links.
- Separate profiles and distinct names: short Guest956 and full newly entered 24-character username; name and (You) are inline where room allows, long name wraps without truncation.
- Rounds=3, Draw Time=30, Easy; both clients, 6 turns, 3 words per drawer, correct guessing and score, both directions of stroke sync, winning scores and Play Again retains settings. Test foreground/background waiting transition during actual host selection and first stroke. Observe several switches to determine transport lag vs rendering lag. No new settings beyond Players, Draw Time, Rounds, Game Mode, Hints. Guest read-only.
- Quick Play two independent browser profiles: first opens public waiting lobby; second uses Quick Play (not a code), verify same room and both visible. Also test simultaneous searches and real phone. Clipboard paste and game audio still need device verification.
- Original baked cloud occlusion and exact artist-approved painted finish still require owner visual acceptance.

Gate: HOLD. Local QA state/layout is not proof of actual game networking or mobile touch. No live main push.
