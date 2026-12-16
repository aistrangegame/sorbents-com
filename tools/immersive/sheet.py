import sys
from PIL import Image
pre=sys.argv[1]; ids=sys.argv[2].split(','); cols=int(sys.argv[3]); out=sys.argv[4]
ims=[Image.open(f'{pre}-{i}.png') for i in ids]; w,h=ims[0].size
rows=-(-len(ims)//cols); s=Image.new('RGB',(w*cols,h*rows))
[s.paste(im,(w*(i%cols),h*(i//cols))) for i,im in enumerate(ims)]
sc=min(1,1950/s.width, 1950/s.height); s=s.resize((int(s.width*sc),int(s.height*sc)),Image.LANCZOS); s.save(out)
