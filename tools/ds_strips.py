#!/usr/bin/env python3
"""Cuts a full-page still into side-by-side columns so it can be read at a glance. Usage: ds_strips.py <png> <out-prefix> [css-width] [col-h] [cols]"""
import sys
from PIL import Image
src,out=sys.argv[1],sys.argv[2]; cw=int(sys.argv[3]) if len(sys.argv)>3 else 390; ch=int(sys.argv[4]) if len(sys.argv)>4 else 1700; cols=int(sys.argv[5]) if len(sys.argv)>5 else 4
im=Image.open(src).convert('RGB'); W,H=im.size; s=cw/W; im=im.resize((cw,int(H*s))); H=im.size[1]
n=0;y=0
while y<H:
    sheet=Image.new('RGB',(cols*(cw+8),ch),'#888')
    for c in range(cols):
        if y>=H: break
        sheet.paste(im.crop((0,y,cw,min(H,y+ch))),(c*(cw+8),0)); y+=ch
    sheet.save(f'{out}{n}.png'); n+=1
print(n)
