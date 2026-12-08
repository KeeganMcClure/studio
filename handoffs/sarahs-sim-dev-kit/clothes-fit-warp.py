import numpy as np
from PIL import Image
P='/home/user/studio/games/sarahs-sim/assets/pixellab/people/'
NECK={'w':{'front':62,'side':64,'back':63},'m':{'front':43,'side':45,'back':44}}
def ld(n): return np.array(Image.open(P+n).convert('RGBA'))
def mask(a): return a[...,3]>0
def runs(row):
    xs=np.where(row)[0]
    if len(xs)==0: return []
    r=[];s=xs[0];p=xs[0]
    for x in xs[1:]:
        if x!=p+1: r.append((s,p)); s=x
        p=x
    r.append((s,p)); return r
def landmarks(m,neck,who=None,v='front'):
    ys=np.where(m.any(1))[0]; bot=ys.max()
    u=mask(ld('underlayer-bottom.%s.style.%s.png'%(who,v)))
    uy=np.where(u.any(1))[0]
    cx=int(np.median(np.where(u[uy.max()-3])[0])) if v!='front' else int(np.median(np.where(m[neck+5])[0]))
    col=np.where(u[:,cx-1:cx+2].any(1))[0]
    return dict(neck=neck,waist=int(uy.min()),crotch=int(col.max() if (v=='front' and len(col)) else uy.max()),feet=int(bot),cx=cx)
def vmap(ls,lt):
    # target row -> source row, piecewise linear between neck, crotch, feet
    kt=[0,lt['neck'],lt['waist'],lt['crotch'],lt['feet'],168]; ks=[0,ls['neck'],ls['waist'],ls['crotch'],ls['feet'],168]
    # above neck: shift so neck matches
    def f(y):
        if y<lt['neck']: return y-lt['neck']+ls['neck']
        return np.interp(y,kt[1:],ks[1:])
    return f
def knots(m,y):
    r=runs(m[y]); return [e for s,t in r for e in (s-0.5,t+0.5)]
def warp(cloth,src_body_m,ls,tgt_body_m,lt,smooth=2):
    H,W=cloth.shape[:2]; out=np.zeros_like(cloth)
    f=vmap(ls,lt)
    SY=np.array([int(round(f(y))) for y in range(H)])
    X=np.full((H,W),np.nan); good=np.zeros(H,bool)
    xs=np.arange(W)
    def dense(ks,kt):
        sx=np.interp(xs,kt,ks)
        sx=np.where(xs<kt[0],ks[0]-(kt[0]-xs),sx); sx=np.where(xs>kt[-1],ks[-1]+(xs-kt[-1]),sx)
        return sx
    for y in range(H):
        sy=SY[y]
        if not(0<=sy<H): continue
        a=knots(src_body_m,sy); b=knots(tgt_body_m,y)
        if a and len(a)==len(b): X[y]=dense(a,b); good[y]=True
        elif a and b: X[y]=dense([a[0],a[-1]],[b[0],b[-1]])
    # rows with nothing: copy nearest
    gy=np.where(~np.isnan(X[:,0]))[0]
    for y in range(H):
        if np.isnan(X[y,0]) and len(gy): X[y]=X[gy[np.abs(gy-y).argmin()]]
    if smooth:
        Xs=X.copy()
        for y in range(H):
            lo,hi=max(0,y-smooth),min(H,y+smooth+1)
            Xs[y]=np.median(X[lo:hi],axis=0)
        X=Xs
    for y in range(H):
        sy=SY[y]
        if not(0<=sy<H) or not cloth[sy,:,3].any(): continue
        sx=np.round(X[y]).astype(int); ok=(sx>=0)&(sx<W)
        out[y,ok]=cloth[sy,sx[ok]]
    return out
def comps(m):
    H,W=m.shape; lab=np.zeros((H,W),int); n=0
    for y,x in zip(*np.where(m)):
        if lab[y,x]: continue
        n+=1; st=[(y,x)]; lab[y,x]=n
        while st:
            a,b=st.pop()
            for dy in (-1,0,1):
                for dx in (-1,0,1):
                    p,q=a+dy,b+dx
                    if 0<=p<H and 0<=q<W and m[p,q] and not lab[p,q]: lab[p,q]=n; st.append((p,q))
    return lab,n
def tidy(c,tm,maxgap=3,minsz=15):
    c=c.copy(); a=c[...,3]>0
    for _ in range(2):
        for axis in (1,0):
            A=a if axis==1 else a.T; C=c if axis==1 else c.transpose(1,0,2); T=tm if axis==1 else tm.T
            for i in range(A.shape[0]):
                xs=np.where(A[i])[0]
                for p,q in zip(xs[:-1],xs[1:]):
                    if 1<q-p<=maxgap+1 and T[i,p+1:q].all():
                        for x in range(p+1,q): C[i,x]=C[i,p] if x-p<=q-x else C[i,q]
                        A[i,p+1:q]=True
        a=c[...,3]>0
    lab,n=comps(a)
    for k in range(1,n+1):
        if (lab==k).sum()<minsz: c[lab==k]=0
    return c
