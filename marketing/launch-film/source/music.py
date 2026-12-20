# Original fun track + sfx for the cizle launch film. 120 BPM, 38 s. Pure python, no licences involved.
import math, random, struct, wave
SR=44100; BPM=120; BEAT=60/BPM; DUR=38.0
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
bars=[(48,[60,64,67]),(45,[57,60,64]),(41,[53,57,60]),(43,[55,59,62])]  # C Am F G
def play_bar(b,t0,full=True,lead=False):
    root,ch=bars[b%4]
    # drums
    for beat in range(4):
        tb=t0+beat*BEAT
        if full:
            add(tb,kick(),.9)
            if beat in(1,3): add(tb,clap(),.45)
        for h in range(2):
            add(tb+h*BEAT/2,hat(open_=(h==1)),.25 if h==0 else .22,.2)
        add(tb+BEAT*.75,hat(),.12,-.2)
    # bass: bouncy 8ths
    pat=[0,None,0,12,None,0,7,None]
    for i,p in enumerate(pat):
        if p is None: continue
        add(t0+i*BEAT/2,tone(root+p,BEAT/2*.85,'sq',a=.004,d=.12,s=.35,r=.05),.22)
    # pluck arpeggio, 16ths
    arp=[0,1,2,1]
    for i in range(16):
        m=ch[arp[i%4]]+(12 if i%8>=4 else 0)+12
        add(t0+i*BEAT/4,tone(m,BEAT/4*1.5,'tri',a=.003,d=.09,s=.0,r=.04),.17,(-.35 if i%2 else .35))
    if lead:
        mel=[(0,76),(1.5,79),(2,81),(3,79)] if b%4 in(0,2) else [(0,79),(1,76),(2.5,74),(3,72)]
        for off,m in mel:
            add(t0+off*BEAT,tone(m,BEAT*.9,'sq',a=.004,d=.15,s=.3,r=.1,vib=.004),.14,0)
def sparse_bar(b,t0):
    root,ch=bars[b%4]
    for beat in range(4):
        add(t0+beat*BEAT,tick(96+(beat%2)*4),.35)
    for i,p in enumerate([0,None,None,0,None,7,None,None]):
        if p is None: continue
        add(t0+i*BEAT/2,tone(root+p,BEAT/2*.8,'sq',a=.004,d=.1,s=.2,r=.05),.12)
# 0-6 s sparse (3 bars), 6-28 full (11 bars), 28-38 big finale (5 bars)
for b in range(3): sparse_bar(b,b*4*BEAT)
for b in range(3,14): play_bar(b,b*4*BEAT,True,lead=(b>=7))
for b in range(14,19): play_bar(b,b*4*BEAT,True,True)
# riser into finale, hit on each scene start
add(24.0,riser(4.0),.7)
for t in (6.0,14.0,22.0,28.0): add(t,hit(),.8)
for t in (3.0,): add(t,whoosh(.6,True),.6)
for t in (5.4,13.4,21.4,27.6): add(t,whoosh(.8,True),.55)
add(35.0,hit(1.2),.9)
# counter ticks (library 7.4-12, gsap numbers, audio)
for i in range(40): add(7.6+i*.11,tick(88+(i%12)),.15)
for i in range(40): add(15.2+i*.1,tick(84+(i%10)),.15)
for i in range(30): add(23.0+i*.08,tick(92+(i%8)),.13)
# soft limiter + write
peak=max(max(abs(x) for x in L),max(abs(x) for x in R))
sc=.92/peak
w=wave.open('music.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
fade=int(SR*2.0)
buf=bytearray()
for i in range(N):
    g=sc*(1 if i<N-fade else (N-i)/fade)
    l=math.tanh(L[i]*g*1.1)*.95; r=math.tanh(R[i]*g*1.1)*.95
    buf+=struct.pack('<hh',int(l*32767),int(r*32767))
w.writeframes(bytes(buf)); w.close(); print('ok',DUR)
