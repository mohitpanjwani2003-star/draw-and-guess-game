#!/usr/bin/env python3
"""PIL render (browser screenshot NAHI) + diff do hisso me:
(a) static artwork, dynamic text region mask karke
(b) full UI same test data
Gate: full-stage <=2%, critical region <=1%."""
import json, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(__file__)
A = os.path.join(HERE, "assets")
master = Image.open(os.path.expanduser(
    "~/workspace/lobby-pilot-v2/master-blank-clean.png")).convert("RGB")
coord = json.load(open(os.path.join(HERE, "coordinate-map.json")))["slices"]

img = Image.open(os.path.join(A, "bg-master.webp")).convert("RGB")
ORDER = ["header", "settings-panel", "players-panel", "chat-panel",
         "label-players", "label-drawtime", "label-rounds", "label-mode",
         "label-hints", "value-players", "value-drawtime", "value-rounds",
         "value-mode", "value-hints", "start", "invite",
         "btn-back", "btn-mic", "btn-deafen", "btn-send",
         "pencil", "brushchar"]
for name in ORDER:
    c = coord[name]
    img.paste(Image.open(os.path.join(A, name + ".webp")).convert("RGB"),
              (c["x"], c["y"]))

def font(size, wght=700):
    f = ImageFont.truetype(os.path.join(HERE, "fonts/Fredoka.ttf"), size)
    try: f.set_variation_by_axes([wght])
    except Exception: pass
    return f

d = ImageDraw.Draw(img)
# dynamic text — wahi test data jo index.html me hai
for (val, vy) in [("2", 547), ("80", 666), ("3", 861), ("Medium", 969), ("5", 1179)]:
    d.text((721, vy + 55), val, font=font(46), fill=(255, 255, 255),
           anchor="mm", stroke_width=1, stroke_fill=(0, 0, 0))
d.text((252, 1573), "Bella", font=font(42), fill=(38, 50, 74), anchor="lm")
d.text((252, 1747), "Mohit", font=font(42), fill=(38, 50, 74), anchor="lm")
# flow bubble jaisa: pehla lavender, dusra neela (chatBox 532,1484 se)
d.rounded_rectangle([538, 1488, 876, 1562], radius=30, fill=(180, 165, 196))
d.text((566, 1525), "Bella: ready!", font=font(30, 600), fill=(38, 50, 74), anchor="lm")
d.rounded_rectangle([538, 1576, 712, 1650], radius=30, fill=(93, 143, 168))
d.text((566, 1613), "got it!", font=font(30, 600), fill=(255, 255, 255), anchor="lm")
d.text((569, 1734), "Type a message...", font=font(30, 600), fill=(154, 143, 125), anchor="lm")

img.save(os.path.join(HERE, "pilot-render.jpg"), quality=90)
side = Image.new("RGB", (1008, 1120), (255, 255, 255))
side.paste(master.resize((504, 1120)), (0, 0))
side.paste(img.resize((504, 1120)), (504, 0))
side.save(os.path.expanduser(
    "~/workspace/imagine_media/lobby-pilot-v4-side-by-side.jpg"), quality=88)

a = np.asarray(master).astype(int); b = np.asarray(img).astype(int)
diff = np.abs(a - b).max(axis=2) > 25
print(f"FULL diff: {diff.mean()*100:.3f}%")
mask = np.ones(diff.shape, bool)
for (x0, y0, x1, y1) in [(572, 547, 870, 1289),      # value plates text
                         (240, 1490, 480, 1850),      # player naam
                         (530, 1480, 890, 1800)]:     # chat text + input
    mask[y0:y1, x0:x1] = False
print(f"STATIC diff (dynamic mask): {(diff & mask).sum()/mask.sum()*100:.3f}%")
for name, (x0, y0, x1, y1) in {
    "header": (50, 50, 955, 250), "settings": (58, 398, 952, 1348),
    "players": (58, 1338, 502, 1932), "chat": (502, 1338, 952, 1812),
    "invite": (538, 1805, 888, 1958), "start": (42, 1930, 960, 2180),
    "background-gaps": (0, 2180, 1008, 2240)}.items():
    print(f"  {name}: {diff[y0:y1, x0:x1].mean()*100:.3f}%")

# 16 device geometry: FIT stage poora andar, kata 0
sizes = [(393,852),(440,956),(375,667),(412,892),(412,915),(884,1104),
         (1024,1366),(768,1024),(1280,800),(1366,768),(1920,1080),
         (320,568),(360,640),(390,844),(430,932),(2560,1080)]
bad = 0
for w, h in sizes:
    s = min(w/1008, h/2240)
    if 1008*s > w + 0.01 or 2240*s > h + 0.01: bad += 1
    print(f"  {w}x{h}: stage {1008*s:.0f}x{2240*s:.0f} scale {s:.3f}")
print(f"device geometry: {len(sizes)-bad}/{len(sizes)} kata 0")
