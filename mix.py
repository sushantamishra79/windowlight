import sys,json,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;B=f'build/{sys.argv[1]}';T=json.load(open(B+'/timing.json'));rs=np.random.RandomState(1)
def lp(x,f,o=2):return sosfilt(butter(o,f,fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
t_=lambda d:np.arange(int(d*SR))/SR
def sw(f0,f1,d,dec=6):
  t=t_(d);f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-dec*t/d)
def nz(d):return rs.randn(int(d*SR))
def env(x,a,d):
  t=np.arange(len(x))/SR;return x*np.minimum(1,t/a)*np.exp(-t/d)
def bell(f,d=1.1):
  t=t_(d);return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*f*2.76*t)*np.exp(-6*t)+.2*np.sin(2*np.pi*f*2*t))*np.exp(-4.2*t)
def add(b,x,s,g=1):
  i=int(s*SR);n=min(len(x),len(b)-i)
  if n>0 and i>=0:b[i:i+n]+=x[:n]*g
def whoosh(rev=0):
  x=nz(.45);t=np.linspace(0,1,len(x));x=hp(lp(x,2600),350)*np.sin(np.pi*t)**2;return x[::-1] if rev else x
sq=lambda f,d:np.sign(np.sin(2*np.pi*f*t_(d)))
FX=dict(pop=lambda:sw(420,1150,.11,4)*.5,ding=lambda:np.pad(bell(1318)*.28,(0,0))+np.pad(bell(1976),(int(.08*SR),0))[:len(bell(1318))]*.2,thud=lambda:sw(150,42,.35,5)*.95+np.pad(env(lp(nz(.1),900),.001,.02)*.5,(0,int(.35*SR)-int(.1*SR))),
 whoosh=lambda:whoosh()*1.0,shrink=lambda:sw(1100,190,.42,2.5)*.33,thunder=lambda:env(lp(nz(2.2),170,3),.03,.65)*3.2,fall=lambda:sw(1250,200,.75,1)*.22,glitch=lambda:np.concatenate([sq(f,.045)*.12 for f in rs.randint(200,2200,20)]),click=lambda:env(hp(nz(.05),1500),.0005,.007)*.8+sw(900,300,.05,4)*.3,rewind=lambda:np.concatenate([sw(300+80*i,900+120*i,.055,1)*.16 for i in range(10)]),hum=lambda:lp(sq(55,1.3),300)*.12*np.sin(np.pi*np.linspace(0,1,int(1.3*SR))),power=lambda:lp(sw(300,28,1.1,1.5)+.3*sq(60,1.1)*np.linspace(1,0,int(1.1*SR)),1200)*.6)
mid=lambda n:440*2**((n-69)/12)
CH=dict(tender=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]],bright=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],mystery=[[50,53,57],[46,53,58],[53,57,60],[48,52,55]]);BP=dict(tender=84,bright=112,mystery=100)
def music(mood,D,turn):
  n=int((D+.5)*SR);b=np.zeros(n);bt=60/BP[mood];bar=bt*4;k=0;s=0
  while s<D:
    c=CH[mood][k%4];late=s>=turn
    t=t_(bar+.5);pad=sum(np.sin(2*np.pi*mid(m)*x*t)+.35*np.sin(2*np.pi*mid(m)*2*x*t+1) for m in c for x in(.997,1.003));e=np.minimum(1,t/.4)*np.minimum(1,(bar+.5-t)/.5);add(b,pad*e,s,.035)
    add(b,sum(np.sin(2*np.pi*mid(c[0]-12)*h*t)/h for h in(1,2))*np.exp(-t*1.1)*np.minimum(1,t/.01),s,.13)
    pat=[0,1,2,1,2,1,0,1] if mood!='bright' else [0,2,1,2,0,2,1,2]
    for i,p in enumerate(pat):
      if mood=='tender' and i%2 and not late and s<turn*.5:continue
      f=mid(c[p]+12+(12 if i==4 else 0));d=t_(.9);x=(np.sin(2*np.pi*f*d)+.3*np.sin(4*np.pi*f*d)*np.exp(-9*d))*np.exp(-5*d);add(b,x,s+i*bt/2,.1 if late else .075)
    if mood!='tender' or late:
      for i in range(4):
        if i%2==0:add(b,sw(120,45,.22,5),s+i*bt,.3)
        add(b,env(hp(nz(.05),6000),.001,.012),s+i*bt+bt/2,.06)
        if i%2:add(b,env(hp(lp(nz(.12),5000),900),.001,.035),s+i*bt,.1)
    s+=bar;k+=1
  b=b[:n];f=int(.9*SR);b[int(D*SR)-f:int(D*SR)]*=np.linspace(1,.15,f);return b[:int(D*SR)]
for id,r in T.items():
  v,_=sf.read(B+'/v.wav');v=resample_poly(v,2,1);N=r['shots'][-1]['f1'];n=int(N*SR/30);v=np.pad(v,(0,max(0,n-len(v))))[:n]
  m=music(r['mood'],n/SR,r['shots'][-min(4,len(r['shots']))]['f0']/30);m=np.pad(m,(0,max(0,n-len(m))))[:n]
  fx=np.zeros(n)
  for i,s in enumerate(r['shots']):
    a,b=s['f0']/30,s['f1']/30
    if i:add(fx,whoosh(),a-.2,.16)
    for nme,u in s['s']:add(fx,FX[nme](),a+u*(b-a),.55)
  e=lp(np.abs(v),6);duck=1-.45*np.clip(e/.12,0,1)
  L=v*.9+m*duck*.62+fx;d=int(.011*SR);w=m*duck*.12;R_=L+np.roll(w,d);L=L+np.roll(w,-d)
  x=np.stack([L,R_],1);x/=max(1,np.abs(x).max()/.98);sf.write(B+'/m.wav',x,SR)
  subprocess.run(['ffmpeg','-y','-v','error','-i',B+'/m.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar','48000','-c:a','aac','-b:a','192k',B+'/m.m4a'],check=True)
