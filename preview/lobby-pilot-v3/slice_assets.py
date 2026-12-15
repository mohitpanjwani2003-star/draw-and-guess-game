#!/usr/bin/env python3
"""Slice lobby artwork components from the approved master photo.
No new art is generated: every asset is a crop of master-blank-clean.png
(1008x2240, 5 settings, dynamic plates already blank). Edge-connected
sky/cream background is made transparent so slices sit on any background
without seams. Dynamic text (names/chat/values) is NOT in any slice."""
import json, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

SRC = os.path.expanduser("~/workspace/lobby-pilot-v2/master-blank-clean.png")
OUT = os.path.join(os.path.dirname(__file__), "assets")
os.makedirs(OUT, exist_ok=True)
master = Image.open(SRC).convert("RGB")

# name -> crop box in master pixels (stage is 504x1120 = master / 2)
# Coordinates measured from the master by colour-component detection
# (pink/teal/purple plate bounding boxes), not guessed.
CROPS = {
    "header":        (30, 35, 978, 270),
    "pencil":        (85, 230, 280, 470),
    "brushchar":     (750, 230, 940, 450),
    "settings-drip": (62, 405, 946, 545),
    "label-plate":   (148, 568, 475, 662),
    "plate-pink":    (575, 548, 868, 656),
    "plate-teal":    (575, 667, 868, 778),
    "plate-purple":  (575, 970, 868, 1077),
    "players-head":  (90, 1342, 498, 1495),
    "chat-head":     (512, 1342, 920, 1495),
    "avatar-host":   (118, 1518, 238, 1638),
    "avatar-you":    (118, 1692, 238, 1812),
    "bubble-lav":    (542, 1500, 882, 1595),
    "bubble-teal":   (542, 1600, 715, 1676),
    "invite":        (546, 1814, 882, 1950),
    "start":         (52, 1938, 930, 2154),
}

def edge_transparent(img):
    """Make border-connected sky/cream pixels transparent (flood by component)."""
    a = np.asarray(img).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    sky = (b > 195) & (b > g + 22) & (r > 55)
    cream = (r > 238) & (g > 222) & (b > 195)
    mask = sky | cream
    lab, _ = ndimage.label(mask)
    border = set(np.unique(np.concatenate(
        [lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    alpha = np.where(np.isin(lab, list(border)), 0, 255).astype(np.uint8)
    # soften edge 1px
    alpha = np.asarray(Image.fromarray(alpha).filter(
        __import__("PIL.ImageFilter", fromlist=["GaussianBlur"]).GaussianBlur(0.6)))
    out = img.convert("RGBA")
    out.putalpha(Image.fromarray(alpha))
    return out

def blank_label(img):
    """Erase baked label text: stretch a clean cream column across the middle."""
    a = np.asarray(img).copy()
    col = a[:, 18:24].mean(axis=1, keepdims=True)
    a[:, 30:-30] = np.repeat(col, a.shape[1] - 60, axis=1)
    return Image.fromarray(a)

coord = {}
for name, box in CROPS.items():
    crop = master.crop(box)
    if name == "label-plate":
        crop = blank_label(crop)
    if name.startswith("avatar"):
        m = Image.new("L", crop.size, 0)
        ImageDraw.Draw(m).ellipse([2, 2, crop.size[0] - 3, crop.size[1] - 3], fill=255)
        crop = crop.convert("RGBA"); crop.putalpha(m)
    elif name.startswith(("plate-", "bubble-", "label-", "players-head", "chat-head")):
        pass  # rectangular slice; its cream bg matches the panel it sits on
    else:
        crop = edge_transparent(crop)
    crop.save(os.path.join(OUT, name + ".webp"), lossless=True)
    coord[name] = {"master_box": box,
                   "stage": [round(box[0] / 2), round(box[1] / 2),
                             round((box[2] - box[0]) / 2), round((box[3] - box[1]) / 2)]}
    print(name, crop.size)

with open(os.path.join(os.path.dirname(__file__), "coordinate-map.json"), "w") as f:
    json.dump({"stage": [504, 1120], "master": [1008, 2240], "slices": coord}, f, indent=1)
print("done")
