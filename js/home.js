// ===== home screen: the midnight window =====
const _home=draw;let ht=0;
function poly(c,...v){X.fillStyle=c;X.beginPath();X.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)X.lineTo(v[i],v[i+1]);X.fill()}
function line(x,y,a,b,c,w){X.strokeStyle=c;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(x,y);X.lineTo(a,b);X.stroke()}
draw=function(){if(st!=='title')return _home();ht=Date.now()/1000;X.save();
X.fillStyle='#7d3f35';X.fillRect(0,0,W,H);
for(let y=0;y<460;y+=24)for(let x=(y/24%2)*-24;x<W;x+=48){X.fillStyle='#8c493c';X.fillRect(x+2,y+2,44,20)}
// window
box(42,150,276,290,'#e8d3a8');X.fillStyle='#14264a';X.fillRect(54,162,252,266);
el(246,220,44,44,'#fdf0b8');el(232,208,8,8,'#ead995');el(262,236,11,11,'#ead995');
for(let i=0;i<18;i++)el(62+i*67%236,170+i*43%150,1.5,1.5,(ht*2+i)%5<1?'#fff':'#ffffff55');
poly('#0b1730',54,428,54,370,95,370,95,340,130,340,130,385,175,385,200,355,228,385,265,385,265,350,306,350,306,428);
line(180,162,180,428,'#e8d3a8',8);line(54,295,306,295,'#e8d3a8',8);
// cat on the sill
X.strokeStyle='#05080f';X.lineWidth=13;X.lineCap='round';X.beginPath();X.moveTo(150,426);X.quadraticCurveTo(215,430,212+Math.sin(ht*2)*14,385);X.stroke();
el(128,392,34,44,'#05080f');el(128,340,27,23,'#05080f');poly('#05080f',103,334,104,298,124,320);poly('#05080f',153,334,152,298,132,320);
const blink=ht%3.5<.12?.15:1,look=Math.sin(ht*.8)*3;for(const x of[117,139]){el(x,338,7,6*blink,'#d8ff5e');el(x+look,338,2,5*blink,'#111')}
box(28,428,304,20,'#b98552');
// hanging sign
const s=Math.sin(ht*1.3)*.025;X.save();X.translate(180,0);X.rotate(s);line(-95,0,-95,34,'#d9c39a',3);line(95,0,95,34,'#d9c39a',3);box(-140,30,280,108,'#3a2117');box(-133,37,266,94,'#f3e2bb');txt('POUNCE',81,46,'#3a2117',0);txt('O’CLOCK',119,34,'#c4492f',0);X.restore();
// real-time clock
const d=new Date(),m=d.getMinutes()/60*T-1.57,h=(d.getHours()%12+d.getMinutes()/60)/12*T-1.57;el(36,118,27,27,'#3a2117');el(36,118,22,22,'#f3e2bb');line(36,118,36+Math.cos(h)*11,118+Math.sin(h)*11,'#111',3);line(36,118,36+Math.cos(m)*18,118+Math.sin(m)*18,'#c4492f',2);
// cheese button
const b=Math.sin(ht*4)*3;poly('#b9800b',70,532+b,292,532+b,292,562+b,70,562+b);poly('#ffc02e',70,532+b,292,478+b,292,532+b);el(262,512+b,9,7,'#d99a12');el(112,547+b,8,7,'#8f6108');el(268,548+b,6,5,'#8f6108');txt('PLAY',526+b,30,'#3a2117',222);
// rat thief on the floor
const rx=ht*70%520-80,dir=1;drawRat({x:rx,y:598,a:0,w:ht*14,carry:1});
txt('Best '+best,630,14,'#f3e2bb',70);txt('by Beura Labs',630,14,'#f3e2bb',280);X.restore()};
