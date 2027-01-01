import sys,json,os
EP=sys.argv[1];B=f'build/{EP}';os.makedirs(B,exist_ok=True);r=json.load(open(f'episodes/{EP}/script.json'));r['id']=int(EP) if EP.isdigit() else EP;R=[r]
import kokoro_onnx,numpy as np,json,soundfile as sf
from scipy.signal import resample_poly
k=kokoro_onnx.Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin')
V={'n':('af_heart',1.13,1.04),'g':('af_heart',1.05,1.07),'mayor':('am_onyx',1.1,.95),'man':('am_puck',1.12,1),'mom':('af_bella',.95,1),'gramps':('bm_george',.9,.95),'max':('am_puck',1.1,1.05),'ada':('bf_emma',1.0,.95),'mach':('am_onyx',.95,.88)}
SR=24000;FPS=30;T={}
for r in R:
  buf=[];pos=0;shots=[]
  for i,s in enumerate(r['shots']):
    st=pos;ls=[]
    def sil(d):
      global pos;n=int(d*SR);buf.append(np.zeros(n,'f4'));pos+=n
    if i: sil(.06)
    for j,l in enumerate(s['l']):
      v,sp,p=V[l[0]]
      a,_=k.create(l[2] if len(l)>2 else l[1],voice=v,speed=sp/p,lang='en-gb' if v[0]=='b' else 'en-us')
      a=a.astype('f4').ravel()
      if p!=1:a=resample_poly(a,1000,int(1000*p)).astype('f4')
      e=np.where(np.abs(a)>.012)[0];a=a[max(0,e[0]-300):e[-1]+1200]
      a=a/np.abs(a).max()*.85
      if l[0]=='mach':
        d=np.zeros_like(a);d[900:]=a[:-900];a=(a*.75+d*.4)*(.85+.15*np.sin(np.arange(len(a))*2*np.pi*55/SR));a=a.astype('f4')
      if j:sil(.16)
      ls.append(dict(v=l[0],t=l[1],s=pos/SR,e=(pos+len(a))/SR));buf.append(a);pos+=len(a)
    sil(.2 if i<len(r['shots'])-1 else .9)
    n=round(pos/SR*FPS);pad=int(n*SR/FPS)-pos
    if pad<0: n+=1;pad=int(n*SR/FPS)-pos
    sil(pad/SR+1e-9)
    shots.append(dict(f0=round(st/SR*FPS),f1=n,l=ls,s=s['s']))
  a=np.concatenate(buf);sf.write(f'{B}/v.wav',a,SR)
  h=SR//FPS;env=[float(round(min(1,np.sqrt((a[x:x+h]**2).mean())*5),2)) for x in range(0,len(a),h)]
  T[r['id']]=dict(tag=r.get('tag','TOWN RULE #%s'%r['id']),rule=r['rule'],mood=r['mood'],shots=shots,env=env);print(r['id'],len(a)/SR)
json.dump(T,open(f'{B}/timing.json','w'))
