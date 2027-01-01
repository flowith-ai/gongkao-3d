# 旁白＋页面里的纸、刀、笔声＋现场合成的配乐 → .work/mix.wav。全部自己合成，没有外来素材
import json,os,numpy as np,soundfile as sf
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(R);C=json.load(open('rec/cue.json'));S=48000;T=sum(C['len'][k] for k in C['order']);N=int((T+.2)*S);rng=np.random.default_rng(5)
def put(b,x,t,g=1,pan=0):
    i=int(t*S)
    if i>=len(b):return
    x=x[:len(b)-i];b[i:i+len(x),0]+=x*g*min(1,1-pan);b[i:i+len(x),1]+=x*g*min(1,1+pan)
def bp(x,lo,hi):F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(F*(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4)),len(x))
def nz(d,lo,hi,a=.01):n=int(d*S);t=np.arange(n)/S;x=bp(rng.standard_normal(n),lo,hi);x/=abs(x).max()+1e-9;return x*np.minimum(1,t/a)*np.exp(-t/d*5)
def tn(f,d,drop=.6):n=int(d*S);t=np.arange(n)/S;ph=2*np.pi*np.cumsum(f*drop**(t/d))/S;return np.sin(ph)*np.exp(-t/d*5)
vo=np.zeros((N,2));
for k in C:
    if isinstance(C[k],dict) and 'shot' in C[k]:
        a,r=sf.read(f'.work/vt/{k}.wav');a=np.interp(np.arange(int(len(a)*S/r))*r/S,np.arange(len(a)),a);a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.13;put(vo,a,C[k]['s'])
fx=np.zeros((N,2));last={}
def snd(k,ms,t,pan=0):
    if k=='pen':put(fx,nz(max(.06,min(.5,(ms or 150)/1000)),2200,5200,.015),t,.05,pan)
    if k=='pop':put(fx,nz(.12,600,2600,.004),t,.1,pan);put(fx,tn(210,.14),t+.04,.13,pan)
    if k=='fold':
        for i in range(4):put(fx,nz(.13,700,2600+i*300,.02),t+i*.17,.1,pan)
    if k=='cut':put(fx,nz(.38,2800,9500,.06),t,.15,pan);put(fx,tn(120,.25,.5),t+.05,.16,pan)
    if k=='put':put(fx,tn(165,.16),t,.26,pan);put(fx,nz(.05,500,2000,.002),t,.14,pan)
    if k=='ok':put(fx,tn(620,.25,.98),t,.1,pan);put(fx,tn(930,.35,.98),t+.1,.1,pan)
    if k=='no':put(fx,tn(190,.25,.8),t,.16,pan)
for s in C['order']:
    for k,ms,t in json.load(open(f'rec/out/{s}.json')):snd(k,ms,C['t0'][s]+t,rng.uniform(-.25,.25))
t0=C['t0']['s1'];snd('cut',0,t0+.1);h=C['h1']['p'][1]
for i in range(10):snd('pop',0,h+.02+i*.085,(-1)**i*.35)
z=C['t0']['s1x'];snd('fold',0,z+.02)
for s in C['order'][1:]:put(fx,nz(.22,400,1800,.09),C['t0'][s]-.1,.05)
# 配乐：112 拍，拨弦＋轻鼓，讲题时退后，开头结尾抬起来
B=60/112;mu=np.zeros((N,2));CHD=[[57,64,69,72,76],[53,60,65,69,72],[48,55,64,67,72],[55,62,67,71,74]];hz=lambda m:440*2**((m-69)/12)
def pl(f,d=.9):n=int(d*S);t=np.arange(n)/S;return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(3.2+k*2.4))/k**1.5 for k in(1,2,3,4))*np.minimum(1,t/.004)
def kick():n=int(.3*S);t=np.arange(n)/S;return np.sin(2*np.pi*(46*t+18*(1-np.exp(-t*30))/3))*np.exp(-t*11)
K,H=kick(),nz(.05,7000,14000,.001);PT=[0,2,4,1,3,2,4,3];b=0;end=T-1.6
while b*B<end:
    c=CHD[int(b//4)%4];tt=b*B
    for j in(0,.5):
        i=int((b*2+j*2)%8);put(mu,pl(hz(c[PT[i]]+12)),tt+j*B,.055 if i%4 else .08,.3 if i%2 else -.3)
    if b%4==0:put(mu,pl(hz(c[0]-12),1.8),tt,.16)
    if b>=4:
        put(mu,K,tt,.26 if b%2==0 else .14);put(mu,H,tt+B/2,.045,.2)
        if b%2==1:put(mu,nz(.12,1200,5000,.002),tt,.07,-.1)
    b+=1
for i,f in enumerate(CHD[0]):put(mu,pl(hz(f+(12 if i else -12)),2.2),b*B+i*.03,.09)
env=np.abs(vo).max(1);w=int(.12*S);env=np.convolve(env,np.ones(w)/w,'same');duck=1-.62*np.clip(env/.05,0,1);duck=np.convolve(duck,np.ones(w*2)/(w*2),'same')
x=vo+fx*.9+mu*duck[:,None]*.8;x=np.tanh(x*1.25)/1.25;f=int(.5*S);e=int(T*S);x=x[:e];x[-f:]*=np.linspace(1,0,f)[:,None];sf.write('.work/mix.wav',x/abs(x).max()*.9,S);rms=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9);print('全长',round(T,2),'旁白',round(rms(vo[env>.01]),1),'配乐',round(rms((mu*duck[:,None]*.8)[env>.01]),1),'音效',round(rms(fx),1))
