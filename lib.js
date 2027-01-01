import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {THREE};
export const C=(a,b,x)=>Math.max(a,Math.min(b,x)), lerp=(a,b,t)=>a+(b-a)*t;
export const ss=(a,b,x)=>{x=C(0,1,(x-a)/(b-a));return x*x*(3-2*x)};
export const pop=(a,x,d=.1)=>{let t=C(0,1,(x-a)/d);return t<=0?0:1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)};
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mc={};
export const M=(c,o={})=>{const k=c+JSON.stringify(o);return mc[k]||(mc[k]=new (o.glow?THREE.MeshBasicMaterial:THREE.MeshLambertMaterial)({color:c,transparent:!!o.op,opacity:o.op||1,side:o.ds?2:0,fog:!o.glow}))};
export const box=(w,h,d,c,r=.05,o)=>{const m=new THREE.Mesh(r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)):new THREE.BoxGeometry(w,h,d),M(c,o));m.castShadow=m.receiveShadow=!(o&&(o.glow||o.op));return m};
export const sph=(r,c,o)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),M(c,o));m.castShadow=!(o&&(o.glow||o.op));return m};
export const cyl=(a,b,h,c,n=18,o)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,n),M(c,o));m.castShadow=m.receiveShadow=!(o&&o.glow);return m};
export const grp=(...a)=>{const g=new THREE.Group();a.forEach(x=>g.add(x));return g};
export const at=(o,x,y,z,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;return o};
const ctex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};
const lc={};
export function label(txt,o={}){const {size=.4,color='#fff',bg=null,pad=.35,stroke='#1b1530',font='Montserrat',top}=o;const k=txt+JSON.stringify(o);
 if(!lc[k]){const lines=txt.split('\n');let ar=1;const fs=110;const t0=document.createElement('canvas').getContext('2d');t0.font=`900 ${fs}px ${font}`;const w=Math.ceil(Math.max(...lines.map(l=>t0.measureText(l).width))+fs*pad*2),h=Math.ceil(fs*1.1*lines.length+fs*pad);
 const t=ctex(w,h,g=>{if(bg){g.fillStyle=bg;g.beginPath();g.roundRect(0,0,w,h,fs*.25);g.fill()}g.font=`900 ${fs}px ${font}`;g.textAlign='center';g.textBaseline='middle';lines.forEach((l,i)=>{const y=h/2+(i-(lines.length-1)/2)*fs*1.1+6;if(!bg){g.lineWidth=20;g.lineJoin='round';g.strokeStyle=stroke;g.strokeText(l,w/2,y)}g.fillStyle=color;g.fillText(l,w/2,y)})});lc[k]={t,a:w/h,n:lines.length}}
 const q=lc[k];const H=size*q.n;const ms=new THREE.Mesh(new THREE.PlaneGeometry(H*q.a,H),new THREE.MeshBasicMaterial({map:q.t,transparent:true,side:bg?2:0,fog:false,depthWrite:!!bg&&!top,depthTest:!top,alphaTest:.05}));if(top)ms.renderOrder=9;return ms}