def tidy2(c,tm,maxgap=12,minsz=15):
    """fill body-covered gaps inside a piece with the nearest non-outline colour (rows, then columns)"""
    c=c.copy()
    Lm=lambda p: 0.299*p[0]+0.587*p[1]+0.114*p[2]
    for axis in (1,0):
        a=c[...,3]>0
        A=a if axis==1 else a.T; C=c if axis==1 else c.transpose(1,0,2); T=tm if axis==1 else tm.T
        for i in range(A.shape[0]):
            xs=np.where(A[i])[0]
            for p,q in zip(xs[:-1],xs[1:]):
                if 1<q-p<=maxgap+1 and T[i,p+1:q].all():
                    # source colours: step inward past dark outline pixels
                    pl=p
                    while pl>0 and A[i,pl-1] and Lm(C[i,pl])<60: pl-=1
                    qr=q
                    while qr<A.shape[1]-1 and A[i,qr+1] and Lm(C[i,qr])<60: qr+=1
                    for x in range(p+1,q): C[i,x]=C[i,pl] if x-p<=q-x else C[i,qr]
    lab,n=comps(c[...,3]>0)
    for k in range(1,n+1):
        if (lab==k).sum()<minsz: c[lab==k]=0
    return c
def shoes(cloth,sm,tm):
    """shoes keep their drawn shape: one stretch from the source feet box to the target feet box"""
    def box(m):
        ys=np.where(m.any(1))[0]; b=ys.max(); r=m[b-7:b+1]; xs=np.where(r.any(0))[0]; return xs.min(),xs.max(),b-7,b
    s=box(sm); t=box(tm); H,Wd=sm.shape; out=np.zeros_like(cloth)
    sx=(s[1]-s[0]+1)/(t[1]-t[0]+1)
    sc=(s[0]+s[1])/2; tc=(t[0]+t[1])/2
    k=min(1.0,(t[1]-t[0]+1)/(s[1]-s[0]+1))  # shrink height a bit with width for small feet
    for y in range(H):
        syy=int(round(s[3]-(t[3]-y)/max(k,0.7)))
        if not(0<=syy<H): continue
        for x in range(Wd):
            sxx=int(round(sc+(x-tc)*sx))
            if 0<=sxx<Wd: out[y,x]=cloth[syy,sxx]
    return out
def tidy3(c,tm,maxgap=12,minsz=15,three=False):
    """fill holes that are closed in on all four sides by the piece (so necklines, armholes and
    open fronts stay open), using the most common nearby fabric colour"""
    c=c.copy(); H,Wd=tm.shape
    for _ in range(2):
        a=c[...,3]>0; fill=[]
        for y,x in zip(*np.where(tm & ~a)):
            def hit(dy,dx):
                for k in range(1,maxgap+1):
                    yy,xx=y+dy*k,x+dx*k
                    if not(0<=yy<H and 0<=xx<Wd): return False
                    if a[yy,xx]: return True
                return False
            ok=(hit(1,0) and hit(-1,0) and (hit(0,1) or hit(0,-1))) if three else (hit(0,1) and hit(0,-1) and hit(1,0) and hit(-1,0))
            if ok: fill.append((y,x))
        if not fill: break
        for y,x in fill:
            for r in (2,3,4,6):
                win=c[max(0,y-r):y+r+1,max(0,x-r):x+r+1].reshape(-1,4)
                win=win[(win[:,3]>0)&(win[:,:3].astype(float)@[0.299,0.587,0.114]>=60)]
                if len(win): break
            if len(win):
                cols,cnt=np.unique(win,axis=0,return_counts=True); c[y,x]=cols[cnt.argmax()]
    lab,n=comps(c[...,3]>0)
    for k in range(1,n+1):
        if (lab==k).sum()<minsz: c[lab==k]=0
    return c
def grow(c,tm,maxd=5):
    """where the body pokes out past the edge of a fitted piece, move the piece's edge out to the body's edge"""
    c=c.copy(); a=c[...,3]>0
    for y in range(tm.shape[0]):
        if not a[y].any(): continue
        for s,t in runs(tm[y]):
            xs=np.where(a[y,s:t+1])[0]
            if len(xs)==0: continue
            l=s+xs.min(); r=s+xs.max()
            if 0<l-s<=maxd and l+1<=r:
                edge=c[y,l].copy(); inner=c[y,l+1].copy()
                c[y,s]=edge; c[y,s+1:l+1]=inner
            if 0<t-r<=maxd and r-1>=l:
                edge=c[y,r].copy(); inner=c[y,r-1].copy()
                c[y,t]=edge; c[y,r:t]=inner
    return c
