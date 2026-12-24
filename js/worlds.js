// ===== detailed worlds, clever rats, juice =====
const h=(i,m)=>Math.abs(Math.sin(i*127.1+m)*43758)%1;
function rr(x,y,w,ht,c){X.fillStyle=c;X.fillRect(x,y,w,ht)}
function ring(x,y,r,c,w=2){X.strokeStyle=c;X.lineWidth=w;X.beginPath();X.arc(x,y,r,0,T);X.stroke()}
const MEM={'KITCHEN':'Grandma’s kitchen still smells of cardamom.','NAP ROOM':'The afternoon nap nobody wanted to end.','LIBRARY':'You once fell asleep on page 42.','BATHROOM':'Splash fights and the lost soap.','GARAGE':'Dad’s scooter that never started.','ATTIC':'A trunk full of faded photographs.','PINBALL DEN':'All your pocket money, gone by noon.','MIRROR HALL':'The fair where you lost your way.','GARDEN':'First rain. Muddy little paws.','PORTAL LAB':'A dream you can’t quite explain.'};
let prints=[],rings=[],conf=[],peels=[],freeze=0,mission=0,lost=false,done=false,mt=0,step=0,muted=false,pt=0;
function floor(){const n=room[0],t=Date.now()/1000;rr(0,80,W,560,room[2]);
const tiles=(s,c)=>{for(let y=80;y<H;y+=s)for(let x=0;x<W;x+=s)if((x+y-80)/s%2)rr(x,y,s,s,c)};
const planks=c=>{for(let i=0;i<16;i++){rr(0,80+i*36,W,2,c);rr(h(i,1)*340,82+i*36,2,34,c);el(h(i,2)*360,98+i*36,5,2,c)}};
if(n==='KITCHEN'){tiles(45,'#9c5a3c');box(95,265,170,135,'#d9b36c');box(105,275,150,115,'#a8433a');X.save();X.globalAlpha=.12;poly('#fff4c2',220,80,330,80,230,640,60,640);X.restore();for(let i=0;i<5;i++){const x=45+i*68;el(x,96,17,11,'#2b2b2b');rr(x+12,93,20,5,'#2b2b2b')}}
else if(n==='NAP ROOM'){planks('#3a2d4a');for(const [r,c] of [[130,'#c98ba6'],[100,'#e8c39e'],[70,'#8fb8b0'],[40,'#c98ba6']])el(180,335,r,r*.85,c+'aa');for(const [x,y] of [[40,130],[310,520],[60,560]]){box(x-32,y-18,64,38,'#f1e3f5');box(x-24,y-11,48,24,'#d8c2e6')}for(let i=0;i<3;i++)txt('z',150+i*22-t*6%20,160-i*18,14+i*5,'#fff8',250+i*20)}
else if(n==='LIBRARY'){planks('#3b2418');for(let i=0;i<30;i++){const c=['#b5523b','#d8a447','#4f7d6a','#5b6aa0'][i%4],y=90+i%15*36,x=i<15?0:W-18;rr(x,y,18,32,'#24140c');rr(x+3,y+3+h(i,3)*6,12,26-h(i,3)*6,c)}el(180,330,110,90,'#ffd97a18')}
else if(n==='BATHROOM'){tiles(24,'#3f7f9a');box(230,85,125,62,'#e9f4f5');el(292,116,52,22,'#8fd3ff');el(70,520,46,30,'#8fd3ff66');el(275,115,10,8,'#ffd23f');el(283,108,6,6,'#ffd23f');for(let i=0;i<14;i++)ring(h(i,4)*360,640-(t*25+i*80)%550,3+h(i,5)*7,'#ffffff77',1)}
else if(n==='GARAGE'){for(let i=0;i<150;i++)el(h(i,6)*360,80+h(i,7)*560,1.5,1.5,'#ffffff22');for(const [x,y] of [[90,250],[260,500],[200,140]]){el(x,y,32,17,'#0006');el(x+14,y+8,14,8,'#0006')}for(let i=0;i<18;i++)poly('#e5b52e',i*24,80,i*24+12,80,i*24,96,i*24-12,96);for(const y of[400,430]){ring(8,y,24,'#151515',11)}rr(330,150,18,100,'#a33')}
else if(n==='ATTIC'){planks('#17120e');for(const [x,y] of [[30,130],[318,240],[40,520]]){box(x-28,y-24,56,48,'#7a5c3e');rr(x-4,y-24,8,48,'#c2a878')}for(const [x,d] of [[0,1],[360,-1]])for(let r=20;r<90;r+=18){ring(x,80,r,'#ffffff22',1);line(x,80,x+d*r,80+90-r,'#ffffff22',1)}el(180+Math.sin(t*3)*60,200+Math.cos(t*4)*30,4,2,'#ddd')}
else if(n==='PINBALL DEN'){for(let x=0;x<=360;x+=40)line(x,80,x,640,'#ff5fd233',2);for(let y=80;y<=640;y+=40)line(0,y,360,y,'#5ff2ff33',2);for(let i=1;i<5;i++)ring(180,335,i*34+Math.sin(t*3+i)*5,['#ffd23f','#5ff2ff'][i%2]+'66',4);for(let i=0;i<24;i++)el(i%2?8:352,95+i*22,4,4,(i+(t*6|0))%3?'#552244':'#ffd23f')}
else if(n==='MIRROR HALL'){for(let y=80;y<680;y+=50)for(let x=0;x<400;x+=50)poly('#c7dcdc44',x,y-25,x+25,y,x,y+25,x-25,y);for(const y of[150,330,500])for(const x of[6,354]){el(x,y,20,48,'#c9a24a');el(x,y,14,40,'#cfefff');line(x-6,y-22,x+7,y-34,'#fff',3)}}
else if(n==='GARDEN'){for(let i=0;i<110;i++){const x=h(i,8)*360,y=85+h(i,9)*550;line(x,y,x+Math.sin(t+i)*3,y-9,'#6fae4f',2)}for(let i=0;i<7;i++)el(180+Math.sin(i)*30,110+i*82,27,19,'#a8a18f');for(let i=0;i<18;i++){const x=(i%2?18:310)+h(i,10)*32,y=95+i*30;for(let a=0;a<5;a++)el(x+Math.cos(a*1.26)*6,y+Math.sin(a*1.26)*6,4,4,['#ff8fb1','#fff1a8','#c9a4ff'][i%3]);el(x,y,3,3,'#f5a623')}for(let i=0;i<9;i++)el(h(i,11)*360+Math.sin(t+i)*18,120+h(i,12)*480+Math.cos(t*.8+i)*14,2.5,2.5,'#f7ff8a')}
else{for(let y=80;y<660;y+=42)for(let x=0;x<400;x+=48){const cx=x+(y/42%2)*24;ring(cx,y,23,'#5f6bff33',1)}for(const x of[10,350]){line(x,90,x,630,'#3ee6c466',9);for(let i=0;i<6;i++)el(x,640-(t*90+i*95)%550,4,9,'#b6fff0')}for(let i=0;i<14;i++){const a=t*.5+i;el(180+Math.cos(a)*(40+i*9),335+Math.sin(a)*(30+i*8),2,2,'#fff')}}
for(const p of prints){const c='rgba(255,244,214,'+Math.max(0,p.l*.18)+')';el(p.x,p.y,6,5,c);for(let i=-1;i<2;i++)el(p.x+i*6,p.y-8,2.5,2.5,c)}
for(const p of peels){el(p.x,p.y,11,5,'#ffe25a',.6);el(p.x,p.y,11,5,'#ffd23f',-.6);el(p.x,p.y,3,3,'#8a6b10')}}
// rat personalities
const _ar=addRat;addRat=function(){_ar();const r=rats[rats.length-1],L=['scout','sneak','trick','tank'].slice(0,Math.min(4,night));if(R()<.25+night*.08)r.type=L[R()*L.length|0];if(r.type==='scout')r.v*=1.35;if(r.type==='tank'){r.v*=.65;r.hp=2}r.cd=0};
function hit(r){if(!(r.hp>1))return true;if(r.cd>0)return false;r.hp--;r.cd=.5;cat.vx*=-.6;cat.vy*=-.6;shake=9;say('CLANK!',r.x,r.y,'#cfd8dc');beep(150,.15,'square',.08);return false}
const _rat=drawRat;drawRat=function(r){X.save();X.translate(r.x,r.y);const s=r.type==='tank'?1.45:r.type==='scout'?.85:1;X.scale(s,s);X.translate(-r.x,-r.y);if(r.type==='sneak'&&st==='play'&&Math.hypot(r.x-cat.x,r.y-cat.y)>90)X.globalAlpha=.22;_rat(r);
if(r.type==='tank'&&r.hp>1){el(r.x,r.y,9,9,'#c5cfd3');el(r.x,r.y,4,4,'#7d8b91')}if(r.type==='scout'){el(r.x,r.y,4,8,'#ff5a3c')}if(r.type==='trick')el(r.x-3,r.y,7,3,'#ffe25a');X.restore()};
const SC=[[0,4,7,12],[0,3,7,10],[0,2,3,7],[0,4,9,11],[0,3,5,6],[0,1,5,7],[0,4,7,9],[0,2,6,8],[0,4,7,11],[0,5,6,11]];
const _bp=beep;beep=function(...a){if(!muted)_bp(...a)};
const _lv3=level,_up3=update,_dr3=draw,_dn3=C.onpointerdown,_up4=C.onpointerup;
level=function(){_lv3();prints=[];rings=[];peels=[];conf=[];mission=R()<.5?0:1;lost=done=false;freeze=0};
update=function(dt){conf.forEach(q=>{q.y+=q.v*dt;q.x+=Math.sin(q.y/20)});
if(st!=='play')return _up3(dt);
if(freeze>0){freeze-=dt;return}
const c=cat,n=got,ch=cheese,sp=Math.hypot(c.vx,c.vy);
if(need-got===1&&sp>150&&rats.some(r=>Math.hypot(r.x-c.x,r.y-c.y)<90))dt*=.45;
for(const r of rats){r.cd-=dt;const dx=r.x-c.x,dy=r.y-c.y,d=Math.hypot(dx,dy)||1;
if(r.type==='scout'&&sp>200&&d<95&&r.cd<=0){const s=c.vx*dy-c.vy*dx>0?1:-1;r.x+=-c.vy/sp*40*s;r.y+=c.vx/sp*40*s;r.cd=2;say('!',r.x,r.y-10)}
if(drag&&night>1){const ax=drag.x0-drag.x,ay=drag.y0-drag.y,l=Math.hypot(ax,ay)||1,side=(ax*dy-ay*dx)/l;if(Math.abs(side)<35&&ax*dx+ay*dy>0){const s=side>0?1:-1;r.x+=-ay/l*s*55*dt;r.y+=ax/l*s*55*dt}}
if(r.type==='trick'&&R()<dt*.25&&peels.length<4)peels.push({x:r.x,y:r.y})}
peels=peels.filter(p=>{if(sp>90&&Math.hypot(p.x-c.x,p.y-c.y)<20){const a=R()*T;c.vx=Math.cos(a)*sp;c.vy=Math.sin(a)*sp;say('SLIP!',p.x,p.y,'#ffe25a');return false}return true});
pt-=dt;if(sp>80&&pt<0){pt=.07;prints.push({x:c.x,y:c.y,l:2.5})}
prints.forEach(p=>p.l-=dt);prints=prints.filter(p=>p.l>0);rings.forEach(q=>q.l-=dt);rings=rings.filter(q=>q.l>0);
mt-=dt;if(mt<0){mt=.34;const i=Math.max(0,RM.indexOf(room));beep(196*Math.pow(2,(SC[i][[0,1,2,3,2,1][step++%6]]+i%5)/12),.3,'triangle',.018)}
_up3(dt);
if(got>n){freeze=.05;rings.push({x:c.x,y:c.y,l:.4});if(combo>1)say(['NICE!','PURRFECT!','FELINE FRENZY!','LEGENDARY!'][Math.min(combo-2,3)],180,210,'#ffd23f')}
if(cheese<ch)lost=true;
if(mission===0&&!done&&combo>=3){done=true;cheese+=2;score+=100;say('BONUS! +2 CHEESE',180,260,'#c9f27b')}
if(st==='pick'){if(mission===1&&!lost){cheese+=2;score+=100;done=true}conf=Array.from({length:60},(_,i)=>({x:R()*360,y:-R()*300,v:90+R()*140,c:['#ffd23f','#ff6b8a','#9ed9cf','#c9f27b'][i%4]}))}};
draw=function(){_dr3();X.save();
if(st==='play'){for(const q of rings)ring(q.x,q.y,(.4-q.l)*170+15,'#fff4d6',q.l*14);
txt((done?'✓ ':'★ ')+(mission?'BONUS: lose no cheese':'BONUS: 3 catches in one pounce'),104,11,done?'#c9f27b':'#fff4d6',270);
if(banner>0){box(20,348,320,34,'#000b');txt(MEM[room[0]],370,12,'#ffe9b0')}
el(34,590,17,17,'#0008');txt(muted?'✕':'♪',596,18,'#fff',34)}
for(const q of conf)if(q.y>0&&q.y<640)rr(q.x,q.y,5,9,q.c);X.restore()};
C.onpointerdown=e=>{const p=pos(e);if(st==='play'&&Math.hypot(p.x-34,p.y-590)<24){muted=!muted;return}_dn3(e)};
C.onpointerup=e=>{const was=pips;_up4(e);if(st!=='play'||pips>=was)return;
const c=cat,sp=Math.hypot(c.vx,c.vy),a=Math.atan2(c.vy,c.vx);let best=.17,to=a;for(const r of rats){const b=Math.atan2(r.y-c.y,r.x-c.x),d=Math.abs(Math.atan2(Math.sin(b-a),Math.cos(b-a)));if(d<best){best=d;to=b}}c.vx=Math.cos(to)*sp;c.vy=Math.sin(to)*sp};
