# Original fun track + sfx for the cizle launch film. 120 BPM, 38 s. Pure python, no licences involved.
import math, random, struct, wave
SR=44100; BPM=130; BEAT=60/BPM; DUR=40.0
N=int(SR*DUR); L=[0.0]*N; R=[0.0]*N
random.seed(7)
def add(t0,sig,gain=1.0,pan=0.0):
    i0=int(t0*SR)
    gl=gain*(1-max(0,pan)); gr=gain*(1+min(0,pan))
    for k,v in enumerate(sig):
        j=i0+k
        if j>=N: break
        L[j]+=v*gl; R[j]+=v*gr
def env(n,a,d,s,r,sus_frac=0.6):
    out=[]
    for k in range(n):
        t=k/SR
        if t<a: e=t/a
        elif t<a+d: e=1-(1-s)*(t-a)/d
        else: e=s
        rem=(n-k)/SR
        if rem<r: e*=rem/r
        out.append(e)
    return out
def hz(m): return 440*2**((m-69)/12)
def tone(m,dur,wave_='saw',a=.005,d=.1,s=.5,r=.08,vib=0):
    f=hz(m); n=int(SR*dur); e=env(n,a,d,s,r); o=[]
    ph=0.0
    for k in range(n):
        ph+=f*(1+vib*math.sin(k/SR*40))/SR; x=ph%1
        if wave_=='saw': v=2*x-1
        elif wave_=='sq': v=1 if x<.5 else -1
        elif wave_=='tri': v=4*abs(x-.5)-1
        else: v=math.sin(2*math.pi*x)
        o.append(v*e[k])
    return o
def kick(dur=.28):
    n=int(SR*dur); o=[]; ph=0
    for k in range(n):
        t=k/SR; f=45+110*math.exp(-t*28); ph+=f/SR
        o.append(math.sin(2*math.pi*ph)*math.exp(-t*9)*1.0)
    return o
def hat(dur=.05,open_=False):
    d=.18 if open_ else dur; n=int(SR*d); o=[]; prev=0
    for k in range(n):
        x=random.uniform(-1,1); y=x-prev; prev=x
        o.append(y*math.exp(-k/SR*(18 if open_ else 70))*.6)
    return o
def clap():
    n=int(SR*.2); o=[]
    for k in range(n):
        t=k/SR; burst=(1 if (t<.012 or .02<t<.032 or .04<t<.06) else 0)
        o.append(random.uniform(-1,1)*(math.exp(-t*22)*.7+burst*.5))
    return o
def whoosh(dur=.9,up=True):
    n=int(SR*dur); o=[]; lp=0
    for k in range(n):
        p=k/n; q=p if up else 1-p
        c=.02+.5*q*q; lp+=c*(random.uniform(-1,1)-lp)
        o.append(lp*math.sin(math.pi*p)**1.5*2.2)
    return o
def hit(dur=.7):
    n=int(SR*dur); o=[]; ph=0
    for k in range(n):
        t=k/SR; f=70*math.exp(-t*3)+40; ph+=f/SR
        o.append(math.sin(2*math.pi*ph)*math.exp(-t*4)*1.2+random.uniform(-1,1)*math.exp(-t*30)*.6)
    return o
def tick(m=100,dur=.07):
    return tone(m,dur,'sin',a=.001,d=.05,s=0,r=.02)
def riser(dur=2.0):
    n=int(SR*dur); o=[]; ph=0; lp=0
    for k in range(n):
        p=k/n; ph+=(200+1800*p*p)/SR; lp+=(.05+.4*p)*(random.uniform(-1,1)-lp)
        o.append((math.sin(2*math.pi*ph)*.35+lp*.8)*p**1.4)
    return o
