import {THREE,C,lerp,ss,pop,rng,M,box,sph,cyl,grp,at,label,person,hero,mayor,mom,gramps,max,ada,folk,house,tree,lamp,bubble,cake,sandwich,toast,button,phoneBig,bike,room,PI,sc,num,jump,steps,shelter,pit,filmers,machine,core,bigBubble,suck,familyPic} from '../../props.js';
export const ZK={};
export const SHOTS=[
S=>{S.town('dusk');const P=[[mayor(),-2.3,-.6],[gramps(),-1.2,-.1],[max(),1.2,-.1],[ada(),2.3,-.5],[folk(1),-3.3,-1.4],[folk(3),3.3,-1.4]].map(([p,x,z])=>S.put(p,x,z));const h=S.put(hero({ex:'happy'}),0,.7);S.on(t=>P.forEach((p,i)=>p.arms(-.1,i%2?-2.6+Math.sin(t*8+i)*.25:-.1,-.1,.4)));S.cams([0,1.9,6.4,0,1.5,0],[0,2.1,8.6,0,1.7,0])},
S=>{S.town('dusk');const h=S.put(hero({ex:'happy'}),0,1);const q=label('?',{size:.8,top:1,color:'#ffd83d'});at(q,0,2.7,1);S.add(q);S.on((t,u)=>{sc(q,pop(.42,u)*(1+Math.sin(t*5)*.05));h.arms(-.1,u>.4?-1.35:-.2,-.1,0)});S.cams([0,1.5,5.8,0,1.5,0],[0,1.5,5,0,1.45,0])},
S=>{S.town('dusk',{noend:1});const h=S.put(hero({ex:'happyc'}),0,.5,0);S.on((t,u)=>{h.g.rotation.y=Math.PI*ss(.25,.4,u);h.g.position.z=.5-Math.max(0,u-.35)*9;if(u>.35)h.walk(t,9,.5);else h.arms(-.1,-2.6+Math.sin(t*9)*.3,-.1,.4)});S.cams([0,1.6,6,0,1.4,0],[0,1.9,6.6,0,1.5,-2])},
];
