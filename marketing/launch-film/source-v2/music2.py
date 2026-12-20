from mlib import *
import math
beat=BEAT; bar=4*beat
# Am F C G
prog=[(45,[57,60,64]),(41,[53,57,60]),(48,[60,64,67]),(43,[55,59,62])]
def snare():
    n=int(SR*.22);o=[];prev=0
    for k in range(n):
        t=k/SR; x=random.uniform(-1,1); y=x-prev*.5; prev=x
        o.append(y*math.exp(-t*20)*.8+math.sin(2*math.pi*190*t)*math.exp(-t*25)*.6)
    return o
def sawpad(ms,dur,gain):
    n=int(SR*dur); sig=[0.0]*n
    for m in ms:
        for det in(-.12,0,.12):
            f=hz(m+det);ph=random.random()
            for k in range(n):
                ph+=f/SR;x=ph%1;e=min(1,k/(SR*.05))*min(1,(n-k)/(SR*.08))
                sig[k]+=(2*x-1)*e*.33
    return [v*gain for v in sig]
def bassnote(m,dur):
    n=int(SR*dur);o=[];ph=0;f=hz(m)
    for k in range(n):
        ph+=f/SR;x=ph%1;e=min(1,k/(SR*.004))*(1-.5*k/n)
        o.append(math.tanh((2*x-1)*2.2+math.sin(2*math.pi*ph)*.8)*e*.5)
    return o
def stab(ch,dur):
    return sawpad([c+12 for c in ch],dur,.9)
t_drop=6.0
# --- intro 0-6: tension. low drone, pulse, heartbeat, riser
add(0,sawpad([33,40],6.0,.55),.5)
for i in range(int(6.0/beat)):
    tb=i*beat; v=.25+.5*(tb/6.0)
    add(tb,kick(),v*.7)
for i in range(int(6.0/(beat/2))):
    tb=i*beat/2; add(tb,tone(57+(i%2)*12,beat/2*.5,'sq',a=.003,d=.05,s=0,r=.02),.05+.08*tb/6)
add(2.0,riser(4.0),.7)
# --- main from 6.0 to 36.2 on beat grid aligned to the drop
tend=36.2
b=0
while t_drop+b*bar<tend-.01:
    t0=t_drop+b*bar; root,ch=prog[b%4]
    intense=t0>=14.0
    for q in range(4):
        tb=t0+q*beat
        add(tb,kick(),1.0)
        if q in(1,3): add(tb,snare(),.5); add(tb,clap(),.3)
        add(tb+beat/2,hat(open_=True),.3,.25)
    for h in range(16):
        add(t0+h*beat/4,hat(),.1+(.08 if h%4==2 else 0),-.2)
    # rolling bass 16ths w/ octave jump
    for i in range(16):
        m=root-12+(12 if i%8 in(3,6) else 0)
        add(t0+i*beat/4,bassnote(m,beat/4*.9),.55)
    # pad + stabs
    add(t0,sawpad(ch,bar,.9),.22)
    if intense:
        for off in (0,.75,1.5,2.5,3.25):
            add(t0+off*beat,stab(ch,beat*.4),.2,.2 if off%1.5 else -.2)
        for i in range(8):
            add(t0+i*beat/2,tone(ch[i%3]+24,beat/2*.9,'sq',a=.003,d=.08,s=.1,r=.03),.08,(-.4 if i%2 else .4))
    b+=1
# riser builds
for (a,d) in ((11.0,3.0),(19.0,3.9),(28.0,5.0)):
    add(a,riser(d),.55)
# impacts + whooshes at scene cuts
for t in (6.0,9.6,14.1,19.4,23.3,28.4,33.0): add(t,hit(),.9)
for t in (2.8,): add(t,hit(.5),.6)
for t in (5.5,9.2,13.7,19.0,22.9,28.0,32.5,35.7): add(t,whoosh(.55,True),.5)
add(36.2,hit(2.0),1.2)
add(36.2,whoosh(1.2,False),.6)
# end: sparse shimmer
for i in range(8): add(36.3+i*beat,tone(81+(i%3)*4,beat*1.6,'sin',a=.004,d=.4,s=0,r=.2),.1,0)
peak=max(max(abs(x) for x in L),max(abs(x) for x in R));sc=.95/peak
w=wave.open('music2.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR)
fade=int(SR*1.5);buf=bytearray()
for i in range(N):
    g=sc*(1 if i<N-fade else (N-i)/fade)
    buf+=struct.pack('<hh',int(math.tanh(L[i]*g*1.25)*.95*32767),int(math.tanh(R[i]*g*1.25)*.95*32767))
w.writeframes(bytes(buf));w.close();print('ok')
