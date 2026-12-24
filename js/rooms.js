// ===== perks, rooms, live events, intro =====
const PK=[['reach','LONG PAWS','Catch from farther'],['legs','ROCKET LEGS','Much faster pounce'],['lung','BIG LUNGS','+1 stored pounce'],['regen','QUICK BREATH','Pounces recharge faster'],['luck','LUCKY WHISKERS','More power orbs'],['long','LASTING MAGIC','Powers last longer'],['bounce','POT BOMB','Pot bounces catch nearby rats'],['shock','HEAVY LANDING','Stopping sends a shockwave'],['aura','STATIC FUR','Rats near you crawl'],['greed','GREEDY CAT','Triple score, lose 3 cheese'],['iron','IRON PAWS','Traps break for points'],['kit','KITTEN BUDDY','A kitten hunts with you'],['farm','CHEESE FARM','+1 cheese every 12s'],['purr','LOUD PURR','Roar fills on its own'],['calm','SLEEPY SONG','All rats 20% slower'],['life','NINTH LIFE','Survive losing all cheese'],['zap','CHAIN ZAP','Catches can zap another rat'],['slide','SOCK PAWS','Slide much farther']];
const RM=[['KITCHEN','Easy does it','#1d4249','#21494f',1,0],['NAP ROOM','Simple: sleepy rats','#4a3a5c','#534266',1,0,{slow:.6}],['LIBRARY','Hard: maze of books','#4d3426','#573c2d',5,0],['BATHROOM','Slippery tiles','#2b5d73','#326a82',2,0,{tw:1}],['GARAGE','Hard: traps, 2x score','#3b3d40','#44474a',2,6,{mult:2}],['ATTIC','Scary: lights out','#2a2420','#322b26',3,2,{tw:0}],['PINBALL DEN','Fun: wild bumpers','#5c1f4a','#6a2556',5,0,{bump:1}],['MIRROR HALL','Confusing: aim flips','#3c5a5a','#8aa5a5',2,0,{mirror:1}],['GARDEN','Busy: wind and swarms','#2f5d2a','#376a31',3,1,{tw:4}],['PORTAL LAB','Weird: warp holes','#1b1b45','#23235a',2,2,{portal:1}]];
const EV=['CHEESE RAIN','EARTHQUAKE','GOLD RUSH','TIME CRAWL','SLANTED FLOOR','FREE ROAR'];
let P={},room=RM[0],cards=[],doors=[],ev=null,evT=12,farm=12,kits=[],wasFast=false,it=0,warp=0;
const has=k=>P[k]||0,opt=()=>room[6]||{};
const shuffle=a=>[...a].sort(()=>R()-.5);
const _new=newGame,_lv=level,_up=update,_dr=draw,_dn=C.onpointerdown,_pu=C.onpointerup;
newGame=function(){P={};room=RM[0];_new()};
level=function(){_lv();const o=opt();twist=o.tw!=null?TW[o.tw]:null;dog=twist&&twist[0]==='GUARD DOG'||(night>4&&R()<.3)?{x:-60,y:400,d:1}:null;
const spots=shuffle([[80,190],[280,190],[180,200],[90,440],[270,440],[180,480],[60,320],[300,320],[180,570]]);
pots=spots.slice(0,room[4]).map(s=>({x:s[0],y:s[1],r:o.bump?20:24,hit:0}));
traps=spots.slice(room[4],room[4]+room[5]).map(s=>({x:s[0],y:s[1]}));
if(has('greed'))cheese=Math.max(3,cheese);
kits=Array.from({length:has('kit')},(_,i)=>({x:60+i*40,y:560}));ev=null;evT=9;farm=12;banner=3};
update=function(dt){
if(st==='intro'){it+=dt;if(it>4.5)st='title';return}
if(st!=='play')return _up(dt);
const c=cat,o=opt(),d=dt*(drag?.35:1),sc=score,n=got,p0=pips,o0=orbT;
const vs=rats.map(r=>[r,r.v]);let k=1;
if(o.slow)k*=o.slow;if(has('calm'))k*=Math.pow(.8,has('calm'));if(ev&&ev.n==='TIME CRAWL')k*=.35;
rats.forEach(r=>{r.v*=k;if(has('aura')&&Math.hypot(r.x-c.x,r.y-c.y)<90)r.v*=.4});
_up(dt);vs.forEach(a=>a[0].v=a[1]);
for(const key in pw)if(pw[key]>0&&has('long'))pw[key]+=d*.3*has('long');
pips=Math.min(3+has('lung'),p0+dt*(1.6+has('regen')));
orbT-=d*has('luck');
if(st==='over'&&has('life')){P.life--;st='play';cheese=4;say('NINTH LIFE!',180,300,'#c9f27b');flash=.4}
if(st==='perk'){st='pick';wait=.7;cards=shuffle(PK).slice(0,3);return}
if(st!=='play')return;
const sp=Math.hypot(c.vx,c.vy),near=(x,y,m)=>[...rats].forEach(r=>{if(Math.hypot(r.x-x,r.y-y)<m)nab(r)});
if(has('slide')){const g=Math.exp(.8*has('slide')*d);c.vx*=g;c.vy*=g}
if(has('bounce')&&pots.some(p=>p.hit>.13))near(c.x,c.y,60+25*has('bounce'));
if(sp>150)wasFast=true;else if(sp<70&&wasFast){wasFast=false;if(has('shock')){near(c.x,c.y,40+30*has('shock'));burst(c.x,c.y,'#fff');shake=9}}
if(has('iron'))traps=traps.filter(t=>{if(Math.hypot(c.x-t.x,c.y-t.y)<28){score+=40;say('+40',t.x,t.y);return false}return true});
if(o.bump)pots.forEach(p=>{if(p.hit>.13){c.vx*=1.06;c.vy*=1.06;score+=2}});
warp-=d;if(o.portal&&warp<0){const A=[60,150],B=[300,560];for(const [f,t] of [[A,B],[B,A]])if(Math.hypot(c.x-f[0],c.y-f[1])<28){c.x=t[0];c.y=t[1];warp=.8;burst(c.x,c.y,'#c77dff');beep(800,.2,'sine',.1);break}}
for(const q of kits){const t=rats[0];if(t){const x=t.x-q.x,y=t.y-q.y,m=Math.hypot(x,y)||1;q.x+=x/m*60*d;q.y+=y/m*60*d;if(m<14)nab(t)}}
if(got>n&&has('zap')&&R()<.3*has('zap')&&rats[0]){say('ZAP!',rats[0].x,rats[0].y,'#8fd3ff');nab(rats[0])}
if(has('farm')){farm-=d;if(farm<0){farm=12;cheese+=has('farm');say('+CHEESE',180,300,'#ffd23f')}}
if(has('purr'))roar=Math.min(100,roar+d*5*has('purr'));
evT-=d;if(ev){ev.l-=d;const e=ev.n;
if(e==='CHEESE RAIN'){ev.a-=d;if(ev.a<0){ev.a=1.2;cheese++}}
if(e==='EARTHQUAKE'){shake=7;rats.forEach(r=>{r.x+=(R()-.5)*8;r.y+=(R()-.5)*8})}
if(e==='GOLD RUSH')rats.forEach(r=>{if(!r.gold){r.gold=true;r.v*=1.2}});
if(e==='SLANTED FLOOR'){c.x+=60*d;rats.forEach(r=>r.x+=30*d)}
if(ev.l<0){ev=null;evT=10+R()*7}}
else if(evT<0){ev={n:EV[R()*EV.length|0],l:6,a:0};if(ev.n==='FREE ROAR')roar=100;say(ev.n+'!',180,230,'#ffb13b');beep(440,.4,'triangle',.12)}
const mult=(o.mult||1)*Math.pow(3,has('greed'));score+=(score-sc)*(mult-1)};
function pick(i){const q=cards[i],k=q[0];P[k]=has(k)+1;if(k==='reach')perks.reach++;if(k==='legs')perks.power+=2;if(k==='greed')cheese=Math.max(1,cheese-3);
doors=shuffle(RM.filter(r=>r!==room)).slice(0,2);st='door';wait=.4;beep(700,.2,'triangle',.1)}
draw=function(){
if(st==='gate'||st==='intro'){X.fillStyle='#05090c';X.fillRect(0,0,W,H);
if(st==='gate'){txt('BEURA LABS',310,30,'#ffb13b');txt('tap to wake the cat',350,16,'#9ed9cf');return}
const t=it;if(t>.4){const open=Math.min(1,(t-.4)*3)*(t>1.3&&t<1.45?.1:1);for(const x of[140,220]){el(x,250,26,18*open,'#d8ff5e');el(x,250,5,16*open,'#111')}}
if(t>1.6)for(let i=0;i<7;i++){const x=(t-1.6)*260-i*55-20;drawRat({x,y:430+Math.sin(i*3)*30,a:0,w:t*14+i,carry:1})}
[...'POUNCE'].forEach((ch,i)=>{const a=t-2.3-i*.12;if(a>0)txt(ch,130+Math.max(0,.25-a)*-400,62,'#fff4d6',80+i*40)});
if(t>3.2)txt('O’CLOCK',185+Math.max(0,3.45-t)*500,54,'#ffb13b');
if(t>3.6){drawCat((t-3.6)*500-40,330,0,Math.sin(Math.min(1,(t-3.6)*1.4)*3.14)*60);txt('by Beura Labs',560,18,'#9ed9cf')}return}
X.save();_dr();X.restore();X.save();
if(st==='play'){

if(opt().portal)for(const q of[[60,150],[300,560]]){el(q[0],q[1],26,26,'#c77dff66');el(q[0],q[1],14,14,'#1b1b45')}
for(const q of kits){X.save();X.translate(q.x,q.y);X.scale(.5,.5);drawCat(0,0,rats[0]?Math.atan2(rats[0].y-q.y,rats[0].x-q.x):0,0);X.restore()}
for(let p=3;p<3+has('lung');p++)el(150+p*30,624,9,9,pips>=p+1?'#ffb13b':'#ffffff22');
txt(room[0]+(ev?' · '+ev.n:''),74,12,'#fff4d6');if(banner>0){box(30,250,300,90,'#10262b');txt(room[0],288,28,'#ffb13b');txt(room[1],318,14)}}
if(st==='pick'||st==='door'){box(20,110,320,460,'#10262bf5');const list=st==='pick'?cards:doors;txt(st==='pick'?'CHOOSE A PERK':'CHOOSE A DOOR',155,26,'#ffb13b');
list.forEach((q,i)=>{const y=180+i*110;box(40,y,280,94,st==='pick'?'#2d6b6a':q[2]);txt(st==='pick'?q[1]+(has(q[0])?' +'+has(q[0]):''):q[0],y+40,20);txt(st==='pick'?q[2]:q[1],y+68,14,'#e6fbf7')})}
X.restore()};
C.onpointerdown=e=>{const p=pos(e);
if(st==='gate'){st='intro';it=0;[220,277,330,440,554].forEach((f,i)=>setTimeout(()=>beep(f,.35,'triangle',.1),2300+i*170));return}
if(st==='intro'){st='title';return}
if(st==='pick'||st==='door'){const i=Math.floor((p.y-180)/110),l=st==='pick'?cards:doors;if(wait>0||!l[i])return;if(st==='pick')pick(i);else{room=doors[i];night++;cheese+=2;level()}return}
_dn(e)};
C.onpointerup=e=>{if(e&&drag&&st==='play'&&opt().mirror){const b=C.getBoundingClientRect();e={clientX:2*(drag.x0*S+b.left)-e.clientX,clientY:e.clientY}}_pu(e)};
st='gate';