// ---- faces
const fc={};
function face(ex,mo,bl,o){const k=[o.skin,ex,mo,bl,o.glasses,o.brow,o.lash,o.stache].join();if(fc[k])return fc[k];
 return fc[k]=ctex(256,256,g=>{const ey=128,dx=52,ink='#231a2e';g.lineCap='round';
 for(const s of[-1,1]){const x=128+s*dx;
  if(bl||ex=='happyc'||ex=='asleep'){g.strokeStyle=ink;g.lineWidth=9;g.beginPath();if(ex=='happyc')g.arc(x,ey+8,20,Math.PI*1.1,Math.PI*1.9);else{g.moveTo(x-20,ey);g.lineTo(x+20,ey)}g.stroke()}
  else{const R=ex=='shock'?30:25;g.fillStyle='#fff';g.beginPath();g.ellipse(x,ey,R*.9,R*1.1,0,0,7);g.fill();g.fillStyle=ink;const py=ex=='down'?10:0;const pr=ex=='shock'?10:17;g.beginPath();g.ellipse(x,ey+py,pr*.9,pr*1.1,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+5,ey-7+py,5.5,0,7);g.fill();
   if(ex=='down'||ex=='smug'){g.fillStyle=o.skin;g.fillRect(x-30,ey-34,60,ex=='smug'?26:22);g.strokeStyle=ink;g.lineWidth=7;g.beginPath();g.moveTo(x-23,ey-(ex=='smug'?8:12));g.lineTo(x+23,ey-(ex=='smug'?8:12));g.stroke()}}
  if(o.lash){g.strokeStyle=ink;g.lineWidth=6;g.beginPath();g.moveTo(x+s*20,ey-14);g.lineTo(x+s*31,ey-22);g.stroke()}
  g.strokeStyle=o.brow||ink;g.lineWidth=10;const t={sad:[-12,4],cry:[-12,4],shock:[-12,-12],mad:[10,-8],smug:[-4,-12],down:[-6,0]}[ex]||[-4,-2];g.beginPath();g.moveTo(x-s*22,ey-42+t[0]);g.lineTo(x+s*22,ey-42+t[1]);g.stroke();
  if(ex=='cry'){g.fillStyle='#6cc8ff';g.beginPath();g.roundRect(x-7,ey+24,14,46,7);g.fill()}
  g.fillStyle='rgba(255,110,110,.28)';g.beginPath();g.ellipse(x+s*16,ey+42,17,11,0,0,7);g.fill();
  if(o.glasses){g.strokeStyle=o.glasses;g.lineWidth=8;g.beginPath();g.arc(x,ey,37,0,7);g.stroke()}}
 if(o.glasses){g.beginPath();g.moveTo(113,ey);g.lineTo(143,ey);g.stroke()}
 const my=193;if(o.stache){g.strokeStyle=o.stache;g.lineWidth=15;g.beginPath();g.moveTo(90,my-14);g.quadraticCurveTo(128,my-32,166,my-14);g.stroke()}
 if(mo>0){g.fillStyle='#5a1f2e';g.beginPath();g.ellipse(128,my,20+mo*3,5+mo*6,0,0,7);g.fill();g.fillStyle='#ff8c94';g.beginPath();g.ellipse(128,my+3+mo*3,12,2+mo*2,0,0,7);g.fill()}
 else{g.strokeStyle=ink;g.lineWidth=8;g.beginPath();if(['sad','cry','mad'].includes(ex))g.arc(128,my+18,22,Math.PI*1.2,Math.PI*1.8);else if(ex=='shock'){g.ellipse(128,my,11,14,0,0,7)}else if(['down','flat','asleep'].includes(ex)){g.moveTo(110,my);g.lineTo(146,my)}else if(ex=='smug'){g.moveTo(106,my);g.quadraticCurveTo(135,my+14,154,my-10)}else g.arc(128,my-16,25,Math.PI*.18,Math.PI*.82);g.stroke()}
 })}
