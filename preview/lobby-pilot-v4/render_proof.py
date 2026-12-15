# PIL render of pilot v4 layout (NOT a browser screenshot - labelled as such).
# Same slices, same stage coordinates as index.html. Master geometry naap ke:
# ek bada cream slab 32,214,436x764; rows master uneven tops 274/333/430/485/590;
# Players inner 49,687,195x269; Chat inner 259,689,195x209; Invite 273,907;
# START 26,969,439x108. Background cover-crop (squish nahi), side doodles kate.
from PIL import Image, ImageDraw, ImageFont
import os
A='assets/'
bg=Image.open('../../assets/bg-islands-tall.webp').convert('RGB')
bg=bg.resize((1124,2000)).crop((492,220,492+504,220+1120))  # measured best edge crop
stage=bg.copy()
d=ImageDraw.Draw(stage,'RGBA')
def panel(x,y,w,h,r=30):
    d.rounded_rectangle([x,y,x+w,y+h],r,fill=(255,246,232),outline=(255,255,255),width=3)
def paste(name,x,y,w=None,h=None):
    im=Image.open(A+name).convert('RGBA')
    if w: im=im.resize((w,h or round(im.height*w/im.width)))
    stage.paste(im,(x,y),im); return im
def F(s,bold=False):
    f=ImageFont.truetype('fonts/Fredoka.ttf',s)
    f.set_variation_by_axes([700 if bold else 600]); return f
panel(32,214,436,764)
panel(49,687,195,269,24); panel(259,689,195,209,24)
paste('header.webp',15,18,474); paste('pencil.webp',42,115,98); paste('brushchar.webp',375,115,95)
paste('settings-drip.webp',31,202,442)
rows=[('Players','2','plate-pink.webp',274),('Draw Time','80','plate-teal.webp',333),
('Rounds','3','plate-pink.webp',430),('Game Mode','Medium','plate-purple.webp',485),
('Hints','5','plate-teal.webp',590)]
for lab,val,plate,y in rows:
    paste('label-plate.webp',74,y+10,164,47); paste(plate,288,y,146,54)
    d.text((96,y+33),lab,font=F(21,True),fill=(38,50,74),anchor='lm')
    d.text((361,y+27),val,font=F(23,True),fill=(255,255,255),anchor='mm')
paste('players-head.webp',45,671,204); paste('chat-head.webp',256,671,204)
for y,av,name,you in [(751,'avatar-host.webp','Bella',False),(838,'avatar-you.webp','Mohit',True)]:
    d.rounded_rectangle([57,y,235,y+76],20,fill=(253,240,220),outline=(240,220,188),width=2)
    paste(av,67,y+11,54,54); d.text((131,y+38),name,font=F(20,True),fill=(38,50,74),anchor='lm')
    if you:
        d.rounded_rectangle([196,y+26,232,y+50],12,fill=(139,111,232))
        d.text((214,y+38),'You',font=F(13,True),fill=(255,255,255),anchor='mm')
paste('bubble-lav.webp',270,750,176,48); d.text((286,774),'Bella: ready!',font=F(16),fill=(38,50,74),anchor='lm')
paste('bubble-teal.webp',270,802,120,42); d.text((286,823),'Mohit: got it!',font=F(15),fill=(38,50,74),anchor='lm')
d.rounded_rectangle([270,848,404,886],19,fill=(253,240,220),outline=(240,220,188),width=2)
d.text((286,867),'Type a message...',font=F(15),fill=(120,120,120),anchor='lm')
d.ellipse([412,851,444,883],fill=(245,111,161)); d.text((428,867),'>',font=F(14,True),fill=(255,255,255),anchor='mm')
paste('invite.webp',273,907,168,68); paste('start.webp',26,969,439,108)
stage.save('pilot-render.jpg',quality=90)

master=Image.open(os.path.expanduser('~/workspace/lobby-pilot-v2/master-blank-clean.png')).convert('RGB').resize((504,1120))
import numpy as np
diff=np.abs(np.asarray(master).astype(int)-np.asarray(stage).astype(int))
pct=(diff.max(axis=2)>30).mean()*100
heat=Image.fromarray((np.clip(diff.max(axis=2)*3,0,255)).astype('uint8')).convert('RGB')
sheet=Image.new('RGB',(504*3+20,1120+40),(255,255,255)); sd=ImageDraw.Draw(sheet)
for i,(im,lab) in enumerate([(master,'MASTER (5 settings, uneven rows)'),(stage,'PILOT v4 render (PIL, not browser)'),(heat,'DIFF heatmap')]):
    sheet.paste(im,(i*514,40)); sd.text((i*514+10,12),lab,font=F(20),fill=(0,0,0))
sheet.save(os.path.expanduser('~/workspace/imagine_media/lobby-pilot-v4-side-by-side.jpg'),quality=88)
print(f'full-frame diff >30: {pct:.2f}% (v3 was 47% - not a gate pass, browser proof pending)')
