from PIL import Image,ImageDraw
P='games/sarahs-sim/assets/pixellab/cats/'   # run from the repo root
def load(n):
    i=Image.open(P+n).convert('RGBA');return i.crop(i.getbbox())
L=load('louie-sit.zoom.front.png');R=load('ralph-sit.zoom.front.png');print(L.size,R.size)
N=60
im=Image.new('RGBA',(N,N));d=ImageDraw.Draw(im)
bands=['#ffeec2','#ffe6ab','#ffdc92','#ffd07a','#fbc066','#f7b25a']
for y in range(N): d.line([(0,y),(N,y)],fill=bands[min(5,y//10)])
# heart
H=["0110110","1111111","1111111","0111110","0011100","0001000"]
def heart(x,y,c,hi):
    for j,r in enumerate(H):
        for i,v in enumerate(r):
            if v=='1': d.rectangle([x+i*2,y+j*2,x+i*2+1,y+j*2+1],fill=c)
    d.rectangle([x+2,y+2,x+3,y+3],fill=hi)
# curtains
def curtain(flip):
    for y in range(N):
        w=13-min(6,y//7) if y<44 else 7
        for x in range(w):
            c='#e46f8b' if (x//2)%2==0 else '#c9566f'
            if x==w-1:c='#a84560'
            im.putpixel((N-1-x if flip else x,y),tuple(int(c[k:k+2],16) for k in(1,3,5))+(255,))
curtain(False);curtain(True)
d.rectangle([0,0,N,4],fill='#fff6ea');d.rectangle([0,5,N,5],fill='#d9b9a0')
heart(15,8,'#e46f8b','#ffc4d2')
base=53
im.alpha_composite(R,(N-R.width-4+3,base+7-R.height));im.alpha_composite(L,(5,base+7-L.height))
d.rectangle([0,base,N,N],fill='#fff6ea');d.rectangle([0,base,N,base],fill='#ffffff');d.rectangle([0,base+4,N,N],fill='#e3c9b4')
im=im.convert('RGB');im.resize((180,180),0).save('apple-touch-icon.png')
