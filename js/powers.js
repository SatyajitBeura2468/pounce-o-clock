// ===== powers, twists, smoother controls =====
const POW={ZOOMIES:['#9ed9cf',7],GIANT:['#ffb13b',8],MAGNET:['#ff6b8a',7],FREEZE:['#8fd3ff',5],CLONES:['#c9f27b',8],FIRE:['#ff6b2c',8],SHIELD:['#e9e2d0',12],LASER:['#ff3b3b',6],CHEESE:['#ffd23f',0],BOMB:['#ffffff',0]};
const TW=[['BLACKOUT','Only your cat’s eyes can see'],['ICE FLOOR','Everything slides'],['RESTLESS POTS','The kitchen is moving'],['DRAUGHT','A window is open'],['RAT RUSH','They brought friends'],['GUARD DOG','Do not wake… too late']];
let pw={},orbs=[],orbT=3,twist=null,banner=0,roar=0,pips=3,boss=null,dog=null,trail=[],clock=0,flash=0,aim={x:180,y:330};
const _level=level,_update=update,_draw=draw;
level=function(){_level();pw={};orbs=[];orbT=3;trail=[];pips=3;clock=0;boss=null;dog=null;
twist=night>1?TW[R()*TW.length|0]:null;banner=2.6;
if(night%3===0){boss={x:180,y:130,hp:4+night/3,cd:0,t:0,steal:7}}
if(twist&&twist[0]==='GUARD DOG')dog={x:-60,y:400,d:1}};
const on=k=>pw[k]>0;
function nab(r){const i=rats.indexOf(r);if(i<0)return;rats.splice(i,1);got++;combo++;const p=(r.gold?50:10)*Math.min(combo,10);score+=p;roar=Math.min(100,roar+12);if(r.carry)cheese++;say('+'+p,r.x,r.y);burst(r.x,r.y,'#ffd23f');beep(300+Math.min(combo,8)*110,.1)}
function grab(k){flash=.25;roar=Math.min(100,roar+10);say(k+'!',180,140,POW[k][0]);beep(660,.2,'triangle',.12);setTimeout(()=>beep(990,.2,'triangle',.1),90);
if(k==='CHEESE')cheese+=3;else if(k==='BOMB'){[...rats].forEach(r=>{if(Math.hypot(r.x-cat.x,r.y-cat.y)<170)nab(r)});shake=18}else pw[k]=POW[k][1]}
update=function(dt){
if(st!=='play')return _update(dt);
const slow=drag?.35:1,d=dt*slow,c=cat;clock+=d;banner-=dt;flash-=dt;
for(const k in pw)pw[k]-=d;
pips=Math.min(3,pips+dt*1.6);
const reach=perks.reach,kept=traps,vs=rats.map(r=>[r,r.v]);
if(on('GIANT'))perks.reach+=5;
if(on('FREEZE'))rats.forEach(r=>r.v=0);
if(on('SHIELD'))traps=[];
const before=got;
_update(dt);
perks.reach=reach;if(on('SHIELD'))traps=kept;vs.forEach(a=>a[0].v=a[1]);
if(got>before)roar=Math.min(100,roar+(got-before)*12);
if(st!=='play')return;
let glide=0;if(on('ZOOMIES'))glide+=1.8;if(twist&&twist[0]==='ICE FLOOR')glide+=1.3;
const g=Math.exp(glide*d);c.vx*=g;c.vy*=g;
if(twist){const n=twist[0];if(n==='RESTLESS POTS')pots.forEach((p,i)=>p.x=Math.max(40,Math.min(320,p.x+Math.cos(clock*1.3+i*2)*45*d)));
if(n==='DRAUGHT'){const w=Math.sin(clock*.7)*40*d;c.x+=w;rats.forEach(r=>r.x+=w*.5)}
if(n==='RAT RUSH')spawn-=d*.8}
const sp=Math.hypot(c.vx,c.vy);
if(sp>150||on('FIRE'))trail.push({x:c.x,y:c.y,l:on('FIRE')?1.2:.25,f:on('FIRE')});
trail.forEach(t=>t.l-=d);trail=trail.filter(t=>t.l>0);
for(const r of [...rats]){
if(on('MAGNET')){const dx=c.x-r.x,dy=c.y-r.y,m=Math.hypot(dx,dy)||1;if(m<150){r.x+=dx/m*110*d;r.y+=dy/m*110*d;if(m<30)nab(r)}}
if(on('LASER')){const dx=aim.x-r.x,dy=aim.y-r.y,m=Math.hypot(dx,dy)||1;r.x+=dx/m*80*d;r.y+=dy/m*80*d}
if(on('CLONES')&&sp>90&&[[360-c.x,c.y],[c.x,710-c.y]].some(q=>Math.hypot(q[0]-r.x,q[1]-r.y)<30))nab(r);
if(on('FIRE')&&trail.some(t=>t.f&&Math.hypot(t.x-r.x,t.y-r.y)<18))nab(r)}
orbT-=d;if(orbT<0&&orbs.length<2){const n=Object.keys(POW);orbs.push({x:45+R()*270,y:130+R()*440,k:n[R()*n.length|0],l:8});orbT=4+R()*3}
orbs=orbs.filter(o=>{o.l-=d;if(Math.hypot(o.x-c.x,o.y-c.y)<34){grab(o.k);return false}return o.l>0});
if(boss){const b=boss;b.t+=d;b.cd-=d;b.steal-=d;b.x=180+Math.sin(b.t*.9)*135;b.y=330+Math.sin(b.t*1.7)*190;
if(b.steal<0){b.steal=7;cheese=Math.max(0,cheese-1);say('KING RAT STOLE CHEESE',180,120,'#ff6b4a')}
if(b.cd<0&&sp>90&&Math.hypot(b.x-c.x,b.y-c.y)<44){b.hp-=on('GIANT')?2:1;b.cd=.5;c.vx*=-.7;c.vy*=-.7;shake=12;burst(b.x,b.y,'#c77dff');beep(110,.2,'sawtooth',.12);
if(b.hp<=0){score+=300;cheese+=3;say('KING DOWN +300',180,200,'#ffd23f');boss=null}}}
if(dog){dog.x+=dog.d*70*d;if(dog.x>440||dog.x<-80){dog.d*=-1;dog.y=150+R()*400}
const m=Math.hypot(c.x-dog.x,c.y-dog.y);if(m<42&&!on('SHIELD')){c.vx=(c.x-dog.x)/(m||1)*600;c.vy=(c.y-dog.y)/(m||1)*600;shake=10;say('WOOF!',dog.x,dog.y);beep(130,.2,'square',.1)}}};
draw=function(){_draw();X.save();
if(st==='title'){txt('18 perks · 10 rooms · 10 powers',600,14,'#ffb13b');X.restore();return}
if(st!=='play'){X.restore();return}
const c=cat;
for(const t of trail)el(t.x,t.y,t.f?11*t.l:7,t.f?11*t.l:7,t.f?'#ff6b2c99':'#fff4d633');
if(on('CLONES')){X.globalAlpha=.45;drawCat(360-c.x,c.y,Math.PI-c.face,0);drawCat(c.x,710-c.y,-c.face,0);X.globalAlpha=1}
if(on('GIANT')||on('SHIELD')||on('MAGNET')){X.strokeStyle=on('SHIELD')?'#e9e2d0':on('GIANT')?'#ffb13b':'#ff6b8a';X.lineWidth=3;X.beginPath();X.arc(c.x,c.y,on('MAGNET')?38+clock*40%20:on('GIANT')?55:32,0,T);X.stroke()}
if(boss){X.save();X.translate(boss.x,boss.y);X.scale(2.2,2.2);drawRat({x:0,y:0,a:Math.cos(boss.t*.9)>0?0:Math.PI,w:boss.t*7});X.restore();txt('♛ '+Math.ceil(boss.hp),boss.y-30,18,'#ffd23f',boss.x)}
if(dog){const x=dog.x,y=dog.y,s=dog.d;el(x,y+20,34,10,'#0005');el(x,y,30,20,'#a9744f');el(x+s*28,y-8,17,15,'#c08a62');el(x+s*20,y-18,6,12,'#6b4430');el(x+s*43,y-6,5,4,'#111');el(x+s*31,y-12,2.5,2.5,'#111')}
if(twist&&twist[0]==='BLACKOUT'){const g=X.createRadialGradient&&X.createRadialGradient(c.x,c.y,50,c.x,c.y,190);if(g){g.addColorStop(0,'#0000');g.addColorStop(1,'#000e');X.fillStyle=g;X.fillRect(0,88,W,H)}}
for(const o of orbs){const y=o.y+Math.sin(clock*5+o.x)*4,col=POW[o.k][0];if(o.l<2&&(o.l*8|0)%2)continue;el(o.x,y,22,22,col+'44');el(o.x,y,14,14,col);txt(o.k,y+32,10,col,o.x)}
if(on('LASER')){el(aim.x,aim.y,6,6,'#ff3b3b');el(aim.x,aim.y,13,13,'#ff3b3b44')}
let i=0;for(const k in pw)if(pw[k]>0){box(10,94+i*22,30+pw[k]*7,17,POW[k][0]+'55');txt(k,107+i*22,11,'#fff',48);i++}
for(let p=0;p<3;p++)el(150+p*30,624,9,9,pips>=p+1?'#ffb13b':'#ffffff22');
el(320,590,30,30,roar>=100?'#ff6b4a':'#0007');txt(roar>=100?'ROAR':(roar|0)+'%',595,14,'#fff',320);
if(banner>0){box(30,250,300,90,'#10262bee');txt(twist?twist[0]:'NIGHT ONE',288,28,'#ffb13b');txt(twist?twist[1]:'Grab orbs for powers',318,14)}
if(flash>0){X.globalAlpha=flash;X.fillStyle='#fff';X.fillRect(0,88,W,H)}
X.restore()};
const _down=C.onpointerdown;
C.onpointerdown=e=>{if(st!=='play')return _down(e);const p=pos(e);C.setPointerCapture(e.pointerId);
if(roar>=100&&Math.hypot(p.x-320,p.y-590)<40){roar=0;shake=22;flash=.4;say('MEGA MEOW!',180,300,'#ff6b4a');[...rats].forEach(nab);if(boss){boss.hp-=2;if(boss.hp<=0){boss=null;score+=300}}beep(500,.6,'sawtooth',.15);return}
aim=p;drag={x0:p.x,y0:p.y,x:p.x,y:p.y}};
C.onpointermove=e=>{const p=pos(e);aim=p;if(drag)Object.assign(drag,p)};
C.onpointerup=e=>{if(!drag)return;if(e)Object.assign(drag,pos(e));const dx=drag.x0-drag.x,dy=drag.y0-drag.y,l=Math.hypot(dx,dy);drag=null;
if(l<10||st!=='play'||cat.stun>0||pips<1)return;pips--;const v=(260+Math.min(l,90)/90*640)*(1+perks.power*.14);cat.vx=dx/l*v;cat.vy=dy/l*v;burst(cat.x,cat.y,'#fff4d6');beep(240,.12,'sawtooth')};
