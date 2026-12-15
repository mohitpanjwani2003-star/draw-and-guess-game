# PIL render of the pilot layout (NOT a browser screenshot - labelled as such).
# Composes the same slices at the same stage coordinates as index.html so
# Mohit/parent can see layout; real proof = cloud browser screenshot + diff.
from PIL import Image, ImageDraw, ImageFont
import os
A='assets/'
stage=Image.open('../../assets/bg-islands-tall.webp').convert('RGB').resize((504,1120))
d=ImageDraw.Draw(stage,'RGBA')
def panel(x,y,w,h):
    d.rounded_rectangle([x,y,x+w,y+h],30,fill=(255,246,232),outline=(255,255,255),width=3)
def paste(name,x,y,w=None,h=None):
    im=Image.open(A+name).convert('RGBA')
    if w: im=im.resize((w,h or round(im.height*w/im.width)))
    stage.paste(im,(x,y),im); return im
F=lambda s: ImageFont.truetype('fonts/Fredoka.ttf',s)
panel(31,205,442,455); panel(45,675,204,265); panel(256,675,204,265)
paste('header.webp',15,18,474); paste('pencil.webp',40,112,100); paste('brushchar.webp',372,112,96)
paste('settings-drip.webp',31,200,442)
rows=[('Players','2','plate-pink.webp',278),('Draw Time','80','plate-teal.webp',350),
('Rounds','3','plate-pink.webp',422),('Game Mode','Medium','plate-purple.webp',494),
('Hints','5','plate-teal.webp',566)]
for lab,val,plate,y in rows:
    paste('label-plate.webp',62,y,204,54); paste(plate,280,y,162,54)
    d.text((88,y+27),lab,font=F(23),fill=(38,50,74),anchor='lm')
    d.text((361,y+27),val,font=F(23),fill=(255,255,255),anchor='mm')
paste('players-head.webp',45,671,204); paste('chat-head.webp',256,671,204)
for y,av,name,you in [(758,'avatar-host.webp','Bella',False),(842,'avatar-you.webp','Mohit',True)]:
    d.rounded_rectangle([59,y,235,y+68],20,fill=(253,240,220),outline=(240,220,188),width=2)
    paste(av,69,y+7,54,54); d.text((133,y+34),name,font=F(20),fill=(38,50,74),anchor='lm')
    if you:
        d.rounded_rectangle([196,y+22,232,y+46],12,fill=(139,111,232))
        d.text((214,y+34),'You',font=F(13),fill=(255,255,255),anchor='mm')
paste('bubble-lav.webp',270,758,176,50); d.text((286,783),'Bella: ready!',font=F(16),fill=(38,50,74),anchor='lm')
paste('bubble-teal.webp',270,816,120,44); d.text((286,838),'Mohit: got it!',font=F(15),fill=(38,50,74),anchor='lm')
d.rounded_rectangle([268,882,406,924],21,fill=(255,253,247),outline=(240,220,188),width=2)
d.text((284,903),'Type a message...',font=F(15),fill=(120,120,120),anchor='lm')
d.ellipse([412,882,454,924],fill=(245,111,161)); d.text((433,903),'>',font=F(18),fill=(255,255,255),anchor='mm')
paste('invite.webp',270,948,184,62); paste('start.webp',19,1018,466,84)
stage.save('pilot-render.jpg',quality=90)

master=Image.open(os.path.expanduser('~/workspace/lobby-pilot-v2/master-blank-clean.png')).convert('RGB').resize((504,1120))
import numpy as np
diff=np.abs(np.asarray(master).astype(int)-np.asarray(stage).astype(int))
pct=(diff.max(axis=2)>30).mean()*100
heat=Image.fromarray((np.clip(diff.max(axis=2)*3,0,255)).astype('uint8')).convert('RGB')
sheet=Image.new('RGB',(504*3+20,1120+40),(255,255,255)); sd=ImageDraw.Draw(sheet)
for i,(im,lab) in enumerate([(master,'MASTER (5 settings, uneven rows)'),(stage,'PILOT v3 render (PIL, not browser)'),(heat,'DIFF heatmap')]):
    sheet.paste(im,(i*514,40)); sd.text((i*514+10,12),lab,font=F(20),fill=(0,0,0))
sheet.save(os.path.expanduser('~/workspace/imagine_media/lobby-pilot-v3-side-by-side.jpg'),quality=88)
print(f'full-frame diff >30: {pct:.2f}% (layout recomposed: even rows, panels moved - not a gate pass)')
