import sys,json,os; sys.path.insert(0,'/tmp/cr/fit')
from warp import *
info=json.load(open('/tmp/cr/out/info.json'))
OUT=[['white-sneakers','straight-jeans','black-tee'],
     ['tan-suede-boots','khaki-chinos','plain-tee','navy-plaid-cardigan'],
     ['canvas-high-tops','green-leggings','floral-puffer'],
     ['strappy-heels','eyelet-sundress'],
     ['christmas-pajama-pants','christmas-pajama-top']]
BOTTOMS={'straight-jeans','khaki-chinos','green-leggings','christmas-pajama-pants'}
COATS={'navy-plaid-cardigan','floral-puffer'}
SHOES={'white-sneakers','tan-suede-boots','canvas-high-tops','strappy-heels'}
B=['slim-w','sturdy-w','broad-w','teen-w','kid-g','slim-m','sturdy-m','curvy-m','teen-m','kid-b']
V=['front','side']
src={}
for g,who,bf in (('w','sarah','sarah-body'),('m','keegan','keegan-body')):
    for v in V:
        m=mask(ld('%s.style.%s.png'%(bf,v))); src[g,v]=(m,landmarks(m,NECK[g][v],who,v))
def head(b):
    if b.startswith(('teen','kid')): return 'head-'+b
    return 'sarah-head' if b.endswith('-w') else 'keegan-head'
res={}
for b in B:
    g=info[b]['g']; who='sarah' if g=='w' else 'keegan'
    for v in V:
        tb=ld('body-%s.style.%s.png'%(b,v)); tm=mask(tb); lt=landmarks(tm,info[b]['split'][v],b,v)
        sm,ls=src[g,v]
        hd=ld('%s.style.%s.png'%(head(b),v))
        for i,o in enumerate(OUT):
            im=Image.fromarray(tb); im.alpha_composite(Image.fromarray(hd))
            for c in o:
                f='%s.%s.style.%s.png'%(c,who,v)
                if not os.path.exists(P+f): continue
                coat=c in COATS; sh=c in SHOES
                if sh: w=tidy(shoes(ld(f),sm,tm),tm)
                elif coat: w=tidy(warp(ld(f),sm,ls,tm,lt),tm)
                elif c in BOTTOMS:
                    lm=tm.copy(); lm[:lt['crotch']+4]=False
                    w=tidy3(grow(tidy(warp(ld(f),sm,ls,tm,lt),tm),lm,7),tm,three=True)
                else: w=tidy3(tidy(warp(ld(f),sm,ls,tm,lt),tm),tm)
                im.alpha_composite(Image.fromarray(w))
            res[b,v,i]=im
    print(b,lt,flush=True)
import pickle; pickle.dump({k:np.array(v) for k,v in res.items()},open('/tmp/cr/fit/res.pkl','wb'))
