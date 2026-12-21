(() => {
"use strict";
const deck=[{"name": "Spark", "e": "Fire", "v": 2, "c": "Yellow"}, {"name": "Ember Pup", "e": "Fire", "v": 3, "c": "Orange"}, {"name": "Torch Bearer", "e": "Fire", "v": 4, "c": "Red"}, {"name": "Fire Kick", "e": "Fire", "v": 5, "c": "Green"}, {"name": "Lava Fist", "e": "Fire", "v": 6, "c": "Purple"}, {"name": "Blaze Monk", "e": "Fire", "v": 7, "c": "Blue"}, {"name": "Magma Golem", "e": "Fire", "v": 8, "c": "Red"}, {"name": "Flame Fox", "e": "Fire", "v": 9, "c": "Orange"}, {"name": "Phoenix", "e": "Fire", "v": 11, "c": "Yellow"}, {"name": "Inferno Dragon", "e": "Fire", "v": 12, "c": "Purple"}, {"name": "Ripple", "e": "Water", "v": 2, "c": "Blue"}, {"name": "Rain Spirit", "e": "Water", "v": 3, "c": "Purple"}, {"name": "Splash Kick", "e": "Water", "v": 4, "c": "Green"}, {"name": "Coral Guard", "e": "Water", "v": 5, "c": "Orange"}, {"name": "Tide Turner", "e": "Water", "v": 6, "c": "Yellow"}, {"name": "Whirlpool", "e": "Water", "v": 7, "c": "Red"}, {"name": "Geyser", "e": "Water", "v": 8, "c": "Blue"}, {"name": "Wave Rider", "e": "Water", "v": 10, "c": "Green"}, {"name": "Tsunami", "e": "Water", "v": 11, "c": "Red"}, {"name": "Kraken", "e": "Water", "v": 12, "c": "Yellow"}, {"name": "Snowflake", "e": "Ice", "v": 2, "c": "Green"}, {"name": "Frost Bite", "e": "Ice", "v": 3, "c": "Red"}, {"name": "Icicle", "e": "Ice", "v": 4, "c": "Blue"}, {"name": "Snow Fort", "e": "Ice", "v": 5, "c": "Yellow"}, {"name": "Hailstorm", "e": "Ice", "v": 6, "c": "Orange"}, {"name": "Frozen Fist", "e": "Ice", "v": 7, "c": "Purple"}, {"name": "Glacier", "e": "Ice", "v": 8, "c": "Green"}, {"name": "Blizzard", "e": "Ice", "v": 9, "c": "Blue"}, {"name": "Yeti", "e": "Ice", "v": 10, "c": "Orange"}, {"name": "Avalanche", "e": "Ice", "v": 12, "c": "Red"}];
const colors={Red:'#ff6565',Orange:'#ff983f',Yellow:'#ffdf59',Green:'#67e59d',Blue:'#67adff',Purple:'#cf90ff'};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const range=n=>Array.from({length:n},(_,i)=>i);
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const wins=(a,b)=>a.e===b.e?Math.sign(a.v-b.v):({Fire:'Ice',Ice:'Water',Water:'Fire'}[a.e]===b.e?1:-1);
function setOf(bank){
 for(const a of bank)for(const b of bank)for(const c of bank){
  const trio=[a,b,c];
  if(new Set(trio.map(x=>x.c)).size===3&&new Set(trio.map(x=>x.e)).size!==2)return trio;
 }
}
function dojo(root){
 let hand,player,cpu,done,pile,turn;
 const suits={Fire:'🔥',Ice:'❄',Water:'💧'};
 const mini=(c,win)=>'<span class="bank-card '+(win?.includes(c)?'winner':'')+'" style="--ink:'+colors[c.c]+'">'+suits[c.e]+' '+c.c+' '+c.v+'</span>';
 function deal(){
  if(!pile.length)pile=deck.slice();
  return pile.splice(Math.floor(Math.random()*pile.length),1)[0];
 }
 function start(){pile=[];hand=range(5).map(deal);player=[];cpu=[];done=false;turn=1;show('Pick a card or press 1–5 here. Bank three different colors with one or three elements.')}
 function show(message,win){
  const row=(name,bank)=>'<div class="bank"><b>'+name+'</b>'+(bank.map(x=>mini(x,win)).join('')||'Empty bank')+'</div>';
  root.innerHTML='<div class="cab-head"><b>CARD DOJO / '+(done?'RESULT':'ROUND '+turn)+'</b><button>New match</button></div>'+row('Sensei',cpu)+
   '<div class="duel" role="status">'+message+'</div>'+row('You',player)+
   '<div class="hand">'+hand.map((c,i)=>'<button '+(done?'disabled':'')+' style="--ink:'+colors[c.c]+'"><small>'+(i+1)+' · '+c.c+'</small><strong>'+suits[c.e]+' '+c.v+'</strong><b>'+c.e+'</b><span>'+c.name+'</span></button>').join('')+'</div>';
  root.querySelector('button').onclick=start;
  root.querySelectorAll('.hand button').forEach((b,i)=>b.onclick=()=>play(i));
 }
 function play(i){
  if(done)return;
  const a=hand[i],b=deal(),diff=wins(a,b);
  const bank=diff>0?player:cpu;
  if(diff)bank.push(diff>0?a:b);
  const win=setOf(bank);
  done=!!win;
  const outcome=diff===0?'Tie. Both discarded.':(diff>0?'You':'Sensei')+(win?(diff>0?' win the match!':' wins the match!'):(diff>0?' bank ':' banks ')+(diff>0?a.name:b.name)+'.');
  if(!done){hand[i]=deal();turn++}
  show('You · '+a.e+' '+a.v+' &nbsp; / &nbsp; Sensei · '+b.e+' '+b.v+'<br><strong>'+outcome+'</strong>',win);
  root.focus({preventScroll:true});
 }
 root.onkeydown=e=>{if(!e.repeat&&/^[1-5]$/.test(e.key))play(+e.key-1)};
 start();
}
const library=[
 ['Block Stack','← → Move · ↑ Rotate · ↓ Drop · Space Slam',['←','→','↑','↓','Space']],
 ['Star Swarm','← → Move · Space Fire · Dodge incoming fire',['←','→','Space']],
 ['Maze Muncher','Arrow keys to steer · Grab power pellets to chase ghosts',['←','↑','↓','→']],
 ['Neon Snake','Arrow keys to steer · Collect glowing orbs',['←','↑','↓','→']],
 ['Brick Blitz','← → Move · Space Launch · Catch the ball',['←','→','Space']],
 ['Rock Blaster','← → Turn · ↑ Thrust · Space Fire · ↓ Warp',['←','→','↑','Space','↓']],
 ['Bubble Burst','← → Aim · Space Fire · X Swap · Match three',['←','→','Space','X']],
 ['Smoothie Swirl','← → Aim · Space Fire · X Swap · Match three',['←','→','Space','X']],
 ['Atom Lab','Select adjacent atoms to swap · Match three in a row',[]],
 ['Space Pinball','Hold Space and release to launch · Z / M Flippers',['Z','Space','M']]
];
const assets=new URL('../assets/sportsmc/arcade/',document.currentScript.src);
function arcade(root){
 const $=s=>root.querySelector(s);
 root.innerHTML='<div class="cab-head"><b>SPORTSMC / PRACTICE</b><output>00000</output></div><div class="cab-list"></div><canvas tabindex="0" width="480" height="320"></canvas><div class="cab-head"><button class="run">Play</button><span role="status"></span><button class="reset">Reset</button></div><div class="keys"></div>';
 const canvas=$('canvas'),ctx=canvas.getContext('2d'),run=$('.run'),hint=$('[role=status]');
 let id,game,playing=false,over=false,time,points,keys={},last=0,frame;
 const ink=['#ff505c','#ffb440','#f3e555','#59f09f','#48cfff','#bf80ff'];
 const images={};
 for(const path of ['atomlab/atoms','smoothie/fruit','pinball/table']){
  const img=images[path]=new Image();img.onload=()=>{if(!playing&&game)paint()};img.src=new URL(path+'.png',assets);
 }
 function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 function dot(x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()}
 function line(x,y,X,Y,c,w=2){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
 function label(s,x,y,c='#eee',size=14){ctx.fillStyle=c;ctx.font='bold '+size+'px monospace';ctx.textAlign='center';ctx.fillText(s,x,y)}
 function orb(x,y,r,i,img){
  if(img&&images[img]?.naturalWidth)ctx.drawImage(images[img],64*i,0,64,64,x-r,y-r,2*r,2*r);
  else{dot(x,y,r,ink[i]);dot(x-r*.3,y-r*.35,r*.24,'#ffffff99')}
 }
 const score=(n=10)=>points+=n;
 const end=(s='Game over')=>{over=true;playing=false;hint.textContent=s+' · '+points+' points';run.textContent='Retry'};
 const axis=()=>Number(!!keys['→'])-Number(!!keys['←']);
 const rand=()=>Math.floor(Math.random()*5);
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function stack(){
  const grid=range(16).map(()=>Array(10).fill(-1));
  let x,y,p,c;
  const valid=(X,Y,q=p)=>q.every(([a,b])=>X+a>=0&&X+a<10&&Y+b>=0&&Y+b<16&&grid[Y+b][X+a]<0);
  function next(){p=pick([[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[0,1],[1,1],[2,1]],[[1,0],[0,1],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]]]);x=3;y=0;c=rand();if(!valid(x,y))end()}
  function down(){
   if(valid(x,y+1)){y++;return}
   p.forEach(([a,b])=>grid[y+b][x+a]=c);
   for(let j=15;j>=0;j--)if(grid[j].every(v=>v>=0)){grid.splice(j,1);grid.unshift(Array(10).fill(-1));score(100);j++}
   score();next();
  }
  next();
  const block=(a,b,v)=>{rect(150+a*18,16+b*18,17,17,ink[v]);rect(151+a*18,17+b*18,15,3,'#ffffff66')};
  return {step(){if(time%Math.max(7,30-Math.floor(points/60))===0)down()},key(k){
   const dx=k==='←'?-1:k==='→'?1:0;if(valid(x+dx,y))x+=dx;
   if(k==='↓')down();if(k==='Space'){while(valid(x,y+1))y++;down()}
   if(['↑','X','Z'].includes(k)){const q=p.map(([a,b])=>k==='Z'?[b,-a]:[-b,a]);for(const j of [0,1]){const m=Math.min(...q.map(t=>t[j]));q.forEach(t=>t[j]-=m)}if(valid(x,y,q))p=q}
  },draw(){rect(147,13,186,294,'#28415f');grid.forEach((row,j)=>row.forEach((v,i)=>v<0?rect(150+i*18,16+j*18,17,17,'#0c1426'):block(i,j,v)));p.forEach(([a,b])=>block(x+a,y+b,c));label('LINES',70,135,ink[4]);label('100 PTS',70,158);label('SLAM',404,135,ink[1]);label('SPACE',404,158)}};
 }
 function shooter(rocks){
  let x=240,y=rocks?165:291,theta=-Math.PI/2,vx=0,vy=0,shots=[],foes=range(rocks?7:32).map(i=>rocks?{x:i*69,y:35+i%2*245,vx:Math.sin(i)*.8,vy:Math.cos(i)*.7,r:18}:{x:73+i%8*46,y:40+Math.floor(i/8)*32,r:12}),danger=[];
  const wrap=(x,w)=>(x+w)%w;
  return {key(k){if(k==='Space'&&shots.length<(rocks?6:2))shots.push({x,y,a:theta});if(rocks&&k==='↓'){x=30+Math.random()*420;y=40+Math.random()*240}},step(){
   if(rocks){theta+=axis()*.075;if(keys['↑']){vx+=Math.cos(theta)*.09;vy+=Math.sin(theta)*.09}x=wrap(x+(vx*=.985),480);y=wrap(y+(vy*=.985),320)}
   else{x=clamp(x+axis()*4,15,465);if(time%70===0)danger.push({...pick(foes)})}
   for(const f of foes){
    if(rocks){f.x=wrap(f.x+f.vx,480);f.y=wrap(f.y+f.vy,320)}
    else f.x+=Math.cos(time/42)*1.1;
    if(dist(f,{x,y})<f.r+7)end()
   }
   danger=danger.filter(d=>{d.y+=2.8;if(dist(d,{x,y})<13)end();return d.y<320});
   shots=shots.filter(s=>{s.x+=6*Math.cos(s.a);s.y+=6*Math.sin(s.a);const i=foes.findIndex(f=>dist(f,s)<f.r+3);if(i>=0){foes.splice(i,1);score(50);return false}return s.x>0&&s.y>0&&s.x<480&&s.y<320});
   if(!foes.length)end('Wave cleared')
  },draw(){
   for(const f of foes)if(rocks){dot(f.x,f.y,18,'#ada5d2');dot(f.x-4,f.y,14,'#504978');dot(f.x+5,f.y-6,5,'#322951')}
   else ['010010','111111','101101','011110','100001'].forEach((row,j)=>[...row].forEach((v,i)=>{if(+v)rect(f.x+i*4-12,f.y+j*4-10,4,4,ink[Math.floor(f.y/32)])}));
   shots.forEach(s=>dot(s.x,s.y,3,ink[3]));danger.forEach(s=>dot(s.x,s.y,4,ink[0]));
   ctx.save();ctx.translate(x,y);ctx.rotate(theta);line(-9,-9,12,0,ink[4],4);line(-9,9,12,0,ink[4],4);line(-6,0,6,0,'white',4);ctx.restore()
  }};
 }
 // SportsMC 0.1.26, MazeMuncherScreen. Each character is one tile.
 function mazeMuncher(){
  const map=[
   "############################",
   "#.....#......##......#.....#",
   "#.###.#.####.##.####.#.###.#",
   "#o###.#.####.##.####.#.###o#",
   "#..........................#",
   "#.###.###.########.###.###.#",
   "#.###.###.########.###.###.#",
   "#.....#......##......#.....#",
   "#####.#.####.##.####.#.#####",
   "#####.#.####.##.####.#.#####",
   "#####.#..............#.#####",
   "#####.#.#####--#####.#.#####",
   "#####...#HHHHHHHHHH#...#####",
   "T    .#.#HHHHHHHHHH#.#.    T",
   "#####.#.############.#.#####",
   "#####.#..............#.#####",
   "#####.###.########.###.#####",
   "#.........########.........#",
   "#.###.###....##....###.###.#",
   "#o..#.#...##.##.##...#.#..o#",
   "###.#.#.#.##.##.##.#.#.#.###",
   "###.....#..........#.....###",
   "#...###.############.###...#",
   "#.#.###..............###.#.#",
   "#.#.....############.....#.#",
   "#.#####.############.#####.#",
   "#............PP............#",
   "############################"
];
  const field=map.join(''), food=new Set(), dirs=['↑','←','↓','→'];
  const dx=[0,-1,0,1],dy=[-1,0,1,0];
  const names=['Ember','Bloom','Tide','Sunny'];
  const palette=['#ff3030','#ffa0e0','#30e0ff','#ffb040'];
  const wrap=x=>(x+28)%28;
  const tile=(x,y)=>map[y]?.[wrap(x)];
  const open=(x,y)=>'.o PT'.includes(tile(x,y)??'#');
  const can=(p,d)=>open(p.x+dx[d],p.y+dy[d]);
  for(let i=0;i<field.length;i++)if('.o'.includes(field[i]))food.add(i);
  let lives=3,age,hero,ghosts,want,blue,chain,eaten=0,fruit=0;
  function resetLife(){
   age=blue=chain=fruit=0;want=1;
   hero={x:14,y:26,d:1,t:.5};
   ghosts=range(4).map(i=>({x:[14,12,14,16][i],y:i?12:10,d:1,t:0,wait:[0,30,240,480][i]}));
  }
  resetLife();
  function advance(p,speed,choose){
   if(p.t===0){choose();if(!can(p,p.d))return}
   p.t+=speed;
   if(p.t>=1){p.x=wrap(p.x+dx[p.d]);p.y+=dy[p.d];p.t=0}
  }
  function point(p){return {x:wrap(p.x+.5+p.t*dx[p.d]),y:p.y+.5+p.t*dy[p.d]}}
  function steer(g,i){
   let opts=range(4).filter(d=>can(g,d)&&d!==(g.d+2)%4);
   if(!opts.length){g.d=(g.d+2)%4;return}
   if(blue){g.d=pick(opts);return}
   const corners=[[25,-3],[2,-3],[27,30],[0,30]];
   const scatter=age%1620<420;
   const ahead=i===1?4:i===2?2:0;
   const [tx,ty]=scatter||(i===3&&dist(g,hero)<8)?corners[i]:[hero.x+ahead*dx[hero.d],hero.y+ahead*dy[hero.d]];
   const gap=d=>Math.hypot(wrap(g.x+dx[d])-tx,g.y+dy[d]-ty);
   g.d=opts.sort((a,b)=>gap(a)-gap(b))[0];
  }
  function step(){
   age++;if(blue)blue--;if(fruit)fruit--;
   advance(hero,1/7+1e-9,()=>{if(can(hero,want))hero.d=want});
   const n=hero.y*28+hero.x;
   if(food.delete(n)){
    if(field[n]==='o'){score(50);blue=360;chain=0}else score();
    eaten++;if(eaten===70||eaten===170)fruit=540;
    if(!food.size){end('Maze cleared');return}
   }
   const player=point(hero);
   if(fruit&&Math.hypot(player.x-14,player.y-15.5)<.85){score(100);fruit=0}
   for(const [i,g] of ghosts.entries()){
    if(g.wait){
     if(--g.wait===0){g.x=13;g.y=10;g.d=3;g.t=0}
     continue;
    }
    advance(g,blue?1/12:1/8,()=>steer(g,i));
    const pos=point(g),gap=Math.abs(pos.x-player.x);
    if(Math.hypot(Math.min(gap,28-gap),pos.y-player.y)<.8){
     if(blue){score(200*2**Math.min(3,chain++));Object.assign(g,{x:10+i*2,y:12,t:0,wait:150})}
     else{if(--lives)resetLife();else end();return}
    }
   }
  }
  function draw(){
   rect(98,18,284,284,'#2d5bff');rect(100,20,280,280,'black');
   for(let i=0;i<784;i++){
    const a=i%28,b=Math.floor(i/28),x=100+10*a,y=20+10*b;
    if(field[i]==='#'){
     rect(x,y,10,10,'#070720');
     for(let d=0;d<4;d++){
      const near=map[b+dy[d]]?.[a+dx[d]];
      if(!near||near==='#')continue;
      if(dx[d])rect(x+(d===1?2:7),y,1.5,10,'#2d5bff');
      else rect(x,y+(d===0?2:7),10,1.5,'#2d5bff');
     }
    }else if(field[i]==='-')rect(x,y+4,10,2,'#ffb0e0');
    else if(food.has(i)){
     if(field[i]==='o')dot(x+5,y+5,3.6+.6*Math.sin(age*.12),'#ffd8b0');
     else rect(x+4,y+4,2,2,'#ffd8b0')
    }
   }
   if(fruit){line(237,176,243,168,'#58ee83');dot(237,177,3,'#ff3851');dot(243,177,3,'#ff3851')}
   for(const [i,g] of ghosts.entries()){
    const p=point(g),x=100+p.x*10,y=20+p.y*10;
    const color=blue&&!g.wait?(blue<100&&age%30<10?'#fff':'#334aff'):palette[i];
    dot(x,y-1,5.5,color);rect(x-5.5,y-1,11,5,color);
    for(const offset of [-4,0,4])dot(x+offset,y+4,1.55,color);
    for(const offset of [-2.5,2.5]){dot(x+offset,y-1,2,'white');dot(x+offset+dx[g.d],y-1+dy[g.d],1.1,'#132368')}
    dot(401,120+i*23,4,palette[i]);label(names[i],435,124+i*23,'#f4eeff',11)
   }
   const p=point(hero),angle=Math.atan2(dy[hero.d],dx[hero.d]),mouth=.35+.29*Math.sin(age*.39);
   ctx.beginPath();ctx.moveTo(100+p.x*10,20+p.y*10);ctx.arc(100+p.x*10,20+p.y*10,6,angle+mouth,angle+2*Math.PI-mouth);ctx.fillStyle='#ffe02d';ctx.fill();
   label('LIVES',49,105,'#ffd8b0',12);
   for(let j=0;j<lives;j++)dot(49+(j-(lives-1)/2)*17,120,5,'#ffe02d');
   label('LEFT',49,166,'#ffd8b0',12);label(food.size,49,187);
   if(blue)label(Math.ceil(blue/60)+'s',49,225,'#84cfff');
  }
  return {step,draw,key(k){
   const d=dirs.indexOf(k);if(d<0)return;want=d;
   if(hero.t>0&&want===(hero.d+2)%4){
    hero.x=wrap(hero.x+dx[hero.d]);hero.y+=dy[hero.d];hero.t=1-hero.t;hero.d=want;
   }
  }};
 }
 function snake(){
  const cell=(x,y)=>x+22*y;
  const dirs={'↑':[0,-1],'↓':[0,1],'←':[-1,0],'→':[1,0]};
  let d=[1,0],queued=d,body=[[4,6],[3,6],[2,6]],orbCell=cell(12,6);
  return {key(k){if(dirs[k])queued=dirs[k]},step(){
   if(time%Math.max(4,10-Math.floor(points/50)))return;
   if(queued[0]!==-d[0]||queued[1]!==-d[1])d=queued;
   const x=body[0][0]+d[0],y=body[0][1]+d[1],n=cell(x,y);
   if(x<0||x>=22||y<0||y>=14||body.some(v=>cell(...v)===n)){end();return}
   body.unshift([x,y]);
   if(n===orbCell){
    score();const free=range(308).filter(t=>!body.some(v=>cell(...v)===t));
    if(!free.length)end('Board cleared');else orbCell=pick(free)
   }else body.pop()
  },draw(){
   rect(17,17,446,286,'#345191');rect(20,20,440,280,'#080e1d');
   dot(30+orbCell%22*20,30+Math.floor(orbCell/22)*20,7,ink[1]);
   body.forEach(([a,b],i)=>rect(21+a*20,21+b*20,18,18,i?ink[3]:'white'))
  }};
 }

 function bricks(){
  let x=240,y=276,vx=2.4,vy=-3.2,bat=240,live=false,blocks=range(45).map(i=>({x:16+i%9*50,y:24+Math.floor(i/9)*21,c:Math.floor(i/9)}));
  return {key(k){if(k==='Space')live=true},tap(a){bat=clamp(a,42,438);live=true},move(a){bat=clamp(a,42,438)},step(){
   bat=clamp(bat+axis()*5,42,438);if(!live){x=bat;return}
   x+=vx;y+=vy;if(x<7||x>473)vx=-vx;if(y<7)vy=Math.abs(vy);
   if(y>=277&&y<291&&vy>0&&Math.abs(x-bat)<47){vy=-Math.abs(vy);vx=(x-bat)*.095}
   const j=blocks.findIndex(b=>x>b.x-4&&x<b.x+50&&y>b.y-6&&y<b.y+23);
   if(j>=0){blocks.splice(j,1);vy=-vy;score();if(!blocks.length)end('Board cleared')}
   if(y>326)end()
  },draw(){blocks.forEach(b=>{rect(b.x,b.y,46,17,ink[b.c]);rect(b.x,b.y,46,3,'#fff7')});dot(x,y,6,'white');rect(bat-42,284,84,9,ink[4]);if(!live)label('SPACE / LAUNCH',240,220)}};
 }
 function bubbles(fruit){
  const img=fruit?'smoothie/fruit':null;
  let angle=0,ball=null,now=0,next=2,offset=0,colors=range(20).map(i=>Math.floor(i/2)%5);
  function path(i){const t=i+offset,row=Math.floor(t/14),a=t%14;return {x:45+(row%2?13-a:a)*30,y:34+row*32}}
  let dots=range(42).map(i=>({...path(i),v:Math.floor(i/3)%5}));
  function place(){
   if(fruit)dots=colors.map((v,i)=>({...path(i),v}));
  }
  place();
  function hit(i){
   if(fruit){
    colors.splice(i,0,now);let a=i,b=i;
    while(colors[a-1]===now)a--;while(colors[b+1]===now)b++;
    if(b-a>=2){score(10*(b-a+1));colors.splice(a,b-a+1)}place()
   }else{
    const snap=v=>Math.round(v/30)*30;
    let slot={x:clamp(45+snap(ball.x-45),45,435),y:34+32*Math.max(0,Math.round((ball.y-34)/32)),v:now};
    while(dots.some(d=>dist(slot,d)<25))slot.y+=32;
    dots.push(slot);const group=[slot];
    for(const a of group)for(const b of dots)if(b.v===now&&dist(a,b)<34&&!group.includes(b))group.push(b);
    if(group.length>=3){dots=dots.filter(b=>!group.includes(b));score(10*group.length)}
   }
   if(!dots.length)end('Board cleared');
   ball=null;now=next;next=rand()
  }
  function aim(x,y){angle=clamp(Math.atan2(x-240,280-y),-1.15,1.15)}
  function shoot(){if(!ball)ball={x:240,y:280,vx:7*Math.sin(angle),vy:-7*Math.cos(angle)}}
  return {tap(x,y){aim(x,y);shoot()},move:aim,key(k){if(k==='Space')shoot();if(k==='X'&&!ball)[now,next]=[next,now]},step(){
   angle=clamp(angle+axis()*.028,-1.15,1.15);
   if(fruit&&time%70===0){offset++;place()}
   if(!fruit&&time%840===0){dots.forEach(d=>d.y+=32);range(14).forEach(i=>dots.push({x:45+i*30,y:34,v:rand()}))}
   if(ball){ball.x+=ball.vx;ball.y+=ball.vy;if(ball.x<15||ball.x>465)ball.vx*=-1;
    const i=dots.findIndex(d=>dist(d,ball)<28);if(i>=0)hit(i);else if(ball.y<=30){if(!fruit)hit(0);else ball=null}}
   if(dots.some(d=>d.y>=245))end()
  },draw(){
   if(fruit)for(let i=0;i<97;i++){const a=path(i-offset),b=path(i+1-offset);line(a.x,a.y,b.x,b.y,'#643b4c',23)}
   line(20,244,460,244,'#e7515a');line(240,280,240+Math.sin(angle)*102,280-Math.cos(angle)*102,'#def9',2);
   dots.forEach(d=>orb(d.x,d.y,14,d.v,img));orb(ball?.x??240,ball?.y??280,16,now,img);orb(310,280,12,next,img);label('NEXT',360,285)
  }};
 }
 function atoms(){
  let a=range(49).map(i=>(i+Math.floor(i/7))%5),sel=-1,cursor=0,moves=12;
  a[1]=2;a[2]=0;a[8]=0;
  function matches(){
   const m=new Set();
   for(let i=0;i<49;i++)for(const d of [1,7])if((d===1?i%7<5:i<35)&&a[i]===a[i+d]&&a[i]===a[i+2*d]){m.add(i);m.add(i+d);m.add(i+2*d)}
   return m
  }
  function choose(i){
   if(i<0||i>=49)return;
   cursor=i;
   if(sel===i){sel=-1;return}
   if(sel<0||Math.abs(sel%7-i%7)+Math.abs(Math.floor(sel/7)-Math.floor(i/7))!==1){sel=i;return}
   const swap=()=>[a[i],a[sel]]=[a[sel],a[i]];
   swap();let m=matches();
   if(!m.size)swap();else{moves--;while(m.size){score(m.size*10);for(const j of m)a[j]=rand();m=matches()}if(!moves)end('Experiment complete')}
   sel=-1
  }
  return {step(){},tap(x,y){if(x>=100&&x<380&&y>=20&&y<300)choose(Math.floor((x-100)/40)+7*Math.floor((y-20)/40))},key(k){if(k==='Space')choose(cursor);else cursor=clamp(cursor+({'←':-1,'→':1,'↑':-7,'↓':7}[k]||0),0,48)},draw(){
   a.forEach((v,i)=>{const x=120+40*(i%7),y=40+40*Math.floor(i/7);rect(x-19,y-19,38,38,i===sel?'#fdb13d':i===cursor?'#697495':'#18243e');orb(x,y,18,v,'atomlab/atoms')});
   label('MOVES',48,150,ink[3]);label(moves,48,174);label('SWAP',431,150,ink[4]);label('PAIRS',431,170)
  }};
 }
 function pinball(){
  let x=378,y=584,vx=0,vy=0,power=0,live=false;
  const bumpers=[[144,184],[224,184],[184,244],[116,360],[252,360]];
  return {release(k){if(k==='Space'&&!live){live=true;vy=-15-power*.15}},key(){},step(){
   if(!live){if(keys.Space)power=Math.min(100,power+2);return}
   vy=Math.min(15,vy+.16);x+=vx;y+=vy;
   if(x>352&&y<130){vx=-6;vy=-3}
   if(y<38){vy=Math.abs(vy);vx=-4}
   if(x<18){vx=Math.abs(vx);x=18}
   if(x>342&&vx>0){vx=-vx;x=342}
   for(const [a,b] of bumpers){const dx=x-a,dy=y-b,r=Math.hypot(dx,dy)||1;
    if(r<31){x=a+32*dx/r;y=b+32*dy/r;vx=dx/r*9;vy=dy/r*9;score(50)}}
   if(y>506&&y<600&&x<352){
    if(x<110&&y>506+x*.68){vx=5;vy=3}
    if(x>258&&y>506+(360-x)*.68){vx=-5;vy=3}
   }
   if(y>536&&y<615&&vy>0&&x<352&&x>80&&x<288&&keys[x<184?'Z':'M']){vy=-13;vx=(184-x)*.05;score()}
   if(y>680)end()
  },draw(){
   const img=images['pinball/table'];
   if(img.naturalWidth)ctx.drawImage(img,0,0,400,680,146,0,188,320);
   ctx.save();ctx.translate(146,0);ctx.scale(.47,.47);
   for(const [a,b] of bumpers){dot(a,b,20,ink[4]);dot(a,b,14,'#233461')}
   line(110,580,174,keys.Z?536:610,ink[1],14);line(258,580,194,keys.M?536:610,ink[1],14);dot(x,y,11,'white');ctx.restore();
   label('Z',75,260,keys.Z?ink[3]:ink[4],26);label('M',405,260,keys.M?ink[3]:ink[4],26);label('POWER',74,135);rect(30,149,88,8,'#263345');rect(30,149,power*.88,8,ink[1]);label('BUMPER',406,135);label('+50',406,161,ink[1])
  }};
 }
 const factory=[stack,()=>shooter(false),mazeMuncher,snake,bricks,()=>shooter(true),()=>bubbles(false),()=>bubbles(true),atoms,pinball];
 function paint(){
  rect(0,0,480,320,'#080e1c');
  for(let i=0;i<90;i++)rect((i*137)%480,(i*i*13)%320,2,2,'#7094ae66');
  game.draw();
  $('output').textContent=String(points).padStart(5,'0');
  if(id===2&&!playing&&!over){label(time?'RESUME':'▶ PLAY',49,61,ink[3],12);return}
  if(!playing){rect(0,0,480,320,'#04081533');rect(106,133,268,54,'#090c17ef');rect(106,133,4,54,'#ff484f');label(over?'PLAY AGAIN':time?'RESUME':library[id][0].toUpperCase(),240,155,'#fff',17);label('▶ '+(over?'RETRY':'TAP TO PLAY'),240,175,ink[1],12)}
 }
 function tick(now){
  if(!playing||!root.isConnected)return;
  if(!last)last=now;
  if(now-last>=16){let n=Math.min(4,Math.floor((now-last)/(1000/60)));last+=n*1000/60;if(now-last>100)last=now;while(n--&&playing){time++;game.step()}paint()}
  if(playing)frame=requestAnimationFrame(tick);
 }
 function toggle(){
  if(over)select(id);
  playing=!playing;keys={};last=0;cancelAnimationFrame(frame);run.textContent=playing?'Pause':'Play';
  if(playing){canvas.focus({preventScroll:true});frame=requestAnimationFrame(tick)}paint()
 }
 function press(k){
  if(k==='P'||k==='Escape'&&playing){toggle();return}
  if(!playing||!library[id][2].includes(k)&&!(id===8&&['←','→','↑','↓','Space'].includes(k))&&!(id===0&&['Z','X'].includes(k)))return;
  keys[k]=true;game.key(k);if(over)paint()
 }
 function release(k){if(keys[k])game.release?.(k);delete keys[k]}
 function select(i){
  cancelAnimationFrame(frame);playing=false;over=false;keys={};id=i;points=time=0;game=factory[i]();run.textContent='Play';
  canvas.setAttribute('aria-label',library[i][0]+' practice. '+library[i][1]);hint.textContent=library[i][1];
  root.querySelectorAll('.cab-list button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  $('.keys').replaceChildren();
  for(const k of library[i][2]){
   const b=document.createElement('button');b.textContent=k;
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(!playing)toggle();press(k)};
   b.onlostpointercapture=()=>release(k);b.onclick=e=>{if(!e.detail){press(k);release(k)}};$('.keys').append(b)
  }
  paint()
 }
 library.forEach(([title],i)=>{
  const b=document.createElement('button');b.textContent=title;b.onclick=()=>select(i);$('.cab-list').append(b);
  const heading=document.getElementById(title.toLowerCase().replaceAll(' ','-'));
  if(heading&&!heading.nextElementSibling?.classList.contains('cab-jump')){
   const jump=document.createElement('button');jump.textContent='▶ Try '+title;jump.className='cab-jump';
   jump.onclick=()=>{select(i);root.scrollIntoView({block:'center'});run.focus({preventScroll:true})};heading.after(jump)
  }
 });
 const localKey=e=>({ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',' ':'Space',a:'←',d:'→',w:'↑',s:'↓',Escape:'Escape'}[e.key]||e.key.toUpperCase());
 canvas.onkeydown=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab')return;
  const k=localKey(e);
  if(!['←','→','↑','↓','Space','M','Z','X','P','Escape','Enter'].includes(k))return;
  e.preventDefault();e.stopPropagation();
  if(e.repeat&&!([0,8].includes(id)&&['←','→','↓'].includes(k)))return;
  if(k==='Enter'||!playing&&k==='Space')toggle();else press(k)
 };
 canvas.onkeyup=e=>release(localKey(e));
 function coords(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*480/r.width,(e.clientY-r.top)*320/r.height]}
 canvas.onpointerdown=e=>{if(!playing){toggle();return}canvas.focus({preventScroll:true});game.tap?.(...coords(e));if(over)paint()};
 canvas.onpointermove=e=>{if(playing&&e.pointerType==='mouse')game.move?.(...coords(e))};
 run.onclick=toggle;$('.reset').onclick=()=>select(id);
 const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting&&playing)toggle()});
 observer.observe(root);
 const blur=()=>{if(playing)toggle()};
 window.addEventListener('blur',blur);
 select(0);
 return ()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('blur',blur)}
}
let cleanup;
function init(){
 const root=document.querySelector('[data-sports-demo]');
 if(root?.dataset.ready)return;
 cleanup?.();cleanup=null;
 if(!root)return;
 root.dataset.ready='yes';
 cleanup=root.dataset.sportsDemo==='arcade'?arcade(root):dojo(root);
}
window.document$?.subscribe(init);init();
})();