export function person(o={}){o={skin:'#f0b58c',shirt:'#4a7bd8',pants:'#37405e',hair:'#3a2418',style:'short',scale:1,ex:'happy',voice:null,...o};
 const g=new THREE.Group(),b=new THREE.Group();g.add(b);
 const limb=(w,h,c,c2)=>{const q=new THREE.Group();const m=box(w,h,w,c,.09);m.position.y=-h/2+.05;q.add(m);const e=box(w*1.02,.17,w*(o._f?1.5:1.02),c2,.07);e.position.y=-h+.06;q.add(e);return q};
 const lL=limb(.25,.66,o.pants,o.shoes||'#f4f1ea'),lR=limb(.25,.66,o.pants,o.shoes||'#f4f1ea');lL.position.set(-.16,.64,0);lR.position.set(.16,.64,0);
 const body=new THREE.Group();body.position.y=.62;const t=box(.66,.72,.4,o.shirt,.13);t.position.y=.36;body.add(t);
 if(o.coat){const s=box(.74,.3,.46,o.shirt,.1);s.position.y=.1;body.add(s);for(let i=0;i<3;i++){const q=sph(.035,'#ffe6a8');q.position.set(0,.2+i*.16,.21);body.add(q)}}
 if(o.scarf){const s=box(.52,.17,.48,o.scarf,.08);s.position.y=.74;const e=box(.15,.36,.08,o.scarf,.04);e.position.set(.15,.55,.23);body.add(s,e)}
 if(o.tie){const s=box(.11,.42,.05,o.tie,.02);s.position.set(0,.46,.2);body.add(s)}
 const aL=limb(.2,.6,o.shirt,o.skin),aR=limb(.2,.6,o.shirt,o.skin);aL.position.set(-.44,.64,0);aR.position.set(.44,.64,0);aL.rotation.z=-.08;aR.rotation.z=.08;body.add(aL,aR);
 const head=new THREE.Group();head.position.y=.78;const hd=box(.82,.76,.72,o.skin,.2);hd.position.y=.38;head.add(hd);
 const fm=new THREE.Mesh(new THREE.PlaneGeometry(.74,.74),new THREE.MeshLambertMaterial({transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));fm.position.set(0,.39,.364);head.add(fm);
 const H=o.hair,add=(m,x,y,z,rx=0,rz=0)=>{m.position.set(x,y,z);m.rotation.set(rx,0,rz);head.add(m)};
 if(o.style!='bald'){add(box(.9,.26,.8,H,.12),0,.73,-.02);add(box(.9,.6,.24,H,.1),0,.5,-.3)}
 if(['buns','long','bun'].includes(o.style)){add(box(.13,.42,.5,H,.06),-.42,.55,-.1);add(box(.13,.42,.5,H,.06),.42,.55,-.1);add(box(.5,.16,.12,H,.05),-.14,.69,.34,0,.12)}
 if(o.style=='buns'){add(sph(.2,H),-.36,.95,-.05);add(sph(.2,H),.36,.95,-.05)}
 if(o.style=='bun')add(sph(.24,H),0,1,-.12);
 if(o.style=='long')add(box(.86,.85,.2,H,.1),0,.25,-.34);
 if(o.style=='spiky')for(let i=0;i<5;i++)add(box(.2,.3,.3,H,.06),-.34+i*.17,.88,.06,.25,.5-i*.25);
 if(o.style=='bald')for(const s of[-1,1])add(box(.1,.28,.5,H,.05),s*.41,.36,-.08);
 if(o.hat=='top'){add(cyl(.56,.56,.06,'#2a2140'),0,.86,0);add(cyl(.38,.36,.62,'#2a2140'),0,1.16,0);add(cyl(.385,.385,.12,'#e0473c'),0,.95,0)}
 if(o.hat=='cap'){add(box(.92,.24,.82,o.hatc||'#e0473c',.12),0,.82,0);add(box(.7,.07,.4,o.hatc||'#e0473c',.03),0,.74,.5)}
 if(o.hat=='chef'){add(cyl(.38,.36,.3,'#fff'),0,.95,0);add(sph(.42,'#fff'),0,1.22,0)}
 body.add(head);b.add(lL,lR,body);g.scale.setScalar(o.scale);
 const p={g,b,body,head,aL,aR,lL,lR,o,ex:o.ex,seed:(o.seed??0)+Math.abs(o.shirt.charCodeAt(2)*7+o.hair.charCodeAt(3)*3),mo:0,
  walk(t,s=9,a=.6){const q=Math.sin(t*s+p.seed)*a;lL.rotation.x=q;lR.rotation.x=-q;aL.rotation.x=-q*.9;aR.rotation.x=q*.9;b.position.y=Math.abs(Math.cos(t*s+p.seed))*.06;return p},
  sit(){lL.rotation.x=lR.rotation.x=-1.5;b.position.y=-.12;return p},
  arms(l,r,lz=-.08,rz=.08){aL.rotation.set(l,0,lz);aR.rotation.set(r,0,rz);return p},
  phone(){if(!p.ph){p.ph=grp(box(.24,.4,.04,'#1c1a2b',.03),at(box(.2,.34,.01,'#9fe3ff',0,{glow:1}),0,0,-.027));aR.add(p.ph);p.ph.position.set(-.1,-.6,.16);p.ph.rotation.x=1.35}aR.rotation.set(-1.35,0,-.25);aL.rotation.set(-1.15,0,.35);return p},
  tick(t,talk){const br=Math.sin(t*2.4+p.seed);body.scale.y=1+br*.012;if(!p.still){head.rotation.z=Math.sin(t*1.3+p.seed)*.035}
   const bl=((t+p.seed*.37)%3.1)<.12;const mo=Math.round(C(0,4,talk*5));if(talk>0&&!p.still)head.rotation.x=-.03+talk*.06;const m=face(p.ex,mo,bl,o);if(fm.material.map!==m){fm.material.map=m;fm.material.needsUpdate=true}}};
 p.tick(0,0);return p}
// ---- cast
export const hero=(o={})=>person({skin:'#c98a5e',shirt:'#159e96',pants:'#2c3357',hair:'#2a1a22',style:'buns',scarf:'#ff8a3c',coat:1,lash:1,scale:.82,voice:'g',shoes:'#ffd24a',...o});
export const mayor=o=>person({skin:'#f2bfa0',shirt:'#3c3163',pants:'#2a2347',hair:'#8b8795',stache:'#8b8795',hat:'top',tie:'#e0473c',voice:'mayor',ex:'smug',shoes:'#1e1a2c',...o});
export const mom=o=>person({skin:'#c98a5e',shirt:'#c7577f',pants:'#57406b',hair:'#2a1a22',style:'long',lash:1,voice:'mom',...o});
export const gramps=o=>person({skin:'#c98a5e',shirt:'#8a6a45',pants:'#4b4f58',hair:'#eceae6',style:'bald',brow:'#eceae6',glasses:'#4a3b2c',stache:'#eceae6',voice:'gramps',...o});
export const max=o=>person({skin:'#f4c9a8',shirt:'#f2c230',pants:'#2a2a38',hair:'#e9dfc4',style:'spiky',voice:'max',ex:'smug',...o});
export const ada=o=>person({skin:'#8a5a3c',shirt:'#4d8a5b',pants:'#59442f',hair:'#d9d6e0',style:'bun',glasses:'#e0a13c',voice:'ada',brow:'#d9d6e0',...o});
const SK=['#f0b58c','#c98a5e','#8a5a3c','#f7d0b0','#a8703f'],SH=['#e0634f','#4a7bd8','#8a5cc2','#e8a33a','#5aa867','#d4679b','#3f9fb5'],HR=['#3a2418','#1d1820','#a4572a','#d8a74a','#6b3a24'],ST=['short','long','spiky','bun','short'];
export const folk=(i,o={})=>person({skin:SK[i%5],shirt:SH[(i*3+1)%7],hair:HR[(i*2+1)%5],style:ST[(i*7)%5],pants:['#37405e','#4b3b52','#35504f'][i%3],seed:i*13,hat:i%6==4?'cap':null,...(i%6==4?{style:'short'}:{}),...o});
// ---- props
export function house(w=3,h=3,c='#f2a777',rc='#8c3f4a',o={}){const g=new THREE.Group();g.add(at(box(w,h,2.6,c,.06),0,h/2,0));const r=new THREE.Mesh(new THREE.CylinderGeometry(.01,w*.82,1.3,4,1),M(rc));r.rotation.y=Math.PI/4;r.scale.z=1;r.castShadow=true;r.position.y=h+.62;g.add(r);
 g.add(at(box(.78,1.5,.1,'#5b3a33',.04),0,.75,1.31),at(sph(.05,'#ffd24a'),.25,.75,1.4));const wc=o.night?'#ffdf80':'#bfe9ff';
 for(const x of[-w*.31,w*.31])for(let y=1.9;y<h-.2;y+=1.3)g.add(at(box(.72,.72,.08,'#fff6e6',.03),x,y,1.3),at(box(.56,.56,.04,wc,0,{glow:1}),x,y,1.345),at(box(.05,.56,.05,'#fff6e6',0),x,y,1.36));return g}
export function tree(s=1,c='#5fae5b'){const g=grp(at(cyl(.12,.17,1.1,'#7a4f36',8),0,.55,0),at(box(1.3,1.1,1.3,c,.3),0,1.55,0,.3),at(box(.9,.8,.9,c,.25),.15,2.25,0,.8));g.scale.setScalar(s);return g}
export function lamp(on){const g=grp(at(cyl(.05,.07,2.9,'#3b3a4f',8),0,1.45,0),at(box(.34,.42,.34,on?'#fff0b0':'#f4f1ea',.08,{glow:1}),0,3,0));if(on){const l=new THREE.PointLight('#ffce7a',9,8,1.6);l.position.set(0,2.8,.3);g.add(l)}return g}
export const bubble=(inner,r=.6,c='#bfe9ff')=>{const g=grp(sph(r,c,{op:.34}));g.add(inner);const h=sph(r*.13,'#fff',{glow:1});h.position.set(-r*.45,r*.5,r*.6);g.add(h);return g};
export const cake=()=>{const g=grp(at(cyl(.3,.3,.2,'#ff9fbd'),0,0,0),at(cyl(.22,.22,.16,'#fff3e0'),0,.18,0));for(let i=0;i<4;i++)g.add(at(cyl(.02,.02,.14,'#5ec2ff',6),Math.cos(i*1.57)*.12,.32,Math.sin(i*1.57)*.12),at(sph(.035,'#ffd24a',{glow:1}),Math.cos(i*1.57)*.12,.42,Math.sin(i*1.57)*.12));return g};
export const sandwich=()=>grp(at(box(.56,.1,.44,'#e9b872',.05),0,-.12,0),at(box(.58,.05,.47,'#7ccf6a',.02),0,-.04,0),at(box(.55,.06,.45,'#ff7a66',.02),0,.02,0),at(box(.56,.11,.44,'#e9b872',.05),0,.11,0));
export const toast=(b)=>grp(box(.5,.5,.09,b?'#2b2020':'#e2a65c',.08),at(box(.38,.38,.03,b?'#3c2b28':'#f4cf94',.04),0,0,.05));
export const button=(s=1)=>{const cap=cyl(.3,.32,.2,'#ff3b46',24);cap.position.y=.3;const g=grp(at(box(.9,.24,.9,'#f4f1ea',.08),0,.12,0),cap);g.cap=cap;g.scale.setScalar(s);return g};
export const phoneBig=(h=4)=>{const g=grp(box(h*.52,h,.25,'#1c1a2b',.14),at(box(h*.46,h*.9,.02,'#8fd8ff',0,{glow:1}),0,0,.13));for(let i=0;i<3;i++)g.add(at(box(h*.38,h*.2,.03,['#ff7fa5','#ffd24a','#7ee08a'][i],.01,{glow:1}),0,h*.27-i*h*.26,.15));return g};
export function bike(){const g=new THREE.Group(),W=[];for(const x of[-.55,.55]){const w=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(.33,.05,8,24),M('#26232f'));t.castShadow=true;w.add(t,box(.6,.03,.03,'#cfd3dc',0),box(.03,.6,.03,'#cfd3dc',0));w.position.set(x,.36,0);g.add(w);W.push(w)}
 const bar=(x1,y1,x2,y2,c='#ff5d4f')=>{const l=Math.hypot(x2-x1,y2-y1);const m=box(l,.07,.07,c,.02);m.position.set((x1+x2)/2,(y1+y2)/2,0);m.rotation.z=Math.atan2(y2-y1,x2-x1);g.add(m)};bar(-.55,.36,-.2,.85);bar(-.2,.85,.4,.88);bar(.55,.36,.38,1.08);bar(-.05,.36,.4,.85);bar(-.55,.36,-.05,.36);bar(-.05,.36,-.22,.95);g.add(at(box(.34,.08,.2,'#26232f',.03),-.24,.97,0),at(box(.07,.07,.62,'#26232f',.02),.36,1.1,0));g.wheels=W;return g}
