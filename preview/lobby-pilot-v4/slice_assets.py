#!/usr/bin/env python3
"""Lobby pilot v4 slices: approved 5-settings master (1008x2240) se exact
component tukde, har tukda apni asli master jagah par. No new art.
Background layer master wala hi hai (component rects ke neeche flat fill,
jo kabhi dikhta nahi kyunki slice opaque hai; gaps me master scenery exact).
Dynamic text (value/naam/chat) kisi slice me baked nahi — master plates
pehle se blank hain, text real HTML/PIL se aata hai."""
import colorsys, json, os
from PIL import Image, ImageDraw

SRC = os.path.expanduser("~/workspace/lobby-pilot-v2/master-blank-clean.png")
OUT = os.path.join(os.path.dirname(__file__), "assets")
os.makedirs(OUT, exist_ok=True)
master = Image.open(SRC).convert("RGB")
assert master.size == (1008, 2240), master.size

# name -> (x0,y0,x1,y1) master pixels, rang-component naap + grid verify.
# Settings rows uneven hain (Draw Time-Rounds, Game Mode-Hints bade gap) —
# Language/Word Count ki khali jagah master jaisi hi rakhi hai.
CROPS = {
    "header":        (50, 50, 955, 250),
    "btn-back":      (88, 102, 192, 212),
    "btn-mic":       (722, 102, 826, 212),
    "btn-deafen":    (828, 102, 932, 212),
    "pencil":        (82, 228, 285, 475),
    "brushchar":     (752, 228, 945, 455),
    "settings-panel":(58, 398, 952, 1348),
    "label-players": (140, 560, 477, 655),
    "label-drawtime":(140, 679, 477, 775),
    "label-rounds":  (140, 873, 477, 966),
    "label-mode":    (140, 983, 477, 1076),
    "label-hints":   (140, 1192, 477, 1287),
    "value-players": (572, 547, 870, 657),
    "value-drawtime":(572, 666, 870, 778),
    "value-rounds":  (572, 861, 870, 969),
    "value-mode":    (572, 969, 870, 1077),
    "value-hints":   (572, 1179, 870, 1289),
    "players-panel": (58, 1338, 502, 1932),
    "chat-panel":    (502, 1338, 952, 1812),
    "btn-send":      (812, 1688, 898, 1782),
    "invite":        (538, 1805, 888, 1958),
    "start":         (42, 1930, 960, 2180),
}
BG_HIDE = ["header", "pencil", "brushchar", "settings-panel",
           "players-panel", "chat-panel", "invite", "start"]

bg = master.copy()
d = ImageDraw.Draw(bg)
for name in BG_HIDE:
    x0,y0,x1,y1=CROPS[name]; d.rectangle([x0,y0,x1-1,y1-1], fill=(141,208,245))
bg.save(os.path.join(OUT, "bg-master.webp"), lossless=True)

def fix_chat_panel(img):
    """V5: chat header aadha pink aadha teal tha — pink drip/icon/text ko
    Players header jaisa solid teal karo (hue ghumao, roshni wahi).
    Baked bubble blank karo taaki flow-layout bubble ke peeche purana
    bubble na dikhe; panel cream se bharo."""
    img = img.convert("RGB")
    px = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b = [c / 255 for c in px[x, y]]
            h, s, v = colorsys.rgb_to_hsv(r, g, b)
            if s > 0.18 and (h > 0.86 or h < 0.06):  # pink/red parivar
                r2, g2, b2 = colorsys.hsv_to_rgb(0.492, s, v)  # teal ~177deg
                px[x, y] = tuple(round(c * 255) for c in (r2, g2, b2))
    # bubble1 rel (39,155)-(377,235), bubble2 rel (38,255)-(209,333).
    # Flat cream se kinara dikhta tha — har row me panel ke asal left/right
    # cream rang ke beech gradient bharo, seam gayab.
    for (x0, y0, x1, y1) in [(26, 150, 390, 246), (26, 244, 222, 344)]:
        for y in range(y0, y1):
            left = px[18, y]
            right = px[428, y]
            for x in range(x0, x1):
                t = (x - x0) / max(1, x1 - x0)
                px[x, y] = tuple(round(left[i] + (right[i] - left[i]) * t)
                                 for i in range(3))
    return img

coord = {}
for name, box in CROPS.items():
    crop = master.crop(box)
    if name == "chat-panel":
        crop = fix_chat_panel(crop)
    crop.save(os.path.join(OUT, name + ".webp"), lossless=True)
    coord[name] = {"x": box[0], "y": box[1],
                   "w": box[2] - box[0], "h": box[3] - box[1]}
    print(name, box)

with open(os.path.join(os.path.dirname(__file__), "coordinate-map.json"), "w") as f:
    json.dump({"stage": [1008, 2240], "master": [1008, 2240],
               "note": "stage = master pixels, ek FIT scale, stretch zero",
               "slices": coord}, f, indent=1)
print("done")
