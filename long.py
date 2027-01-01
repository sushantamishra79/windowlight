#!/usr/bin/env python3
"""long.py L01 001 002 ... -> widescreen compilation build/L01/L01.mp4 (under 90 MB) and build/L01/chapters.txt
Needs episodes/L01-intro and episodes/L01-outro (script.json + scenes.js). Safe to run again: finished parts are kept."""
import sys,os,subprocess as sp,json,glob
L,eps=sys.argv[1],sys.argv[2:];os.chdir(os.path.dirname(os.path.abspath(__file__)))
env=dict(os.environ,WIDE='1');B=f'build/{L}';os.makedirs(B,exist_ok=True);parts=[L+'-intro']+eps+[L+'-outro'];files=[];t=0;ch=[]
dur=lambda f:float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
for e in parts:
    d=f'build/{e}';out=f'{d}/wide.mkv';s=json.load(open(f'episodes/{e}/script.json'))
    if not os.path.exists(out):
        if not os.path.exists(d+'/timing.json'): sp.run(['python3','tts.py',e],check=True)
        if not os.path.exists(d+'/m.wav'): sp.run(['python3','mix.py',e],check=True)
        for x in glob.glob(d+'/segw/*.lock')+glob.glob(d+'/segw/*.t.mp4'): os.remove(x)
        ps=[sp.Popen(['node','render.mjs',e],env=env,stdout=sp.DEVNULL) for _ in range(2)];[p.wait() for p in ps]
        seg=sorted(glob.glob(d+'/segw/*.mp4'));assert len(seg)==len(s['shots']),(e,len(seg))
        open(d+'/lw.txt','w').write(''.join(f"file '{os.path.abspath(x)}'\n" for x in seg))
        sp.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',d+'/lw.txt','-i',d+'/m.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=9,aresample=48000','-c:v','copy','-c:a','pcm_s16le',out+'.t.mkv'],check=True)
        sp.run(['ffmpeg','-y','-v','error','-i',out+'.t.mkv','-vn',d+'/chk.wav'],check=True);V=list(json.load(open(d+'/timing.json')).values())[0]['shots'][-1]['f1']/30;assert abs(dur(d+'/chk.wav')-V)<.05,(e,'sound',dur(d+'/chk.wav'),'picture',V)
        os.rename(out+'.t.mkv',out)
        for x in seg: os.remove(x)
    ch.append(f"{int(t)//60}:{int(t)%60:02d} {s.get('chapter') or s['rule'].capitalize()}");t+=dur(out);files.append(out);print(e,'ok',flush=True)
open(B+'/chapters.txt','w').write('\n'.join(ch))
open(B+'/l.txt','w').write(''.join(f"file '{os.path.abspath(x)}'\n" for x in files))
k=min(3500,int(88*8000/t-170)) # kbit/s so the file stays under 90 MB
c=['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',B+'/l.txt','-c:v','libx264','-preset','medium','-b:v',f'{k}k','-pix_fmt','yuv420p','-passlogfile',B+'/p']
sp.run(c+['-pass','1','-an','-f','mp4','/dev/null'],check=True)
sp.run(c+['-pass','2','-c:a','aac','-b:a','160k','-movflags','+faststart',f'{B}/{L}.mp4'],check=True)
print('DONE',round(dur(f'{B}/{L}.mp4')),'s',os.path.getsize(f'{B}/{L}.mp4')//10**6,'MB',k,'kbit/s')
a=B+'/chk.wav';sp.run(['ffmpeg','-y','-v','error','-i',f'{B}/{L}.mp4','-vn',a],check=True);print('sound',round(dur(a),2),'picture',round(t,2));assert abs(dur(a)-t)<.2,'SOUND AND PICTURE DIFFER'
