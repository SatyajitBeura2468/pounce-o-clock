// ===== lettering and cinematic intro =====
if(document.fonts)['400 30px Bangers','600 14px Fredoka','700 20px Caveat','400 30px Creepster'].forEach(f=>document.fonts.load(f).catch(()=>{}));
txt=function(t,y,s,c='#fff4d6',x=180){t=String(t);
const hand=Object.values(MEM).includes(t)||(scene&&(t===scene[1]||t===scene[2])),evil=/PLOT TWIST|CLOCK NEVER|^CROW$|^SHADOW$|MOON CHOOSES/.test(t),big=s>=18;
X.textAlign='center';X.lineJoin='round';
X.font=hand?'700 '+(s+6)+'px Caveat,cursive':evil?(s+5)+'px Creepster,fantasy':big?(s+3)+'px Bangers,Impact,fantasy':'600 '+s+'px Fredoka,"Trebuchet MS",sans-serif';
if((big||evil)&&c!=='#3a2117'){X.strokeStyle='#1a0b12';X.lineWidth=Math.max(3,s/6);X.strokeText(t,x+2,y+2,340)}
X.fillStyle=c;X.fillText(t,x,y,340)};
function star(x,y,r,c,a){X.fillStyle=c;X.beginPath();for(let i=0;i<24;i++){const q=i*T/24+a,m=i%2?r*.62:r;X.lineTo(x+Math.cos(q)*m,y+Math.sin(q)*m*.55)}X.fill()}
function pop(f){const age=Math.max(0,1-f.l),loud=/!|\+CHEESE/.test(f.t),k=age<.14?2.3-age*9.3:1,s=loud?30:20;
X.save();X.font=s+'px Bangers,Impact';const w=(X.measureText(f.t)||{}).width||100;
X.translate(Math.max(w/2+8,Math.min(352-w/2,f.x)),f.y);X.rotate(Math.sin(f.x*7+f.t.length)*.16);X.scale(k,k);X.globalAlpha=Math.min(1,f.l*3);
if(loud){star(0,-s*.35,w*.68+10,'#ff3b6bdd',age*2);star(0,-s*.35,w*.55+6,'#3a1155ee',-age*2)}
txt(f.t,0,s,loud?['#ffd23f','#5ff2ff','#c9f27b'][f.t.length%3]:f.c,0);X.restore()}
// cinematic intro: the heist
const CUE=[[.2,55,2,'sine'],...[0,1,2,3,4,5,6,7].map(i=>[1.6+i*.34,[196,233,262,233][i%4],.11,'triangle']),[4.3,370,.18,'square'],[4.5,494,.25,'square'],[5.5,49,1.6,'sawtooth'],[6.5,880,.12,'sine'],[6.9,220,.5,'sawtooth'],[7.9,1200,.1,'square'],[8,900,.1,'square'],[8.1,600,.2,'square'],...[0,1,2,3,4,5].map(i=>[8.4+i*.13,110+i*12,.14,'triangle']),[9.3,392,.9,'triangle'],[9.3,494,.9,'triangle'],[9.45,587,1.1,'triangle']];
const cl=v=>Math.max(0,Math.min(1,v)),ease=v=>(v=cl(v))*v*(3-2*v);
function lg(x,y,a,b,...c){const g=X.createLinearGradient&&X.createLinearGradient(x,y,a,b);if(!g)return c[0];c.forEach((v,i)=>g.addColorStop(i/(c.length-1),v));return g}
function glow(x,y,r,c){const g=X.createRadialGradient&&X.createRadialGradient(x,y,0,x,y,r);if(!g)return;g.addColorStop(0,c);g.addColorStop(1,'#0000');X.fillStyle=g;X.fillRect(x-r,y-r,r*2,r*2)}
function curve(c,x,y,...s){X.fillStyle=c;X.beginPath();X.moveTo(x,y);for(const q of s)X.quadraticCurveTo(...q);X.fill()}
function type(t,y,from,to,c='#f7ecd2'){if(it<from||it>to)return;X.save();X.globalAlpha=cl((to-it)*3);X.font='700 32px Caveat,cursive';X.textAlign='center';X.fillStyle=c;X.shadowColor='#000';X.shadowBlur=8;X.fillText(t.slice(0,(it-from)*24|0),180,y,330);X.restore()}
function mouse(x,y,s,f,t){X.save();X.translate(x,y);X.scale(s*f,s);el(0,13,24,4,'#0007');X.strokeStyle='#c9787a';X.lineWidth=2.5;X.beginPath();X.moveTo(-18,4);X.quadraticCurveTo(-36,12+Math.sin(t*6)*5,-46,-6);X.stroke();
for(let i=0;i<4;i++)line(-12+i*8,6,-12+i*8+Math.sin(t*16+i*2)*5,13,'#4c5a66',3);
curve(lg(0,-16,0,10,'#8d9daa','#3d4854'),-20,6,[-18,-18,4,-13],[18,-9,30,3],[16,10,-20,6]);el(8,-12,7,8,'#8d9daa');el(8,-12,4,5,'#d98f92');el(19,-2,2.2,2.2,'#ff5a4f');glow(19,-2,9,'#ff5a4f88');el(30,3,2.5,2.5,'#d98f92');X.restore()}
function wheel(x,y,r){X.save();X.translate(x,y);X.rotate(r);glow(0,0,60,'#ffd23f55');curve('#d99a12',-30,4,[0,22,30,4],[30,14,30,14],[0,32,-30,14]);curve(lg(0,-22,0,8,'#ffe680','#ffc02e'),-30,4,[-6,-30,30,4],[0,20,-30,4]);el(-8,0,5,3,'#c4860d');el(10,4,4,2.5,'#c4860d');el(2,-8,3,2,'#c4860d');X.restore()}
function kitchen(t){rr(0,0,W,H,lg(0,0,0,480,'#0b1030','#2b2150'));
for(let x=0;x<360;x+=45)rr(x,0,2,470,'#ffffff08');
box(178,70,150,176,'#4a3566');rr(188,80,130,156,lg(0,80,0,236,'#1b2e66','#5a6fb8'));glow(268,130,80,'#fdf3c099');el(268,130,30,30,'#fdf6d0');el(258,122,6,5,'#e6d9a4');el(278,142,8,7,'#e6d9a4');
for(let i=0;i<14;i++)el(194+h(i,50)*118,86+h(i,51)*140,1,1,'#fff');line(253,80,253,236,'#4a3566',7);line(188,158,318,158,'#4a3566',7);
for(let i=0;i<3;i++){const x=40+i*48,s=Math.sin(t*1.4+i)*3;line(x,0,x+s,88+i*9,'#05060f',2);el(x+s,108+i*9,19,19,'#080a1a');rr(x+s-3,84+i*9,6,16,'#080a1a')}
rr(0,470,W,170,lg(0,470,0,640,'#3b2440','#120a18'));for(let i=-6;i<=6;i++)line(180+i*30,470,180+i*90,640,'#0004',2);
X.save();X.globalCompositeOperation='lighter';poly('#5a6fb822',190,90,318,90,230,600,20,600);X.restore();
rr(96,400,190,16,'#6b4430');rr(112,416,12,100,'#3f2619');rr(258,416,12,100,'#3f2619');el(196,398,48,9,'#d8d2e8');
curve('#05030a',4,520,[4,462,34,462],[64,462,64,520],[34,520,4,520])}
function heist(t){const z=1+ease((t-1.5)/3.2)*.28,open=1-ease(t/1.8);X.save();X.translate(180,360);X.scale(z+open*2.4,z+open*2.4);X.translate(-180-open*88,-360+open*230);kitchen(t);
if(t>1&&t<2.3)for(const [x,y] of[[18,492],[34,505],[46,488]]){el(x,y,2,2,'#ff5a4f');el(x+8,y,2,2,'#ff5a4f')}
const grab=ease((t-4.2)/.4),run=Math.max(0,t-4.4)*75;
for(let i=0;i<3;i++){const p=ease((t-1.7-i*.35)/2.1);if(!p)continue;const x=20+p*(215-i*62)-run,y=505-(i===0?ease((p-.55)/.45)*118:0)+i*16+grab*(i===0?20:0);mouse(x,y-Math.abs(Math.sin(t*9+i))*4*(1-p*.5),1.35,run?-1:1,t+i)}
wheel(196-grab*22-run,382-grab*26+Math.sin(t*20)*grab*3,-grab*.25);X.restore()}
function face(t){const a=t-5.4,o=ease((a-.25)/.3),slit=ease((a-.9)/.3),z=1+a*.09+ease((a-1.25)/.35)*.5;rr(0,0,W,H,'#04030a');X.save();X.translate(180,320);X.scale(z,z);
X.globalAlpha=.12+.88*ease(a/1.3);const fur=lg(0,-120,0,130,'#f7a34a','#b9541c');
for(const s of[-1,1]){curve(fur,s*40,-90,[s*92,-175,s*128,-178],[s*140,-100,s*122,-20]);curve('#e8838a',s*66,-90,[s*100,-148,s*116,-152],[s*122,-100,s*108,-58])}
curve(fur,-140,0,[-134,-112,0,-112],[134,-112,140,0],[168,44,122,60],[92,132,0,132],[-92,132,-122,60],[-168,44,-140,0]);
for(const x of[-26,0,26])curve('#8f3d12',x-7,-104,[x,-52,x,-48],[x+3,-62,x+8,-104]);
for(const s of[-1,1]){el(s*26,62,36,28,'#fdeed6');for(let i=-1;i<2;i++){X.strokeStyle='#fff8';X.lineWidth=1.6;X.beginPath();X.moveTo(s*44,62+i*9);X.quadraticCurveTo(s*110,48+i*16+Math.sin(t*9)*3,s*178,56+i*30);X.stroke()}}
curve('#c4475a',-15,36,[0,30,15,36],[8,52,0,54],[-8,52,-15,36]);line(0,54,-15,72,'#7a2f20',3);line(0,54,15,72,'#7a2f20',3);X.globalAlpha=1;
for(const s of[-1,1]){const x=s*60,y=-20,v=34*o+1;glow(x,y,85,'rgba(216,255,94,'+.45*o+')');curve(lg(0,y-v,0,y+v,'#f4ff9a','#4fae2c'),x-42,y+s*5,[x,y-v*1.6,x+42,y-s*5],[x,y+v*1.5,x-42,y+s*5]);
if(o>.3){el(x,y,19-slit*14,v*.82,'#07040c');el(x-9,y-v*.35,6,6*o,'#fff');poly('#ffd23f',x+2,y+8,x+13,y+5,x+12,y+13)}}X.restore()}
function leaper(x,y,r,s){X.save();X.translate(x,y);X.rotate(r);X.scale(s,s);X.strokeStyle='#d96d22';X.lineCap='round';X.lineWidth=11;X.beginPath();X.moveTo(-38,-4);X.quadraticCurveTo(-78,-6,-74,-46);X.stroke();
for(const [a,b,c,d] of[[-28,6,-58,28],[-16,10,-36,36],[26,6,62,20],[18,10,48,34]])line(a,b,c,d,'#c85f1d',11);el(0,0,46,20,'#f28c38');for(let i=-22;i<14;i+=13)curve('#a94d16',i,-19,[i+5,0,i+3,3],[i+10,-6,i+9,-18]);
el(46,-10,21,19,'#f28c38');poly('#f28c38',32,-22,34,-44,48,-28);poly('#f28c38',50,-28,66,-42,64,-18);el(55,-13,5,4,'#d8ff5e');el(56,-13,1.5,4,'#111');el(62,-3,8,6,'#fdeed6');X.restore()}
function film(){const t=it;X.save();
if(t<5.1)heist(t);else if(t<5.4)rr(0,0,W,H,'#000');else if(t<6.95)face(t);
else if(t<8.25){const a=(t-6.95)/1.3,s=a<.35?a*1.6:a<.75?.56+(a-.35)*.35:.7+(a-.75)*1.6;X.translate(R()*4-2,R()*4-2);kitchen(t);
for(let i=0;i<3;i++)mouse(130-i*44-a*60,500+i*14-Math.sin(cl(a*2-i*.2)*3.14)*90,1.35,-1,t*2+i);wheel(150-a*70,360-Math.sin(a*2.6)*190,a*9);
for(let i=5;i>=0;i--){const q=Math.max(0,s-i*.04);X.globalAlpha=i?.11:1;leaper(400-q*380,430-Math.sin(q*3)*230,Math.cos(q*3)*.5+3.14,1.2+q*1.3)}X.globalAlpha=1}
else{const a=t-8.25;rr(0,0,W,H,lg(0,0,0,640,'#120a2e','#5b2350'));glow(180,230,260,'#ffb13b55');el(180,230,128,128,'#fdf0b8');el(140,200,22,20,'#efdfa0');el(218,268,30,27,'#efdfa0');
for(let i=0;i<8;i++){const x=i*55-30;rr(x,520-h(i,60)*70,52,200,'#10081f')}
[['POUNCE',262,92,'#ffd23f',0],['O’CLOCK',352,80,'#ff6b4a',.55]].forEach(([w,y,s,c,d])=>{X.font=s+'px Bangers,Impact';X.textAlign='center';X.lineJoin='round';const n=w.length,sp=Math.min(52,330/n);[...w].forEach((ch,i)=>{const b=a-d-i*.09;if(b<0)return;const x=180+(i-(n-1)/2)*sp,dy=b<.18?-(1-b/.18)*360:0,sq=b>=.18&&b<.34?Math.sin((b-.18)*19.6)*.3:0;X.save();X.translate(x,y+dy);X.scale(1+sq,1-sq);X.strokeStyle='#1a0b12';X.lineWidth=12;X.strokeText(ch,0,0);X.fillStyle='#8a2440';X.fillText(ch,5,6);X.fillStyle=c;X.fillText(ch,0,0);X.restore();if(b>.18&&b<.5)for(let k=-2;k<3;k++)el(x+k*(b-.18)*140,y+6-Math.abs(k)*3,(.5-b)*16,(.5-b)*11,'#fff6')})});
if(a>1.1){const d=ease((a-1.1)/.45);leaper(180,70+d*108,0,.9);txt('by Beura Labs',412,22,'#fff4d6')}
for(let i=0;i<36;i++)el(h(i,61)*360,(h(i,62)*640+a*(30+h(i,63)*60))%640,2,2,i%3?'#ffd23f99':'#ffffff88')}
if(t>7.85&&t<8.55){const p=cl((t-7.85)/.22);X.globalAlpha=cl((8.55-t)*4);for(let i=0;i<3;i++){const x=40+i*80;curve('#fff',x+200,40+i*20,[x+80,260,x+200-260*p,40+i*20+560*p],[x+110,280,x+200,40+i*20])}X.globalAlpha=1}
X.restore();
type('2:00 AM.',575,.4,2.2);type('The cheese never stood a chance.',575,2.3,4.9);type('…but someone was awake.',575,5.6,6.9,'#d8ff5e');
for(const [c,col,w] of[[0,'#000',.8],[8.25,'#fff',.35],[6.95,'#fff',.15]]){const d=t-c;if(d>=0&&d<w){X.globalAlpha=1-d/w;rr(0,0,W,H,col);X.globalAlpha=1}}
if(t<8.25){rr(0,0,W,48,'#000');rr(0,592,W,48,'#000')}txt('SKIP ›',622,13,'#ffffff99',320)}
const _dr6=draw,_up6=update,_dn6=C.onpointerdown;
draw=function(){if(st==='intro')return film();if(st==='gate'){rr(0,0,W,H,'#05060f');const g=Math.sin(Date.now()/400);for(const x of[150,210]){el(x,250,17,10+g,'#d8ff5e');el(x,250,3,9,'#05060f')}txt('BEURA LABS',350,42,'#ffb13b');txt('tap to begin · sound on',390+g*3,15,'#9ed9cf');return}_dr6()};
update=function(dt){if(st==='intro'){const p=it;it+=dt;for(const [at,f,d,w] of CUE)if(p<at&&it>=at)beep(f,d,w,.09);if(it>11.6)st='title';return}_up6(dt)};
C.onpointerdown=e=>{if(st==='gate'){st='intro';it=0;return}_dn6(e)};
let last=0;function loop(t){const dt=Math.min(.033,(t-last)/1000);last=t;wait-=dt;update(dt);draw();requestAnimationFrame(loop)}requestAnimationFrame(loop);