export function room(S,wall='#f0c9a0',floor='#a8704a',o={}){S.sky(o.out||'#9fd8ff','#dff3ff');const g=new THREE.Group();g.add(at(box(9,.2,9,floor,0),0,-.1,0),at(box(9,8,.2,wall,0),0,4,-3),at(box(.2,8,9,wall,0),-4,4,0),at(box(.2,8,9,wall,0),4,4,0),at(box(9,.25,.1,'#fff3e0',0),0,.12,-2.87));for(let i=0;i<9;i++)g.add(at(box(.02,.01,9,'#5a4030',0),-4+i,.01,0));
 if(o.win!==0)g.add(at(box(1.9,1.9,.1,'#fff6e6',.04),o.wx??1.5,2.6,-2.9),at(box(1.65,1.65,.05,o.out||'#aee4ff',0,{glow:1}),o.wx??1.5,2.6,-2.85),at(box(.08,1.65,.08,'#fff6e6',0),o.wx??1.5,2.6,-2.8),at(box(1.65,.08,.08,'#fff6e6',0),o.wx??1.5,2.6,-2.8));S.add(g);return g}
// ---- stage
export class Stage{
 constructor(r){this.r=r;const s=this.scene=new THREE.Scene();this.cam=new THREE.PerspectiveCamera(42,9/16,.1,120);this.P=[];this.U=[];
  this.hemi=new THREE.HemisphereLight('#ffffff','#a98a7a',1.7);this.sun=new THREE.DirectionalLight('#fff1d6',2.6);this.sun.position.set(5,10,7);this.sun.castShadow=true;this.sun.shadow.mapSize.set(1536,1536);const c=this.sun.shadow.camera;c.left=c.bottom=-9;c.right=c.top=9;c.far=40;this.sun.shadow.bias=-.0008;this.sun.shadow.normalBias=.03;this.sun.shadow.radius=3;s.add(this.hemi,this.sun,this.sun.target)}
 sky(a,b,fog=[14,48]){this.scene.background=ctex(4,256,(g)=>{const q=g.createLinearGradient(0,0,0,256);q.addColorStop(.1,a);q.addColorStop(.75,b);g.fillStyle=q;g.fillRect(0,0,4,256)});this.scene.fog=new THREE.Fog(b,...fog)}
 light(h,s,hc,sc){this.hemi.intensity=h;this.sun.intensity=s;if(hc)this.hemi.color.set(hc);if(sc)this.sun.color.set(sc)}
 add(...a){a.forEach(o=>{if(o.g&&o.tick){this.P.push(o);this.scene.add(o.g)}else this.scene.add(o)});return a[0]}
 put(p,x,z,ry=0,y=0){this.add(p);p.g.position.set(x,y,z);p.g.rotation.y=ry;return p}
 on(f){this.U.push(f)}
 town(k='day',o={}){const K={day:['#58b7f5','#ffe9c9','#8fc871','#f0dcc0'],dusk:['#5b4a9e','#ffb27a','#7a9a6a','#d9b8a0'],storm:['#161b38','#3b4a70','#3f5a55','#6b6f86'],night:['#141238','#4a3f86','#3c5a58','#6a6488']}[k];
  this.sky(K[0],K[1],k=='storm'?[8,34]:[16,52]);if(k=='dusk')this.light(1.5,2.3,'#ffd9c4','#ffb070');if(k=='storm')this.light(1.15,1,'#a9b9ff','#9fb4ff');if(k=='night')this.light(1.2,1.1,'#b0b0ff','#aebcff');
  const n=k!='day',r=rng(o.seed||3);this.add(at(box(80,.2,80,K[2],0),0,-.12,-20));
  this.add(at(box(o.road||5,.06,80,n?'#3d3c52':'#6d6a7c',0),0,-.02,-20));for(const s of[-1,1])this.add(at(box(1.3,.14,80,K[3],.02),s*((o.road||5)/2+.65),.03,-20));
  for(let i=0;i<14;i++)this.add(at(box(.16,.02,1.1,'#ffe9a8',0),0,.02,8-i*3));
  const hc=['#f2a777','#f7d488','#9fcfc4','#e88f8f','#b9a5e0','#f4e3c8'],rc=['#8c3f4a','#3f5a7a','#a8553a','#5b4a78'];
  for(let i=0;i<7;i++)for(const s of[-1,1]){const h=house(3.1+r(),2.9+Math.floor(r()*3)*1.3,hc[(i*2+(s>0?3:0))%6],rc[(i+(s>0?1:0))%4],{night:n});at(h,s*((o.road||5)/2+3.6),0,2-i*5.2,-s*Math.PI/2);this.add(h);if(i%2==0)this.add(at(tree(.9+r()*.4,n?'#3f7a5a':'#5fae5b'),s*((o.road||5)/2+1.9),0,-.6-i*5.2));else this.add(at(lamp(n&&i<4&&s>0),s*((o.road||5)/2+.8),0,-i*5.2))}
  if(!o.noend){this.add(at(house(6,5.5,'#f4e3c8','#8c3f4a',{night:n}),0,0,-36))}
  if(k=='day')for(let i=0;i<6;i++){const c=grp(at(sph(1,'#fff'),0,0,0),at(sph(.75,'#fff'),1,-.1,0),at(sph(.7,'#fff'),-1,-.15,0));at(c,-9+i*4+r()*2,11+r()*5,-30);c.traverse(m=>{if(m.material)m.material=M('#ffffff',{glow:1});m.castShadow=false});c.scale.set(1.5,.9,1);this.add(c);this.on(t=>c.position.x+=.0)}
  if(k=='storm')this.rain();if(k=='night')for(let i=0;i<50;i++)this.add(at(box(.1,.1,.1,'#fff',0,{glow:1}),-20+r()*40,12+r()*22,-45))}
 rain(n=900){const r=rng(9),p=new Float32Array(n*6),b=[];for(let i=0;i<n;i++)b.push([-9+r()*18,r()*14,-14+r()*24,9+r()*5]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#b9ccff',transparent:true,opacity:.5}));l.frustumCulled=false;this.add(l);
  this.on(t=>{b.forEach((q,i)=>{const y=((q[1]-t*q[3]*1.6)%14+14)%14;p.set([q[0],y,q[2],q[0]-.06,y+.5,q[2]],i*6)});g.attributes.position.needsUpdate=true});this.flash=0;const h0=this.hemi.intensity;this.on(t=>{this.hemi.intensity=this.hemi0??h0;const f=this.flashAt;if(f!=null){const d=t-f;if(d>0&&d<.35)this.hemi.intensity+=5*(1-d/.35)*(d<.08||d>.13?1:.2)}})}
 cams(a,b,o={}){const k=this.zk||1;const f=v=>[0,1,2].map(i=>v[i+3]+(v[i]-v[i+3])*k).concat(v.slice(3));this.ca=f(a);this.cb=f(b||a);this.co=o}
 frame(t,T,talk){const u=t/T;this.U.forEach(f=>f(t,u,T));this.P.forEach(p=>p.tick(t,p.o.voice&&talk[p.o.voice]||0));
  const e=this.co.lin?u:ss(-.15,1.1,u),q=this.ca.map((v,i)=>lerp(v,this.cb[i],e)),sh=(this.shake||0);const n=(a,b)=>Math.sin(t*a+b)*.5+Math.sin(t*a*1.7+b*2)*.5;
  this.cam.position.set(q[0]+n(1.1,0)*.03+n(41,1)*sh,q[1]+n(.9,2)*.03+n(37,3)*sh,q[2]);this.cam.lookAt(q[3]+n(.8,4)*.02,q[4]+n(1,5)*.02,q[5]);this.cam.rotation.z+=(this.co.roll||0);this.cam.fov=(this.co.fov||42)+7*Math.pow(1-C(0,1,t/.3),3);this.cam.updateProjectionMatrix();this.r.render(this.scene,this.cam)}
 dispose(){this.scene.traverse(o=>{if(o.geometry)o.geometry.dispose()})}
}
