// ===== story, plot twists, upgrades, big effects =====
let M={coins:0,total:0,up:{}};try{M=Object.assign(M,JSON.parse(localStorage.pobm||'{}'))}catch(e){}
const save=()=>{try{localStorage.pobm=JSON.stringify(M)}catch(e){}};
const UP=[['reach','Sharp Claws'],['legs','Spring Legs'],['lung','Deep Breath'],['regen','Catnap Energy'],['luck','Lucky Bell'],['long','Magic Collar'],['shock','Thunder Paws'],['purr','Mighty Purr'],['kit','Kitten Squad'],['zap','Static Whiskers'],['life','Extra Life'],['pantry','Big Pantry']];
const HATS=[[600,'CROWN'],[300,'WIZARD HAT'],[150,'SHADES'],[50,'BANDANA']],hat=()=>HATS.find(x=>M.total>=x[0]);
let RUN={seen:{},karma:0,ally:0,spd:1,mult:1},scene=null,foe=null,allies=[],sparks=[],bolts=[],after=[],zoom=0,title2=0,wx=0;
const FORMS={SHADOW:'#8b5cf6',BLAZE:'#ff6b2c',STORM:'#5ff2ff'};
const go=(k,t)=>{RUN.karma+=k;say(t,180,200,k>0?'#c9f27b':'#ff6b4a')};
const newFoe=(type,hp)=>foe={type,hp,max:hp,x:180,y:130,t:0,cd:1,steal:6};
const STORY={
3:['A NOTE UNDER THE DOOR','King Rat writes: “Split the cheese.','Or we take all of it.”',
['SHAKE PAWS','Rat ally joins, −2 cheese',()=>{RUN.ally++;RUN.friend=1;cheese=Math.max(2,cheese-2);boss=null;go(1,'TRUCE')}],
['RIP IT UP','War! Faster rats, 1.5× score',()=>{RUN.spd*=1.15;RUN.mult*=1.5;go(-1,'WAR')}]],
4:['THE MOON CHOOSES YOU','Something wakes inside your paws.','Become…',
['SHADOW CAT','Each pounce blinks you ahead',()=>RUN.form='SHADOW'],['BLAZE CAT','Your pounces burn a trail',()=>RUN.form='BLAZE'],['STORM CAT','Catches call lightning',()=>RUN.form='STORM']],
5:['PLOT TWIST','The stolen cheese feeds','a nest of hungry babies.',
['SHARE','−3 cheese, rats slow down',()=>{cheese=Math.max(2,cheese-3);RUN.spd*=.8;go(1,'KIND HEART')}],
['GUARD IT ALL','+3 cheese, bigger claws',()=>{cheese+=3;perks.reach++;go(-1,'COLD PAWS')}]],
7:['PLOT TWIST','The rats were never the masterminds.','THE CROW planned everything.',
['UNITE','Two rats fight beside you',()=>{RUN.ally+=2;go(1,'ALLIANCE');newFoe('CROW',7)}],
['HUNT ALONE','Full roar, stronger legs',()=>{roar=100;perks.power+=2;go(-1,'LONE HUNTER');newFoe('CROW',7)}]],
9:['THE CLOCK NEVER MOVED','It is still 2:00. You are dreaming.','Your SHADOW does not want you to wake.',
['FIGHT YOURSELF','The final battle',()=>newFoe('SHADOW',10)]]};
const _ng4=newGame,_lv4=level,_up5=update,_dr4=draw,_dn4=C.onpointerdown,_pu5=C.onpointerup,_ar4=addRat,_cat=drawCat;
newGame=function(){RUN={seen:{},karma:0,ally:0,spd:1,mult:1};_ng4();for(const [k] of UP)if(M.up[k])P[k]=M.up[k];perks.reach+=has('reach');perks.power+=has('legs');level();cheese+=2*has('pantry')};
level=function(){_lv4();foe=null;sparks=[];bolts=[];after=[];title2=1.6;if(RUN.friend)boss=null;
allies=Array.from({length:RUN.ally},(_,i)=>({x:120+i*60,y:580,w:i}));
if(night>9&&!RUN.ended)newFoe('SHADOW',10);
if(STORY[night]&&!RUN.seen[night]){RUN.seen[night]=1;scene=STORY[night];st='story';wait=.8}};
addRat=function(){_ar4();rats[rats.length-1].v*=RUN.spd};
drawCat=function(x,y,a,z){const f=FORMS[RUN.form];if(f&&st!=='title'){X.save();X.globalAlpha=.25;el(x,y-z,34+Math.sin(Date.now()/90)*4,34,f);X.restore()}_cat(x,y,a,z);const q=hat();if(!q)return;X.save();X.translate(x,y-z);X.rotate(a);const n=q[1];if(n==='CROWN')poly('#ffd23f',10,-9,26,-13,19,-5,28,0,19,5,26,13,10,9);if(n==='WIZARD HAT'){poly('#5b3fb5',14,-12,14,12,-9,0);el(5,0,2,2,'#ffd23f')}if(n==='SHADES')rr(19,-10,5,20,'#05080f');if(n==='BANDANA')poly('#e0452f',8,-11,8,11,-4,0);X.restore()};
function boom(x,y,n,c){for(let i=0;i<n;i++){const a=R()*T,v=60+R()*320;sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.35+R()*.4,c:c||['#ffd23f','#ff6b4a','#5ff2ff','#ff5fd2'][i%4]})}}
function bolt(x,y,a,b){const p=[[x,y]];for(let i=1;i<6;i++)p.push([x+(a-x)*i/6+R()*26-13,y+(b-y)*i/6+R()*26-13]);p.push([a,b]);bolts.push({p,l:.18})}
update=function(dt){
sparks.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=260*dt;q.l-=dt});sparks=sparks.filter(q=>q.l>0);
bolts.forEach(q=>q.l-=dt);bolts=bolts.filter(q=>q.l>0);zoom*=Math.exp(-7*dt);wx+=dt;title2-=dt;
if((st==='pick'||st==='door')&&R()<dt*3)boom(40+R()*280,100+R()*200,26);
if(st!=='play')return _up5(dt);
const c=cat,n=got,sc=score;
if(RUN.form==='BLAZE')pw.FIRE=Math.max(pw.FIRE||0,.2);
if(night>5)evT-=dt*.6;
_up5(dt);
score+=(score-sc)*(RUN.mult-1);
for(const a of allies){const t=rats[0];if(t){const x=t.x-a.x,y=t.y-a.y,m=Math.hypot(x,y)||1;a.x+=x/m*75*dt;a.y+=y/m*75*dt;a.a=Math.atan2(y,x);if(m<14)nab(t)}}
if(foe){const f=foe;f.t+=dt;f.cd-=dt;f.steal-=dt;const sh=f.type==='SHADOW';f.x=180+Math.sin(f.t*(sh?1.6:1.1))*140;f.y=340+Math.cos(f.t*(sh?2.3:1.9))*210;
const near=Math.hypot(f.x-c.x,f.y-c.y)<42;
if(near&&f.cd<0){if(Math.hypot(c.vx,c.vy)>90){f.hp--;f.cd=.6;boom(f.x,f.y,20);zoom=.07;shake=14;beep(120,.25,'sawtooth',.12);c.vx*=-.6;c.vy*=-.6}else if(sh){c.stun=.8;f.cd=1.5;say('CAUGHT OFF GUARD',c.x,c.y-30,'#c77dff')}}
if(f.steal<0){f.steal=sh?5:6;cheese=Math.max(0,cheese-1);say(f.type+' STOLE CHEESE',180,150,'#ff6b4a')}
if(f.hp<=0){foe=null;score+=1000;cheese+=5;M.coins+=50;save();boom(f.x,f.y,80);shake=25;flash=.6;if(sh){RUN.ended=1;st='end';wait=1.2}else say('CROW DEFEATED!',180,220,'#ffd23f')}}
if(got>n){const k=got-n;M.coins+=k;M.total+=k;save();zoom=Math.min(.08,.02*combo);boom(c.x,c.y,8+Math.min(combo,6)*5);
if(combo>=3||RUN.form==='STORM')for(let i=0;i<2;i++){const t=rats[0];bolt(c.x,c.y,t?t.x:R()*360,t?t.y:100+R()*500);if(t&&RUN.form==='STORM'&&i===0&&R()<.5)nab(t)}}};
C.onpointerup=e=>{const was=pips;_pu5(e);if(st!=='play'||pips>=was)return;zoom=.025;boom(cat.x,cat.y,6,'#fff4d6');
if(RUN.form==='SHADOW'){boom(cat.x,cat.y,18,'#8b5cf6');const a=Math.atan2(cat.vy,cat.vx);cat.x=Math.max(22,Math.min(338,cat.x+Math.cos(a)*65));cat.y=Math.max(100,Math.min(610,cat.y+Math.sin(a)*65))}};
const cost=k=>30*((M.up[k]||0)+1);
draw=function(){
if(st==='shop'){rr(0,0,W,H,'#1a1230');txt('CAT DEN',48,32,'#ffb13b');txt('🐟 '+M.coins+' coins · 1 per rat',76,14);
UP.forEach((u,i)=>{const x=15+i%2*170,y=95+(i/2|0)*72,l=M.up[u[0]]||0;box(x,y,160,64,l?'#2d6b6a':'#33254f');txt(u[1],y+25,15,'#fff',x+80);txt(l>=3?'MAXED':'Lv '+l+'/3 · '+cost(u[0]),y+49,13,l<3&&M.coins>=cost(u[0])?'#ffd23f':'#9b90b5',x+80)});
const q=hat(),nx=HATS.filter(x=>M.total<x[0]).pop();txt((q?'Wearing: '+q[1]:'No hat yet')+(nx?' · next at '+nx[0]+' rats':''),550,13,'#9ed9cf');box(100,570,160,48,'#ff6b4a');txt('BACK',602,22);return}
const z=1+zoom;X.save();X.translate(180,360);X.scale(z,z);X.translate(-180,-360);_dr4();X.restore();X.save();
if(st==='title'){box(100,570,160,44,'#3a2117');txt('CAT DEN · '+M.coins,598,16,'#ffd23f')}
if(st==='play'){
const tier=Math.min(4,night/2|0);
if(tier)for(let i=0;i<tier*14;i++){const x=(h(i,20)*360+wx*(tier===2?40:12))%360,y=80+(h(i,21)*560+wx*(tier===2?520:tier===1?-60:tier===3?70:380))%560,yy=y<80?y+560:y;
if(tier===2)line(x,yy,x-3,yy+14,'#9fd8ff77',1);else if(tier===4)line(x,yy,x-10,yy-22,'#ff5a3caa',2);else el(x,yy,2,2,tier===1?'#ffab40aa':'#ffffffbb')}
for(const a of allies)drawRat({x:a.x,y:a.y,a:a.a||0,w:wx*10+a.w,gold:false,type:'scout'}),el(a.x,a.y-16,4,4,'#c9f27b');
if(foe){const f=foe;if(f.type==='CROW'){const w=Math.sin(f.t*12)*22;poly('#0b0b14',f.x,f.y-8,f.x-48,f.y-w,f.x-8,f.y+12);poly('#0b0b14',f.x,f.y-8,f.x+48,f.y-w,f.x+8,f.y+12);el(f.x,f.y,15,21,'#161625');el(f.x-5,f.y-8,3,3,'#ff3b3b');el(f.x+5,f.y-8,3,3,'#ff3b3b');poly('#e5b52e',f.x-5,f.y-2,f.x+5,f.y-2,f.x,f.y+11)}else{X.globalAlpha=.8;el(f.x,f.y,44,44,'#8b5cf655');_cat(f.x,f.y,Math.atan2(cat.y-f.y,cat.x-f.x),0);el(f.x,f.y,24,24,'#000a');X.globalAlpha=1;el(f.x-7,f.y,4,4,'#ff3b3b');el(f.x+7,f.y,4,4,'#ff3b3b')}box(60,118,240,8,'#000a');rr(60,118,240*f.hp/f.max,8,'#ff3b6b');txt(f.type,140,12,'#ffb3c6')}
if(cheese<3){X.strokeStyle='rgba(255,40,40,'+(.4+.3*Math.sin(wx*8))+')';X.lineWidth=16;X.strokeRect(0,80,W,560)}
if(title2>0&&banner<=1.4){X.globalAlpha=Math.min(1,title2);txt('NIGHT '+night,200,40+Math.max(0,title2-1.2)*90,'#ffd23f');X.globalAlpha=1}}
X.globalCompositeOperation='lighter';for(const q of sparks)line(q.x,q.y,q.x-q.vx*.035,q.y-q.vy*.035,q.c,3);
for(const q of bolts)for(const w of[[8,'#5ff2ff55'],[2,'#ffffff']]){X.strokeStyle=w[1];X.lineWidth=w[0];X.beginPath();q.p.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.stroke()}
X.globalCompositeOperation='source-over';
if(st==='story'){box(16,100,328,500,'#0d0818f5');txt(scene[0],150,23,'#ffb13b');txt(scene[1],195,15);txt(scene[2],217,15);scene.slice(3).forEach((o,i)=>{const y=260+i*108;box(36,y,288,90,['#2d6b6a','#8c3b2e','#4b3a86'][i]);txt(o[0],y+38,21);txt(o[1],y+66,13,'#f3e2bb')})}
if(st==='end'){box(16,160,328,340,'#0d0818f5');const k=RUN.karma,e=k>0?['THE PEACEKEEPER','Cats and rats share the kitchen.']:k<0?['THE MIDNIGHT TYRANT','Every crumb is yours. It is very quiet.']:['THE LONE PAW','You trust no one, and sleep with one eye open.'];
txt('YOU WOKE UP',220,28,'#ffd23f');txt(e[0],285,22,'#c9f27b');txt(e[1],325,13);txt('Score '+(score|0),375,20);txt('Tap for NIGHTMARE MODE',460,16,'#ff6b4a')}
X.restore()};
C.onpointerdown=e=>{const p=pos(e);
if(st==='title'&&p.y>=566&&p.y<620){st='shop';return}
if(st==='shop'){if(p.y>565){st='title';return}const i=((p.y-95)/72|0)*2+(p.x>180?1:0),u=UP[i];if(p.y>95&&u&&(M.up[u[0]]||0)<3&&M.coins>=cost(u[0])){M.coins-=cost(u[0]);M.up[u[0]]=(M.up[u[0]]||0)+1;save();beep(880,.2,'triangle',.1)}return}
if(st==='story'){const i=Math.floor((p.y-260)/108),o=scene[3+i];if(wait>0||!o)return;st='play';o[2]();allies=Array.from({length:RUN.ally},(_,j)=>({x:120+j*60,y:580,w:j}));banner=2.6;flash=.4;boom(180,330,60);beep(330,.4,'sawtooth',.1);return}
if(st==='end'){if(wait<=0)st='play';return}
_dn4(e)};
