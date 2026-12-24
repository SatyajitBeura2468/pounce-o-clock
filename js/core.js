const C=document.getElementById('c'),X=C.getContext('2d'),W=360,H=640,R=Math.random,T=Math.PI*2;
let S=1;function fit(){S=Math.min(document.body.clientWidth/W,document.body.clientHeight/H);const d=devicePixelRatio||1;C.style.width=W*S+'px';C.style.height=H*S+'px';C.width=W*S*d;C.height=H*S*d;X.setTransform(S*d,0,0,S*d,0,0)}onresize=fit;fit();
let st='title',night,score,cheese,got,need,cat,rats,pots,traps,fx=[],drag,spawn,shake=0,combo,perks,offer,best=0,ac,wait=0;
try{best=+localStorage.pob||0}catch(e){}
function beep(f,d=.08,t='square',v=.05){try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function newGame(){night=1;score=0;cheese=8;perks={reach:0,power:0};level()}
function level(){st='play';got=0;need=6+night*2;spawn=.5;rats=[];fx=[];drag=null;combo=0;cat={x:180,y:500,vx:0,vy:0,stun:0,face:-1.57};
pots=[];traps=[];const spots=[[80,200],[280,220],[90,440],[275,430],[180,185]];for(let i=0;i<Math.min(2+night,5);i++)pots.push({x:spots[i][0],y:spots[i][1],r:24,hit:0});
for(let i=0;i<Math.min(night-1,4);i++)traps.push({x:i%2?300:60,y:i<2?330:550})}
const holes=[[30,100],[330,100],[12,330],[348,330],[40,600],[320,600]];
function addRat(){const h=holes[R()*6|0],gold=R()<.1;rats.push({x:h[0],y:h[1],a:0,v:(gold?100:48)+night*7+R()*15,gold,carry:0,w:R()*9})}
function say(t,x,y,c='#fff4d6'){fx.push({t,x,y,l:1,c,vx:0,vy:-40})}
function burst(x,y,c){for(let i=0;i<10;i++)fx.push({x,y,l:.5,c,vx:R()*240-120,vy:R()*240-120})}
function update(dt){
shake*=.85;fx.forEach(f=>{f.x+=f.vx*dt;f.y+=f.vy*dt;f.l-=dt});fx=fx.filter(f=>f.l>0);
if(st!=='play')return;
if(drag)dt*=.3;
spawn-=dt;if(spawn<0&&rats.length<3+night){addRat();spawn=Math.max(.45,1.5-night*.12)}
const c=cat;c.stun-=dt;c.x+=c.vx*dt;c.y+=c.vy*dt;const k=Math.exp(-2.6*dt);c.vx*=k;c.vy*=k;
if(c.x<22||c.x>338){c.vx*=-1;c.x=Math.max(22,Math.min(338,c.x));beep(180)}
if(c.y<100||c.y>610){c.vy*=-1;c.y=Math.max(100,Math.min(610,c.y));beep(180)}
const sp=Math.hypot(c.vx,c.vy);if(sp<60)combo=0;
for(const p of pots){p.hit-=dt;const dx=c.x-p.x,dy=c.y-p.y,d=Math.hypot(dx,dy)||1,m=p.r+18;if(d<m){const nx=dx/d,ny=dy/d,n=c.vx*nx+c.vy*ny;c.x=p.x+nx*m;c.y=p.y+ny*m;if(n<0){c.vx-=2.2*n*nx;c.vy-=2.2*n*ny;p.hit=.15;shake=6;beep(520,.15,'triangle',.1)}}}
traps=traps.filter(t=>{if(sp<130&&Math.hypot(c.x-t.x,c.y-t.y)<24){c.stun=1.4;c.vx=c.vy=0;shake=10;say('SNAP!',t.x,t.y,'#ff6b4a');beep(90,.3,'sawtooth',.1);return false}return true});
rats=rats.filter(r=>{let tx=180,ty=330;if(r.carry){const h=holes.reduce((a,b)=>Math.hypot(b[0]-r.x,b[1]-r.y)<Math.hypot(a[0]-r.x,a[1]-r.y)?b:a);tx=h[0];ty=h[1]}
r.w+=dt*7;let a=Math.atan2(ty-r.y,tx-r.x)+Math.sin(r.w)*.7;const d=Math.hypot(r.x-c.x,r.y-c.y);if(d<70&&sp<60)a=Math.atan2(r.y-c.y,r.x-c.x);r.a=a;
r.x+=Math.cos(a)*r.v*dt;r.y+=Math.sin(a)*r.v*dt;r.x=Math.max(12,Math.min(348,r.x));r.y=Math.max(95,Math.min(615,r.y));
if(d<28+perks.reach*7&&sp>90&&hit(r)){combo++;got++;const pts=(r.gold?50:10)*combo;score+=pts;if(r.carry)cheese++;if(r.gold)cheese++;say((combo>1?'x'+combo+' ':'')+'+'+pts,r.x,r.y,r.gold?'#ffd23f':'#fff4d6');burst(r.x,r.y,r.gold?'#ffd23f':'#c9d6d5');shake=4+combo*2;beep(300+combo*130,.12);return false}
if(!r.carry&&Math.hypot(r.x-180,r.y-330)<24&&cheese>0){r.carry=1;cheese--;beep(140,.2,'sawtooth')}
else if(r.carry&&Math.hypot(r.x-tx,r.y-ty)<16){say('CHEESE GONE',180,290,'#ff6b4a');return false}return true});
if(got>=need){st='perk';wait=.6;offer=[['LONGER PAWS','Catch from farther',()=>perks.reach++],['STRONG LEGS','Faster pounce',()=>perks.power++],['MIDNIGHT SNACK','+3 cheese',()=>cheese+=3]].sort(()=>R()-.5).slice(0,2)}
else if(cheese<=0&&!rats.some(r=>r.carry)){st='over';wait=.8;best=Math.max(best,score);try{localStorage.pob=best}catch(e){}}}
function el(x,y,a,b,c,r=0){X.fillStyle=c;X.beginPath();X.ellipse(x,y,a,b,r,0,T);X.fill()}
function txt(t,y,s,c='#fff4d6',x=180){X.fillStyle=c;X.font='900 '+s+'px "Trebuchet MS",sans-serif';X.textAlign='center';X.fillText(t,x,y)}
function box(x,y,w,h,c){X.fillStyle=c;X.beginPath();X.roundRect(x,y,w,h,14);X.fill()}
function drawRat(r){el(r.x,r.y+7,13,6,'#0004');X.save();X.translate(r.x,r.y);X.rotate(r.a);const c=r.gold?'#ffd23f':'#9fb0b3';X.strokeStyle='#e58f86';X.lineWidth=2;X.beginPath();X.moveTo(-10,0);X.quadraticCurveTo(-20,Math.sin(r.w*2)*9,-27,0);X.stroke();el(0,0,13,8,c);el(10,0,7,6,c);el(7,-7,4,4,'#e58f86');el(7,7,4,4,'#e58f86');el(13,-2,1.5,1.5,'#111');el(13,2,1.5,1.5,'#111');if(r.carry){X.fillStyle='#ffc02e';X.beginPath();X.moveTo(-8,-6);X.lineTo(9,0);X.lineTo(-8,6);X.fill()}X.restore()}
function drawCat(x,y,a,z){el(x,y+14,20-z/4,9-z/8,'#0005');X.save();X.translate(x,y-z);X.rotate(a);X.strokeStyle='#e8762c';X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(-18,0);X.quadraticCurveTo(-35,0,-32,Math.sin(Date.now()/150)*14);X.stroke();el(-3,0,20,14,'#f28c38');for(let i=-12;i<6;i+=8)el(i,0,2,11,'#c85f1d');for(const s of[-1,1]){el(12,s*11,6,5,'#fff0da');X.fillStyle='#e8762c';X.beginPath();X.moveTo(11,s*9);X.lineTo(17,s*19);X.lineTo(23,s*7);X.fill()}el(17,0,13,12,'#f28c38');el(25,0,6,7,'#fff0da');for(const s of[-1,1]){el(21,s*5,3.5,3,'#d8ff5e');el(22,s*5,1,2.5,'#111')}el(29,0,2,2.5,'#c0392b');X.restore()}
function draw(){X.save();X.fillStyle='#10262b';X.fillRect(0,0,W,H);X.translate((R()-.5)*shake,(R()-.5)*shake);
floor();
el(180,330,120,120,'#fff4d60a');
if(st==='title'){txt('POUNCE',190,62);txt('O’CLOCK',248,54,'#ffb13b');txt('by Beura Labs',278,16,'#9ed9cf');drawCat(180,370,-1.57,0);txt('Drag back. Let go. Catch thieves.',460,17);box(90,490,180,56,'#ff6b4a');txt('PLAY',527,24);txt('Best: '+best,580,14,'#9ed9cf');X.restore();return}
for(const h of holes)el(h[0],h[1],17,14,'#050d0f');
el(180,342,30,14,'#0005');el(180,332,30,22,'#e9e2d0');for(let i=0;i<Math.min(cheese,10);i++){const x=164+i%4*11,y=322+(i/4|0)*9;X.fillStyle='#ffc02e';X.fillRect(x,y,9,8);el(x+4,y+4,1.5,1.5,'#b9800b')}
for(const t of traps){box(t.x-17,t.y-12,34,24,'#b98552');X.strokeStyle='#d9e2e3';X.lineWidth=3;X.strokeRect(t.x-11,t.y-8,22,16)}
rats.forEach(drawRat);
for(const p of pots){const b=p.hit>0?4:0;el(p.x+5,p.y+10,p.r+4,p.r*.7,'#0005');el(p.x,p.y,p.r+b,p.r+b,'#8c3b2e');el(p.x,p.y-12,p.r+b,p.r*.8+b,'#d45d43');el(p.x,p.y-12,p.r*.7,p.r*.5,'#6e2a20')}
const c=cat,sp=Math.hypot(c.vx,c.vy);if(sp>20)c.face=Math.atan2(c.vy,c.vx);drawCat(c.x,c.y,c.face,Math.min(22,sp/30));
if(c.stun>0)txt('dazed…',c.y-30,14,'#ff6b4a',c.x);
if(drag){const dx=drag.x0-drag.x,dy=drag.y0-drag.y,m=Math.min(1,Math.hypot(dx,dy)/110),a=Math.atan2(dy,dx);c.face=a;for(let i=1;i<9;i++)el(c.x+Math.cos(a)*i*16*(m+.2),c.y+Math.sin(a)*i*16*(m+.2),5-i*.4,5-i*.4,m>.85?'#ff6b4a':'#fff4d6')}
for(const f of fx)f.t?pop(f):el(f.x,f.y,3,3,f.c);
X.fillStyle='#10262b';X.fillRect(-9,-9,378,88);txt('NIGHT '+night,30,20,'#ffb13b',60);txt('Rats '+got+'/'+need,30,18,'#fff4d6',180);txt('Cheese '+cheese,30,18,cheese<3?'#ff6b4a':'#ffc02e',300);box(20,48,320,10,'#21494f');box(20,48,Math.max(12,320*got/need),10,'#9ed9cf');
if(st==='perk'){box(30,180,300,290,'#10262bf2');txt('NIGHT CLEARED',230,28,'#ffb13b');txt('Pick one perk',258,15);offer.forEach((o,i)=>{box(50,280+i*90,260,74,'#2d6b6a');txt(o[0],312+i*90,20);txt(o[1],336+i*90,14,'#cdeee8')})}
if(st==='over'){box(30,200,300,250,'#10262bf2');txt('RATS WIN',255,38,'#ff6b4a');txt('Score '+score,300,24);txt('Night '+night+' · Best '+best,328,15,'#9ed9cf');box(90,360,180,56,'#ff6b4a');txt('REVENGE',396,22)}
X.restore()}
function pos(e){const b=C.getBoundingClientRect();return{x:(e.clientX-b.left)/S,y:(e.clientY-b.top)/S}}
C.onpointerdown=e=>{const p=pos(e);C.setPointerCapture(e.pointerId);
if(st==='title'){if(p.y>470&&p.y<565)newGame()}
else if(st==='over'){if(wait<=0&&p.y>350&&p.y<430)newGame()}
else if(st==='perk'){const i=Math.floor((p.y-280)/90);if(wait<=0&&offer[i]){offer[i][2]();night++;cheese+=2;level()}}
else if(cat.stun<=0&&Math.hypot(cat.vx,cat.vy)<90)drag={x0:p.x,y0:p.y,x:p.x,y:p.y}};
C.onpointermove=e=>{if(drag)Object.assign(drag,pos(e))};
C.onpointerup=()=>{if(!drag)return;const dx=drag.x0-drag.x,dy=drag.y0-drag.y,l=Math.hypot(dx,dy);drag=null;if(l<12)return;const v=Math.min(l,110)*(8+perks.power*1.3);cat.vx=dx/l*v;cat.vy=dy/l*v;combo=0;beep(240,.15,'sawtooth')};
C.onpointercancel=()=>drag=null;
