// Tidebound procedural art: tiles, heroes, NPCs, enemies, backgrounds.
const THEMES={
 reef:{void:'#0b3a52',floor:['#e8d6a6','#dcc893'],path:'#f3e6c0',wall:['#2f8f8a','#1f6a6a'],water:'#1b7fa6',deco:'lily',block:'coral',amb:'bubbles',bg:['#3fb6c9','#0e5a7a']},
 kelp:{void:'#0a3328',floor:['#3f7a5c','#376f53'],path:'#5c9471',wall:['#1d4a36','#123326'],water:'#145a6e',deco:'weed',block:'rock',amb:'bubbles',bg:['#2f8f74','#0b3b33']},
 wreck:{void:'#0c1d2b',floor:['#5a4a3a','#514233'],path:'#6e5a45',wall:['#2c3d4a','#1d2a34'],water:'#0f3550',deco:'plank',block:'barrel',amb:'bubbles',bg:['#22506a','#0a1a28']},
 glimmer:{void:'#070d24',floor:['#273a6b','#22335f'],path:'#34508f',wall:['#14204a','#0c1433'],water:'#0d1f4a',deco:'glow',block:'crystal',amb:'motes',bg:['#1b2d66','#050a1e']},
 trench:{void:'#03060f',floor:['#1b2433','#18202d'],path:'#243044',wall:['#0b111c','#060a12'],water:'#040a18',deco:'bone',block:'stal',amb:'motes',bg:['#0f1a33','#010308']},
 vents:{void:'#1a0905',floor:['#3a2a26','#33241f'],path:'#4a3530',wall:['#201311','#140b09'],water:'#ff5a1f',lava:true,deco:'crack',block:'vent',amb:'embers',bg:['#5a1e10','#120504']},
 ash:{void:'#120607',floor:['#4a3a3a','#433434'],path:'#5c4848',wall:['#231314','#170b0c'],water:'#3d3346',deco:'ashpile',block:'stal',amb:'ash',bg:['#4b2328','#0d0405']},
 gate:{void:'#0d0410',floor:['#3a2333','#33202d'],path:'#4e2e44',wall:['#1d0d1b','#130812'],water:'#ff3d2e',lava:true,deco:'rune',block:'pillar',amb:'embers',bg:['#5a1530','#0a0208']},
 throne:{void:'#050208',floor:['#22182e','#1e1528'],path:'#3a2a4a',wall:['#0e0816','#07040c'],water:'#2a0a3a',deco:'rune',block:'pillar',amb:'motes',bg:['#2a0f3e','#020005']}};
const LEGEND={'#':'wall','.':'floor',',':'path','~':'water','=':'bridge','*':'deco','o':'block','H':'house','^':'roof','L':'lava'};
const hash=(x,y,s=0)=>{let h=x*374761393+y*668265263+s*982451653;h=(h^(h>>>13))*1274126177;return((h^(h>>>16))>>>0)/4294967296};
function shade(hex,a){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=a<0?0:255,p=Math.abs(a);r=Math.round(r+(f-r)*p);g=Math.round(g+(f-g)*p);b=Math.round(b+(f-b)*p);return`rgb(${r},${g},${b})`}
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)}
function ell(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),0,0,7);c.fill()}
function tileAt(M,x,y){return M.tiles[y]&&M.tiles[y][x]||'wall'}

function drawTile(c,M,x,y,S,t){const T=THEMES[M.theme],k=tileAt(M,x,y),px=x*S,py=y*S,h=hash(x,y);
 const floor=()=>{c.fillStyle=h<.5?T.floor[0]:T.floor[1];c.fillRect(px,py,S,S);if(h>.7){c.fillStyle='rgba(0,0,0,.08)';c.fillRect(px+(h*97%1)*S*.7,py+(h*53%1)*S*.7,3,2)}if(h<.12){c.fillStyle='rgba(255,255,255,.08)';c.fillRect(px+S*.3,py+S*.6,2,2)}};
 if(k==='floor'){floor();return}
 if(k==='path'){c.fillStyle=T.path;c.fillRect(px,py,S,S);c.fillStyle='rgba(0,0,0,.06)';if(h>.5)c.fillRect(px+4,py+S*.5,S*.3,2);return}
 if(k==='wall'||k==='house'){const below=tileAt(M,x,y+1);const face=below!=='wall'&&below!=='house'&&below!=='roof';
  if(k==='house'){c.fillStyle='#f2c6b4';c.fillRect(px,py,S,S);c.fillStyle='#e0a995';c.fillRect(px,py+S-4,S,4);if(h<.35){c.fillStyle='#ffe39a';rr(c,px+9,py+8,14,12,3);c.fill();c.fillStyle='#3d6f8a';c.fillRect(px+15,py+8,2,12)}else if(h>.8){c.fillStyle='#8a5a44';rr(c,px+9,py+6,14,S-6,5);c.fill()}return}
  c.fillStyle=face?T.wall[1]:T.wall[0];c.fillRect(px,py,S,S);
  if(face){c.fillStyle=T.wall[0];c.fillRect(px,py,S,S*.35);c.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<3;i++)c.fillRect(px+((h*(i+3)*31)%1)*S*.8,py+S*.45+i*6,S*.2,2)}
  else{c.fillStyle='rgba(255,255,255,.05)';if(h>.6)c.fillRect(px+5,py+5,S*.4,3)}
  if(M.theme==='reef'&&!face&&h>.75){c.fillStyle='#ff8fab';c.beginPath();c.arc(px+S/2,py+S/2,4,0,7);c.fill()}return}
 if(k==='roof'){c.fillStyle='#d9534f';c.fillRect(px,py,S,S);c.fillStyle='#c0433f';for(let i=0;i<4;i++)c.fillRect(px,py+i*8+6,S,2);c.fillStyle='rgba(255,255,255,.15)';c.fillRect(px,py,S,3);return}
 if(k==='water'||k==='lava'){const lav=k==='lava'||T.lava;const col=lav?(k==='lava'?'#ff5a1f':T.water):T.water;c.fillStyle=col;c.fillRect(px,py,S,S);
  const ph=t*1.6+x*.7+y*1.3;c.fillStyle=lav?'rgba(255,230,120,.45)':'rgba(255,255,255,.16)';c.fillRect(px+((Math.sin(ph)+1)/2)*S*.6,py+S*.3,S*.3,2);c.fillRect(px+((Math.cos(ph*.8)+1)/2)*S*.5,py+S*.7,S*.25,2);
  const up=tileAt(M,x,y-1);if(up!=='water'&&up!=='lava'&&up!=='bridge'){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(px,py,S,5)}return}
 if(k==='bridge'){c.fillStyle=T.water;c.fillRect(px,py,S,S);c.fillStyle='#9a6b45';c.fillRect(px,py+2,S,S-4);c.fillStyle='#7d5435';for(let i=0;i<4;i++)c.fillRect(px+i*8,py+2,1.5,S-4);return}
 floor();
 if(k==='deco')drawDeco(c,T.deco,px,py,S,t,h,x);
 if(k==='block')drawBlock(c,T.block,px,py,S,t,h)}
function drawDeco(c,d,px,py,S,t,h,x){const mx=px+S/2,my=py+S*.75;
 if(d==='lily'){const sw=Math.sin(t*1.5+x)*2;c.strokeStyle='#4aa37a';c.lineWidth=2;c.beginPath();c.moveTo(mx,my);c.quadraticCurveTo(mx+sw,my-8,mx+sw*1.5,my-14);c.stroke();for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.5;c.strokeStyle=h>.5?'#ff8fab':'#c77dff';c.beginPath();c.moveTo(mx+sw*1.5,my-14);c.quadraticCurveTo(mx+sw*1.5+Math.cos(a)*6,my-14+Math.sin(a)*6-2,mx+sw*1.5+Math.cos(a)*9,my-14+Math.sin(a)*9+3);c.stroke()}}
 else if(d==='weed'){c.strokeStyle=h>.5?'#7cc46a':'#5aa055';c.lineWidth=3;c.lineCap='round';for(let i=0;i<3;i++){const bx=px+8+i*8,sw=Math.sin(t*1.8+x+i)*4;c.beginPath();c.moveTo(bx,py+S);c.quadraticCurveTo(bx+sw,py+S*.5,bx+sw*1.4,py+4+i*3);c.stroke()}}
 else if(d==='plank'){c.fillStyle='#7a5a3c';c.save();c.translate(mx,my-4);c.rotate(h*3);c.fillRect(-10,-2,20,4);c.restore()}
 else if(d==='glow'){const a=.5+Math.sin(t*2+h*9)*.3;c.fillStyle=`rgba(120,220,255,${a})`;c.beginPath();c.arc(mx,my-4,3,0,7);c.fill();c.fillStyle=`rgba(120,220,255,${a*.25})`;c.beginPath();c.arc(mx,my-4,8,0,7);c.fill()}
 else if(d==='bone'){c.strokeStyle='#cfc6b0';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(mx-8,my-2);c.lineTo(mx+8,my-6);c.stroke();ell(c,mx-9,my-2,3,3,'#cfc6b0');ell(c,mx+9,my-6,3,3,'#cfc6b0')}
 else if(d==='crack'){c.strokeStyle=`rgba(255,${120+Math.sin(t*3+h*7)*60|0},40,.9)`;c.lineWidth=2;c.beginPath();c.moveTo(px+4,py+S*.4);c.lineTo(mx,my-6);c.lineTo(mx+4,my);c.lineTo(px+S-4,py+S*.6);c.stroke()}
 else if(d==='ashpile'){ell(c,mx,my-2,10,4,'#2b2222');ell(c,mx-2,my-4,6,3,'#5a4a4a')}
 else if(d==='rune'){const a=.4+Math.sin(t*2+h*8)*.3;c.strokeStyle=`rgba(255,80,120,${a})`;c.lineWidth=1.5;c.beginPath();c.arc(mx,py+S/2,8,0,7);c.moveTo(mx,py+S/2-8);c.lineTo(mx+6,py+S/2+5);c.lineTo(mx-6,py+S/2+5);c.closePath();c.stroke()}}
function drawBlock(c,b,px,py,S,t,h){const mx=px+S/2,by=py+S-3;ell(c,mx,by,12,4,'rgba(0,0,0,.25)');
 if(b==='coral'){c.strokeStyle='#ff6f61';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(mx,by);c.lineTo(mx,by-18);c.moveTo(mx,by-10);c.lineTo(mx-8,by-20);c.moveTo(mx,by-13);c.lineTo(mx+8,by-24);c.stroke();ell(c,mx-8,by-21,3,3,'#ffb0a8');ell(c,mx+8,by-25,3,3,'#ffb0a8')}
 else if(b==='rock'){ell(c,mx,by-9,13,11,'#556b5e');ell(c,mx-3,by-13,6,4,'#6f8a7a')}
 else if(b==='barrel'){rr(c,mx-9,by-22,18,22,4);c.fillStyle='#8a5a3a';c.fill();c.fillStyle='#4a3a2a';c.fillRect(mx-9,by-17,18,2);c.fillRect(mx-9,by-7,18,2)}
 else if(b==='crystal'){c.fillStyle='#6fd3ff';c.beginPath();c.moveTo(mx,by-26);c.lineTo(mx+7,by-8);c.lineTo(mx,by);c.lineTo(mx-7,by-8);c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(mx,by-26);c.lineTo(mx-3,by-8);c.lineTo(mx-7,by-8);c.fill()}
 else if(b==='stal'){c.fillStyle='#3a3340';c.beginPath();c.moveTo(mx-10,by);c.lineTo(mx-2,by-28);c.lineTo(mx+3,by-18);c.lineTo(mx+10,by);c.fill()}
 else if(b==='vent'){ell(c,mx,by-6,11,8,'#2a1a16');ell(c,mx,by-10,6,3,'#ff6a2a');const p=(t*1.2+h)%1;c.fillStyle=`rgba(90,80,80,${.5-p*.5})`;c.beginPath();c.arc(mx+Math.sin(t+h*9)*3,by-14-p*20,4+p*6,0,7);c.fill()}
 else if(b==='pillar'){c.fillStyle='#4a2f45';c.fillRect(mx-8,by-30,16,30);c.fillStyle='#6a4565';c.fillRect(mx-10,by-32,20,5);c.fillStyle=`rgba(255,60,100,${.4+Math.sin(t*2+h*5)*.3})`;c.fillRect(mx-2,by-24,4,10)}}

// ---------------- entities ----------------
function drawEntity(c,e,px,py,S,t,G){const mx=px+S/2,by=py+S-3;
 if(e.sprite==='greatlily'){const lit=G.flags.b6,g=lit?.8+Math.sin(t*2)*.2:.15+Math.sin(t*.8)*.05;if(lit){const rg=c.createRadialGradient(mx,by-70,4,mx,by-70,90);rg.addColorStop(0,'rgba(255,214,227,.55)');rg.addColorStop(1,'rgba(255,214,227,0)');c.fillStyle=rg;c.fillRect(mx-90,by-160,180,180)}
  ell(c,mx,by,18,5,'rgba(0,0,0,.3)');c.strokeStyle='#3f8a5a';c.lineWidth=7;c.beginPath();c.moveTo(mx,by);c.quadraticCurveTo(mx+Math.sin(t*.7)*6,by-40,mx,by-66);c.stroke();
  for(let i=0;i<11;i++){const a=-Math.PI/2+(i-5)*.3+Math.sin(t*1.2+i)*.06,L=34+(i%3)*8,droop=lit?0:16;c.strokeStyle=lit?(i%2?'#ff8fab':'#ffd6e3'):(i%2?'#7a5a6a':'#5a4a5a');c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(mx,by-66);
   c.quadraticCurveTo(mx+Math.cos(a)*L*.7,by-66+Math.sin(a)*L*.7-8+droop,mx+Math.cos(a)*L,by-66+Math.sin(a)*L*.5+droop*1.6);c.stroke()}
  ell(c,mx,by-66,7,7,`rgba(255,240,245,${g})`);return}
 if(e.kind==='chest'){const open=G.chests[e.id];ell(c,mx,by,11,3,'rgba(0,0,0,.3)');rr(c,mx-10,by-15,20,14,3);c.fillStyle='#b07a3c';c.fill();c.fillStyle='#e8b24a';c.fillRect(mx-10,by-10,20,2);
  if(open){c.fillStyle='#3a2414';c.fillRect(mx-9,by-18,18,4)}else{rr(c,mx-10,by-20,20,7,3);c.fillStyle='#c68a46';c.fill();c.fillStyle='#ffd166';c.fillRect(mx-2,by-14,4,4);if(Math.sin(t*3+e.x)>.85){c.fillStyle='#fff';c.fillRect(mx+5,by-20,2,2)}}return}
 if(e.kind==='shrine'){const g=.6+Math.sin(t*2)*.25;c.fillStyle=`rgba(255,143,171,${g*.25})`;c.beginPath();c.arc(mx,by-14,18,0,7);c.fill();ell(c,mx,by-2,11,4,'#8a8fa8');c.fillStyle='#b9bed6';c.fillRect(mx-6,by-12,12,10);
  for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.42+Math.sin(t*1.5+i)*.08;c.strokeStyle=i%2?'#ff8fab':'#ffd6e3';c.lineWidth=2;c.beginPath();c.moveTo(mx,by-13);c.quadraticCurveTo(mx+Math.cos(a)*8,by-13+Math.sin(a)*10,mx+Math.cos(a)*12,by-16+Math.sin(a)*12+4);c.stroke()}
  ell(c,mx,by-14,3,3,`rgba(255,255,255,${g})`);return}
 if(e.kind==='warp'){if(e.sprite==='stairsDown'){c.fillStyle='rgba(0,0,0,.55)';c.fillRect(px+3,py+3,S-6,S-6);for(let i=0;i<4;i++){c.fillStyle=`rgba(255,255,255,${.25-i*.05})`;c.fillRect(px+5+i*2,py+6+i*5,S-10-i*4,3)}
   const g=.5+Math.sin(t*3)*.3;c.strokeStyle=`rgba(255,209,102,${g})`;c.lineWidth=2;c.strokeRect(px+2,py+2,S-4,S-4)}
  else if(e.sprite==='stairsUp'){c.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<4;i++)c.fillRect(px+4,py+4+i*6,S-8,3);c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(mx,py+3);c.lineTo(mx+5,py+9);c.lineTo(mx-5,py+9);c.fill()}
  else if(e.sprite==='portal'){const g=.5+Math.sin(t*3)*.3;c.fillStyle=`rgba(255,80,60,${g*.4})`;ell(c,mx,py+S/2,13,15,`rgba(255,80,60,${g*.4})`);c.strokeStyle=`rgba(255,180,120,${g})`;c.lineWidth=2;c.beginPath();c.ellipse(mx,py+S/2,10,13,0,0,7);c.stroke()}
  else if(e.sprite==='edge'){const g=.25+Math.sin(t*3+e.x+e.y)*.15;c.fillStyle=`rgba(255,255,255,${g})`;c.fillRect(px,py,S,S)}return}
 if(e.kind==='sign'){c.fillStyle='#7a5535';c.fillRect(mx-2,by-14,4,14);rr(c,mx-11,by-24,22,13,2);c.fillStyle='#a8784c';c.fill();c.fillStyle='#5a3a20';c.fillRect(mx-7,by-20,14,1.5);c.fillRect(mx-7,by-16,10,1.5);return}
 if(e.kind==='boss'){drawEnemy(c,e.sprite,mx,by,.42,t,ENEMIES_COL(e.sprite),false,true);return}
 if(e.kind==='npc')drawNPC(c,e,mx,by,t)}
function ENEMIES_COL(art){for(const k in ENEMIES)if(ENEMIES[k].art===art)return ENEMIES[k].col;return['#888','#ccc']}
function drawNPC(c,e,mx,by,t){const L=e.look||{},b=Math.sin(t*2+e.x)*1,col=L.col||'#7fb8ff',face=e.face||'down';ell(c,mx,by,10,3,'rgba(0,0,0,.28)');const y=by+b;
 const eyes=(x,y,sz=1.6)=>{if(face==='up')return;const o=face==='left'?-2:face==='right'?2:0;ell(c,x-3+o,y,sz,sz*1.3,'#1a1a2e');ell(c,x+3+o,y,sz,sz*1.3,'#1a1a2e')};
 const T=L.type||'merfolk';
 if(T==='fish'){ell(c,mx,y-12,11,8,col);c.fillStyle=shade(col,-.2);c.beginPath();c.moveTo(mx+9,y-12);c.lineTo(mx+16,y-18+Math.sin(t*6)*2);c.lineTo(mx+16,y-6-Math.sin(t*6)*2);c.fill();ell(c,mx-4,y-14,2.5,2.5,'#fff');ell(c,mx-4,y-14,1.2,1.2,'#000')}
 else if(T==='crab'){ell(c,mx,y-8,11,7,col);c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(mx-9,y-9);c.lineTo(mx-15,y-16);c.moveTo(mx+9,y-9);c.lineTo(mx+15,y-16);c.stroke();ell(c,mx-15,y-17,4,3,col);ell(c,mx+15,y-17,4,3,col);ell(c,mx-3,y-14,1.6,2.4,'#000');ell(c,mx+3,y-14,1.6,2.4,'#000')}
 else if(T==='ghost'){c.fillStyle=`rgba(200,230,255,${.65+Math.sin(t*2)*.15})`;c.beginPath();c.moveTo(mx-10,y-2);c.lineTo(mx-10,y-18);c.arc(mx,y-18,10,Math.PI,0);c.lineTo(mx+10,y-2);for(let i=0;i<4;i++)c.lineTo(mx+10-i*5-2.5,y-2-(i%2?0:4));c.fill();eyes(mx,y-18)}
 else if(T==='imp'){ell(c,mx,y-10,9,10,col);c.fillStyle=col;c.beginPath();c.moveTo(mx-7,y-16);c.lineTo(mx-10,y-26);c.lineTo(mx-3,y-19);c.moveTo(mx+7,y-16);c.lineTo(mx+10,y-26);c.lineTo(mx+3,y-19);c.fill();eyes(mx,y-12);ell(c,mx,y-6,3,1.5,'#3a0a0a')}
 else if(T==='ferryman'){c.fillStyle='#2b2633';c.beginPath();c.moveTo(mx-11,y);c.lineTo(mx-7,y-26);c.arc(mx,y-26,7,Math.PI,0);c.lineTo(mx+11,y);c.fill();ell(c,mx,y-24,5,5,'#0a0a10');ell(c,mx-2,y-24,1.3,1.3,'#ffd166');ell(c,mx+2,y-24,1.3,1.3,'#ffd166');c.strokeStyle='#8a6a4a';c.lineWidth=2;c.beginPath();c.moveTo(mx+12,y-34);c.lineTo(mx+12,y+2);c.stroke()}
 else if(T==='lantern'){ell(c,mx,y-12,10,11,col);c.strokeStyle=col;c.lineWidth=1.5;c.beginPath();c.moveTo(mx,y-22);c.quadraticCurveTo(mx+6,y-32,mx+9,y-27);c.stroke();ell(c,mx+9,y-26,3,3,`rgba(140,240,255,${.7+Math.sin(t*4)*.3})`);eyes(mx,y-13)}
 else{// merfolk / person
  const skin=L.skin||'#f4c9a8',hair=L.hair||'#3a5a8a';c.fillStyle=col;c.beginPath();c.moveTo(mx-8,y);c.quadraticCurveTo(mx-9,y-14,mx-6,y-16);c.lineTo(mx+6,y-16);c.quadraticCurveTo(mx+9,y-14,mx+8,y);c.fill();
  if(L.tail){c.fillStyle=L.tail;c.beginPath();c.moveTo(mx-6,y-4);c.lineTo(mx+6,y-4);c.lineTo(mx+9+Math.sin(t*3)*2,y+1);c.lineTo(mx-9+Math.sin(t*3)*2,y+1);c.fill()}
  ell(c,mx,y-22,7.5,7.5,skin);c.fillStyle=hair;c.beginPath();c.arc(mx,y-23,8,Math.PI*1.05,Math.PI*1.95);c.fill();if(L.elder){c.fillStyle='#eee';c.beginPath();c.arc(mx,y-23,8,Math.PI,0);c.fill();ell(c,mx,y-15,4,3,'#eee')}
  if(face==='up'){c.fillStyle=L.elder?'#eee':hair;c.beginPath();c.arc(mx,y-22,8,0,7);c.fill()}else eyes(mx,y-21,1.3)
  if(L.hat){c.fillStyle=L.hat;c.fillRect(mx-9,y-30,18,3);c.fillRect(mx-6,y-36,12,7)}}}

// ---------------- heroes ----------------
function drawHero(c,id,x,y,s,t,pose,dir,flash){c.save();c.translate(x,y);const side=dir==='left'?-1:1;
 let bob=0,lean=0,sy=1,rot=0;const ph=t*10;
 if(pose==='idle')bob=Math.sin(t*3+(id==='pip'?1:id==='nyx'?2:0))*1.5;
 else if(pose==='walk')bob=-Math.abs(Math.sin(ph))*3;else if(pose==='attack')lean=.25;else if(pose==='cast'){bob=-4+Math.sin(t*12)*1}else if(pose==='hurt')lean=-.3;else if(pose==='win')bob=-Math.abs(Math.sin(t*7))*10;
 ell(c,0,0,18*s,5*s,'rgba(0,0,0,.28)');
 if(pose==='ko'){rot=Math.PI/2*side;c.translate(0,-8*s)}
 c.scale(s*side,s*sy);c.rotate(rot+lean);c.translate(0,bob);
 if(flash){c.filter='brightness(3)'}
 const back=dir==='up';const walkSw=pose==='walk'?Math.sin(ph):0;
 if(id==='sera')drawSera(c,t,pose,back,walkSw);else if(id==='pip')drawPip(c,t,pose,back,walkSw);else drawNyx(c,t,pose,back,walkSw);
 c.filter='none';c.restore()}
function drawSera(c,t,pose,back,sw){// sea-lily-haired girl with a coral blade
 // legs
 c.fillStyle='#2b4a6b';c.fillRect(-6,-16,5,16+sw*0);c.fillRect(1,-16,5,16);c.fillStyle='#1d2f45';c.fillRect(-7+sw*2,-3,6,3);c.fillRect(1-sw*2,-3,6,3);
 // tunic
 c.fillStyle='#2ec4b6';c.beginPath();c.moveTo(-11,-14);c.lineTo(-8,-38);c.lineTo(8,-38);c.lineTo(11,-14);c.fill();c.fillStyle='#1f9e93';c.fillRect(-10,-22,20,3);c.fillStyle='#ffd166';c.fillRect(-2,-22,4,3);
 // arms + blade
 const atk=pose==='attack',cast=pose==='cast'||pose==='win';
 c.fillStyle='#f4c9a8';
 if(cast){c.save();c.translate(-8,-34);c.rotate(-2.6);c.fillRect(-2,0,4,13);c.restore();c.save();c.translate(8,-34);c.rotate(2.6);c.fillRect(-2,0,4,13);c.restore();
  const g=.5+Math.sin(t*10)*.3;ell(c,0,-60,9+g*4,9+g*4,`rgba(255,214,227,${g*.5})`);ell(c,0,-60,4,4,'#fff')}
 else{c.save();c.translate(-9,-35);c.rotate(.15+sw*.3);c.fillRect(-2,0,4,14);c.restore();
  c.save();c.translate(9,-35);c.rotate(atk?-2.2:-.25-sw*.3);c.fillRect(-2,0,4,13);c.translate(0,13);c.rotate(atk?.6:0);
  c.fillStyle='#ff6f61';c.beginPath();c.moveTo(-2,0);c.lineTo(2,0);c.lineTo(1.5,-24);c.lineTo(0,-28);c.lineTo(-1.5,-24);c.fill();c.fillStyle='#ffb0a8';c.fillRect(-.5,-22,1,18);c.fillStyle='#ffd166';c.fillRect(-4,-1,8,3);c.restore()}
 // head
 ell(c,0,-46,10,10,'#f4c9a8');
 // sea-lily hair: crown of swaying tendrils
 const n=9;for(let i=0;i<n;i++){const a=-Math.PI+(i/(n-1))*Math.PI,sway=Math.sin(t*2.2+i*.7)*.18+(pose==='walk'?Math.sin(t*10)*.08:0);const L=16+(i%3)*4;
  const bx=Math.cos(a)*9,byy=-48+Math.sin(a)*9;const ex=bx+Math.cos(a+sway)*L*.9,ey=byy+Math.sin(a+sway)*L*.6+L*.55;
  c.strokeStyle=i%2?'#ff8fab':'#c77dff';c.lineWidth=3.2;c.lineCap='round';c.beginPath();c.moveTo(bx,byy);c.quadraticCurveTo(bx+Math.cos(a+sway)*L*.8,byy+Math.sin(a+sway)*L*.8-4,ex,ey);c.stroke();ell(c,ex,ey,2.2,2.2,'#ffd6e3')}
 c.fillStyle='#ff8fab';c.beginPath();c.arc(0,-48,10.5,Math.PI,0);c.fill();
 if(back){c.fillStyle='#ff8fab';c.beginPath();c.arc(0,-46,10.5,0,7);c.fill();ell(c,0,-50,3,3,'#ffd166');return}
 c.fillStyle='#c77dff';c.beginPath();c.moveTo(-10,-48);c.quadraticCurveTo(-3,-43,0,-49);c.quadraticCurveTo(4,-43,10,-48);c.lineTo(10,-52);c.lineTo(-10,-52);c.fill();
 const blink=Math.sin(t*1.3)>.97;ell(c,-4,-44,1.8,blink?.4:2.4,'#1a1a2e');ell(c,4,-44,1.8,blink?.4:2.4,'#1a1a2e');ell(c,-3.4,-45,.7,.7,'#fff');ell(c,4.6,-45,.7,.7,'#fff');
 ell(c,-7,-41,2,1.2,'rgba(255,120,140,.45)');ell(c,7,-41,2,1.2,'rgba(255,120,140,.45)');c.strokeStyle='#8a3a3a';c.lineWidth=1.2;c.beginPath();if(pose==='hurt'){c.arc(0,-38,2,Math.PI,0)}else c.arc(0,-41,2.2,.2,Math.PI-.2);c.stroke();ell(c,0,-57,2.5,2.5,'#ffd166')}
function drawPip(c,t,pose,back,sw){// hermit crab with a spiral shell
 const atk=pose==='attack';ell(c,0,-6,15,6,'#c2452d');
 for(let i=0;i<3;i++){c.strokeStyle='#a33a25';c.lineWidth=3;const lx=-12+i*4,ph=Math.sin(t*12+i)*(pose==='walk'?3:0);c.beginPath();c.moveTo(lx,-6);c.lineTo(lx-5,ph);c.stroke();c.beginPath();c.moveTo(-lx,-6);c.lineTo(-lx+5,-ph);c.stroke()}
 // shell
 c.save();c.translate(-3,-24);ell(c,0,0,17,16,'#e8d6a6');c.strokeStyle='#b89a66';c.lineWidth=2.5;c.beginPath();for(let a=0;a<12;a+=.2){const r=15-a*1.2;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.stroke();
 if(pose==='cast'||pose==='win'){c.strokeStyle=`rgba(127,227,240,${.5+Math.sin(t*10)*.3})`;c.lineWidth=3;c.beginPath();c.arc(0,0,21,0,7);c.stroke()}c.restore();
 // body + claws
 ell(c,8,-14,9,8,'#e2553a');const cl=atk?-.9:Math.sin(t*3)*.15;
 c.save();c.translate(14,-16);c.rotate(cl);c.fillStyle='#e2553a';ell(c,8,-4,9,6,'#e2553a');ell(c,14,-10,6,4,'#f06a4c');c.fillStyle='#c2452d';c.fillRect(13,-6,6,2);c.restore();
 if(back)return;c.strokeStyle='#c2452d';c.lineWidth=2;c.beginPath();c.moveTo(6,-20);c.lineTo(4,-30);c.moveTo(11,-20);c.lineTo(13,-30);c.stroke();ell(c,4,-31,3,3.4,'#fff');ell(c,13,-31,3,3.4,'#fff');ell(c,4.6,-31,1.5,1.9,'#111');ell(c,13.6,-31,1.5,1.9,'#111');
 c.strokeStyle='#7a2a1a';c.lineWidth=1.3;c.beginPath();c.arc(9,-13,2.5,.2,Math.PI-.2);c.stroke()}
function drawNyx(c,t,pose,back,sw){// lanternfish witch
 const cast=pose==='cast'||pose==='win'||pose==='attack';
 c.fillStyle='#2b1d4a';c.beginPath();c.moveTo(-14,0);c.quadraticCurveTo(-12,-22,-8,-36);c.lineTo(8,-36);c.quadraticCurveTo(12,-22,14,0);c.fill();
 c.fillStyle='#4a2f7a';for(let i=0;i<4;i++){c.beginPath();c.arc(-9+i*6,0,3,Math.PI,0);c.fill()}
 for(let i=0;i<5;i++)ell(c,-8+i*4,-12-(i%2)*4,1.2,1.2,`rgba(140,240,255,${.5+Math.sin(t*3+i)*.4})`);
 c.fillStyle='#bfa6e8';if(cast){c.save();c.translate(-8,-32);c.rotate(-2.4);c.fillRect(-2,0,4,13);c.restore();c.save();c.translate(8,-32);c.rotate(2.4);c.fillRect(-2,0,4,13);c.restore()}
 else{c.save();c.translate(-9,-32);c.rotate(.2);c.fillRect(-2,0,4,12);c.restore();c.save();c.translate(9,-32);c.rotate(-.2);c.fillRect(-2,0,4,12);c.restore()}
 ell(c,0,-44,10,10,'#bfa6e8');
 c.fillStyle='#3a2560';c.beginPath();c.moveTo(-13,-42);c.quadraticCurveTo(-12,-58,0,-60);c.quadraticCurveTo(12,-58,13,-42);c.quadraticCurveTo(6,-50,0,-50);c.quadraticCurveTo(-6,-50,-13,-42);c.fill();
 // lure
 const lx=10+Math.sin(t*2)*3,ly=-74+Math.cos(t*2.5)*2;c.strokeStyle='#3a2560';c.lineWidth=2;c.beginPath();c.moveTo(0,-59);c.quadraticCurveTo(6,-76,lx,ly);c.stroke();
 const g=.65+Math.sin(t*5)*.25+(cast?.3:0);ell(c,lx,ly,9*g,9*g,`rgba(140,240,255,${g*.3})`);ell(c,lx,ly,3.5,3.5,'#e8fdff');
 if(back){c.fillStyle='#3a2560';c.beginPath();c.arc(0,-46,11,0,7);c.fill();return}
 ell(c,-4,-43,2.4,1.6,'#8cf0ff');ell(c,4,-43,2.4,1.6,'#8cf0ff');ell(c,-4,-43,1,1.2,'#1a1030');ell(c,4,-43,1,1.2,'#1a1030');c.strokeStyle='#5a3a8a';c.lineWidth=1.2;c.beginPath();c.moveTo(-2,-38);c.lineTo(2,-38);c.stroke()}

// ---------------- enemies ----------------
function drawEnemy(c,art,x,y,s,t,col,flash,boss){c.save();c.translate(x,y);c.scale(s,s);if(flash)c.filter='brightness(3.5)';const A=col[0],B2=col[1],bb=Math.sin(t*2.4+x*.01);
 ell(c,0,0,(boss?50:26),(boss?10:6),'rgba(0,0,0,.3)');const F=ART[art]||ART.blob;F(c,t,A,B2,bb);c.filter='none';c.restore()}
const eye=(c,x,y,r,col='#fff',pup='#111',dx=0)=>{ell(c,x,y,r,r,col);ell(c,x+dx,y,r*.5,r*.55,pup)};
const ART={
 blob:(c,t,A,B,b)=>{ell(c,0,-18+b*2,22,18,A);eye(c,-7,-22,4);eye(c,7,-22,4)},
 crab:(c,t,A,B,b)=>{for(let i=0;i<3;i++){c.strokeStyle=B;c.lineWidth=4;c.beginPath();c.moveTo(-14+i*5,-12);c.lineTo(-24+i*4,-2+Math.sin(t*10+i)*2);c.moveTo(14-i*5,-12);c.lineTo(24-i*4,-2-Math.sin(t*10+i)*2);c.stroke()}
  ell(c,0,-18+b,22,13,A);ell(c,-5,-24+b,10,4,shade(A,.25));const cw=Math.sin(t*3)*.3;for(const sd of[-1,1]){c.save();c.translate(sd*20,-26);c.rotate(sd*(-.5+cw));ell(c,sd*8,-8,11,8,A);c.fillStyle=B;c.beginPath();c.moveTo(sd*4,-8);c.lineTo(sd*18,-12);c.lineTo(sd*16,-5);c.fill();c.restore()}
  c.strokeStyle=A;c.lineWidth=3;c.beginPath();c.moveTo(-6,-28);c.lineTo(-7,-36);c.moveTo(6,-28);c.lineTo(7,-36);c.stroke();eye(c,-7,-38,4);eye(c,7,-38,4)},
 jelly:(c,t,A,B,b)=>{const y0=-40+b*5;c.globalAlpha=.9;for(let i=0;i<5;i++){c.strokeStyle=B;c.lineWidth=2.5;c.beginPath();c.moveTo(-14+i*7,y0+6);for(let k=1;k<6;k++)c.lineTo(-14+i*7+Math.sin(t*4+k+i)*4,y0+6+k*6);c.stroke()}
  c.fillStyle=A;c.beginPath();c.arc(0,y0+6,20,Math.PI,0);c.quadraticCurveTo(10,y0+12,0,y0+8);c.quadraticCurveTo(-10,y0+12,-20,y0+6);c.fill();ell(c,-6,y0-6,6,4,'rgba(255,255,255,.35)');c.globalAlpha=1;eye(c,-6,y0,3);eye(c,6,y0,3)},
 eel:(c,t,A,B,b)=>{c.lineCap='round';c.strokeStyle=A;c.lineWidth=14;c.beginPath();for(let i=0;i<=12;i++){const yy=-i*5,xx=Math.sin(t*3+i*.6)*10*(i/12);i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke();
  c.strokeStyle=B;c.lineWidth=3;c.beginPath();for(let i=0;i<=12;i++){const yy=-i*5,xx=Math.sin(t*3+i*.6)*10*(i/12)-5;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke();
  const hx=Math.sin(t*3+7.2)*10;ell(c,hx,-62,12,10,A);c.fillStyle='#fff';c.beginPath();c.moveTo(hx-8,-56);c.lineTo(hx-6,-52);c.lineTo(hx-4,-56);c.moveTo(hx+4,-56);c.lineTo(hx+6,-52);c.lineTo(hx+8,-56);c.fill();eye(c,hx-5,-65,3,'#ffd166');eye(c,hx+5,-65,3,'#ffd166')},
 thorneel:(c,t,A,B,b)=>{c.lineCap='round';const pts=[];for(let i=0;i<=16;i++){pts.push([Math.sin(t*2.4+i*.55)*22*(i/16),-i*6.5])}
  c.strokeStyle=A;c.lineWidth=22;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.fillStyle=B;pts.forEach(([x,y],i)=>{if(i%2&&i<15){c.beginPath();c.moveTo(x-10,y);c.lineTo(x-20,y-6);c.lineTo(x-9,y-5);c.fill();c.beginPath();c.moveTo(x+10,y);c.lineTo(x+20,y-6);c.lineTo(x+9,y-5);c.fill()}});
  const[hx,hy]=pts[16];ell(c,hx,hy-6,20,15,A);c.fillStyle='#fff';for(let i=0;i<5;i++){c.beginPath();c.moveTo(hx-12+i*6,hy+2);c.lineTo(hx-9+i*6,hy+9);c.lineTo(hx-6+i*6,hy+2);c.fill()}eye(c,hx-8,hy-10,5,'#ffd166','#300');eye(c,hx+8,hy-10,5,'#ffd166','#300');
  c.fillStyle='#4a8a3a';for(let i=0;i<3;i++){c.beginPath();c.moveTo(hx-12+i*12,hy-18);c.lineTo(hx-8+i*10,hy-34-i%2*6);c.lineTo(hx-4+i*10,hy-18);c.fill()}},
 urchin:(c,t,A,B,b)=>{const r=16;c.strokeStyle=B;c.lineWidth=2.5;for(let i=0;i<22;i++){const a=i/22*Math.PI*2+t*.3,L=r+10+Math.sin(t*5+i)*2;c.beginPath();c.moveTo(Math.cos(a)*r,-r-4+Math.sin(a)*r);c.lineTo(Math.cos(a)*L,-r-4+Math.sin(a)*L);c.stroke()}ell(c,0,-20,r,r,A);eye(c,-5,-22,3.5);eye(c,5,-22,3.5)},
 fish:(c,t,A,B,b)=>{const y0=-30+b*4;c.save();c.translate(0,y0);c.fillStyle=B;c.beginPath();c.moveTo(16,0);c.lineTo(30,-12+Math.sin(t*8)*3);c.lineTo(30,12-Math.sin(t*8)*3);c.fill();ell(c,0,0,22,15,A);c.fillStyle=B;c.beginPath();c.moveTo(-4,-14);c.lineTo(8,-24);c.lineTo(10,-12);c.fill();
  c.strokeStyle=shade(A,-.2);c.lineWidth=1.5;for(let i=0;i<3;i++){c.beginPath();c.arc(6+i*4,0,8,-.8,.8);c.stroke()}eye(c,-10,-4,5,'#fff','#111',-1);c.fillStyle='#fff';c.beginPath();c.moveTo(-21,4);c.lineTo(-17,8);c.lineTo(-14,4);c.fill();c.restore()},
 ghost:(c,t,A,B,b)=>{const y0=-34+b*6;c.globalAlpha=.85;c.fillStyle=A;c.beginPath();c.moveTo(-20,y0+24);c.lineTo(-20,y0);c.arc(0,y0,20,Math.PI,0);c.lineTo(20,y0+24);for(let i=0;i<6;i++)c.lineTo(20-i*8-4,y0+24-((i+Math.floor(t*6))%2?0:7));c.fill();c.globalAlpha=1;
  ell(c,-7,y0,4,6,'#0a0a1a');ell(c,7,y0,4,6,'#0a0a1a');ell(c,-7,y0+1,1.5,1.5,B);ell(c,7,y0+1,1.5,1.5,B);ell(c,0,y0+11,4,3,'#0a0a1a')},
 captain:(c,t,A,B,b)=>{const y0=-60+b*4;c.globalAlpha=.9;c.fillStyle=A;c.beginPath();c.moveTo(-34,0);c.quadraticCurveTo(-30,y0+20,-22,y0+10);c.lineTo(22,y0+10);c.quadraticCurveTo(30,y0+20,34,0);for(let i=0;i<7;i++)c.lineTo(34-i*10-5,((i+Math.floor(t*5))%2?0:-8));c.fill();c.globalAlpha=1;
  c.fillStyle='#2a3a4a';c.fillRect(-22,y0+12,44,26);c.fillStyle='#ffd166';for(let i=0;i<3;i++)ell(c,0,y0+18+i*7,2,2,'#ffd166');ell(c,0,y0-4,17,16,'#c9d8e0');ell(c,-6,y0-6,4,5,'#0a1420');ell(c,6,y0-6,4,5,'#0a1420');ell(c,-6,y0-5,1.6,1.6,B);ell(c,6,y0-5,1.6,1.6,B);
  c.fillStyle='#1a1a24';c.beginPath();c.moveTo(-30,y0-14);c.quadraticCurveTo(0,y0-28,30,y0-14);c.lineTo(18,y0-22);c.quadraticCurveTo(0,y0-40,-18,y0-22);c.fill();c.fillStyle='#fff';ell(c,0,y0-24,3,3,'#eee');
  c.save();c.translate(28,y0+20);c.rotate(-.6+Math.sin(t*2)*.15);c.fillStyle='#bfc9d0';c.fillRect(-2,-40,4,40);c.fillStyle='#ffd166';c.fillRect(-7,-2,14,4);c.restore()},
 eye:(c,t,A,B,b)=>{const y0=-34+b*5;for(let i=0;i<6;i++){const a=i/6*Math.PI*2+t;c.strokeStyle=B;c.lineWidth=3;c.beginPath();c.moveTo(0,y0);c.quadraticCurveTo(Math.cos(a)*24,y0+Math.sin(a)*24,Math.cos(a+.5)*30,y0+Math.sin(a+.5)*30);c.stroke()}
  ell(c,0,y0,20,20,A);ell(c,0,y0,13,13,'#fff');const lx=Math.sin(t*1.3)*4;ell(c,lx,y0,7,8,B);ell(c,lx,y0,3,5,'#000')},
 knight:(c,t,A,B,b)=>{c.fillStyle=shade(A,-.3);c.fillRect(-12,-24,8,24);c.fillRect(4,-24,8,24);rr(c,-16,-56,32,36,6);c.fillStyle=A;c.fill();ell(c,0,-66,13,13,A);c.fillStyle='#0a0a12';c.fillRect(-9,-68,18,4);ell(c,-4,-66,1.8,1.8,B);ell(c,4,-66,1.8,1.8,B);
  c.fillStyle=B;c.beginPath();c.moveTo(-2,-80);c.lineTo(0,-92);c.lineTo(2,-80);c.fill();c.save();c.translate(18,-46);c.rotate(-.3+Math.sin(t*2)*.1);c.fillStyle='#d8d8e0';c.fillRect(-2,-44,4,44);c.fillStyle=B;c.fillRect(-7,-2,14,4);c.restore();rr(c,-30,-54,14,24,4);c.fillStyle=shade(A,.2);c.fill()},
 angler:(c,t,A,B,b)=>{const y0=-36+b*3;ell(c,0,y0,30,24,A);c.fillStyle=A;c.beginPath();c.moveTo(24,y0);c.lineTo(42,y0-14);c.lineTo(42,y0+14);c.fill();c.fillStyle='#0a0a0a';c.beginPath();c.moveTo(-30,y0-4);c.quadraticCurveTo(-10,y0+4,-30,y0+16);c.fill();
  c.fillStyle='#fff';for(let i=0;i<5;i++){c.beginPath();c.moveTo(-28+i*3,y0-2);c.lineTo(-26+i*3,y0+6);c.lineTo(-24+i*3,y0-2);c.fill()}eye(c,-12,y0-12,5,'#e8e8c0','#111');
  const lx=-34+Math.sin(t*2)*4,ly=y0-40+Math.cos(t*2.4)*3;c.strokeStyle=A;c.lineWidth=2;c.beginPath();c.moveTo(-4,y0-22);c.quadraticCurveTo(-10,y0-50,lx,ly);c.stroke();const g=.7+Math.sin(t*5)*.3;ell(c,lx,ly,14*g,14*g,`rgba(${B==='#8cf0ff'?'140,240,255':'255,220,120'},.25)`);ell(c,lx,ly,5,5,'#fff')},
 slug:(c,t,A,B,b)=>{const s=1+Math.sin(t*3)*.05;ell(c,0,-12,28*s,13/s,A);ell(c,10,-22,14,12,A);for(let i=0;i<5;i++)ell(c,-18+i*8,-20,3,3,B);c.strokeStyle=A;c.lineWidth=3;c.beginPath();c.moveTo(14,-30);c.lineTo(10,-42);c.moveTo(20,-30);c.lineTo(24,-42);c.stroke();ell(c,10,-43,3,3,B);ell(c,24,-43,3,3,B)},
 imp:(c,t,A,B,b)=>{const y0=-30+b*5;const fl=Math.sin(t*12)*.4;for(const sd of[-1,1]){c.save();c.translate(sd*10,y0-4);c.rotate(sd*(.3+fl));c.fillStyle=shade(A,-.35);c.beginPath();c.moveTo(0,0);c.lineTo(sd*26,-14);c.lineTo(sd*22,4);c.lineTo(sd*14,0);c.lineTo(sd*10,8);c.fill();c.restore()}
  ell(c,0,y0,14,16,A);c.fillStyle=A;c.beginPath();c.moveTo(-9,y0-12);c.lineTo(-14,y0-28);c.lineTo(-3,y0-15);c.moveTo(9,y0-12);c.lineTo(14,y0-28);c.lineTo(3,y0-15);c.fill();eye(c,-5,y0-3,3.5,'#ffd166','#300');eye(c,5,y0-3,3.5,'#ffd166','#300');
  c.strokeStyle='#300';c.lineWidth=1.5;c.beginPath();c.moveTo(-5,y0+7);c.lineTo(-2,y0+9);c.lineTo(1,y0+7);c.lineTo(4,y0+9);c.stroke();c.strokeStyle=A;c.lineWidth=2.5;c.beginPath();c.moveTo(0,y0+14);c.quadraticCurveTo(14,y0+24,10,y0+30);c.stroke()},
 golem:(c,t,A,B,b)=>{rr(c,-24,-58,48,46,8);c.fillStyle=A;c.fill();c.fillStyle=shade(A,-.3);c.fillRect(-20,-14,14,14);c.fillRect(6,-14,14,14);ell(c,-30,-38,10,16,A);ell(c,30,-38,10,16,A);
  c.strokeStyle=B;c.lineWidth=2.5;c.beginPath();c.moveTo(-14,-50);c.lineTo(-4,-36);c.lineTo(-10,-22);c.moveTo(12,-54);c.lineTo(6,-40);c.lineTo(16,-28);c.stroke();ell(c,-8,-46,4,3,B);ell(c,8,-46,4,3,B);c.fillStyle=`rgba(255,120,40,${.3+Math.sin(t*4)*.2})`;c.fillRect(-24,-58,48,46)},
 serpent:(c,t,A,B,b)=>{const pts=[];for(let i=0;i<=20;i++)pts.push([Math.sin(t*1.8+i*.45)*30*(1-i/30),-i*7]);c.lineCap='round';c.strokeStyle=A;c.lineWidth=30;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  c.strokeStyle=B;c.lineWidth=8;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x-8,y):c.moveTo(x-8,y));c.stroke();c.fillStyle=B;pts.forEach(([x,y],i)=>{if(i%3===0&&i<18){c.beginPath();c.moveTo(x+12,y);c.lineTo(x+26,y-12);c.lineTo(x+12,y-8);c.fill()}});
  const[hx,hy]=pts[20];ell(c,hx,hy-8,28,20,A);c.fillStyle=A;c.beginPath();c.moveTo(hx-28,hy-4);c.lineTo(hx-46,hy+4);c.lineTo(hx-24,hy+6);c.fill();eye(c,hx-8,hy-14,6,'#ffe066','#400');eye(c,hx+12,hy-14,6,'#ffe066','#400');
  for(let i=0;i<3;i++){c.fillStyle=`rgba(255,${140+i*40},40,${.6-i*.15})`;c.beginPath();c.arc(hx-50-i*10+Math.sin(t*8+i)*4,hy+6,6-i,0,7);c.fill()}
  c.fillStyle=B;for(let i=0;i<4;i++){c.beginPath();c.moveTo(hx-14+i*9,hy-24);c.lineTo(hx-10+i*9,hy-40-(i%2)*8);c.lineTo(hx-6+i*9,hy-24);c.fill()}},
 duke:(c,t,A,B,b)=>{const y0=-80+b*4;const fl=Math.sin(t*3)*.15;for(const sd of[-1,1]){c.save();c.translate(sd*24,y0);c.rotate(sd*(.2+fl));c.fillStyle='#1a0508';c.beginPath();c.moveTo(0,0);c.lineTo(sd*70,-40);c.lineTo(sd*60,-6);c.lineTo(sd*72,10);c.lineTo(sd*46,8);c.lineTo(sd*50,30);c.lineTo(sd*20,16);c.fill();c.restore()}
  c.fillStyle=A;c.beginPath();c.moveTo(-30,0);c.lineTo(-24,y0+10);c.lineTo(24,y0+10);c.lineTo(30,0);c.fill();ell(c,0,y0,22,22,A);
  c.fillStyle='#2a0a0e';for(const sd of[-1,1]){c.beginPath();c.moveTo(sd*12,y0-14);c.quadraticCurveTo(sd*34,y0-28,sd*30,y0-52);c.quadraticCurveTo(sd*24,y0-30,sd*5,y0-18);c.fill()}
  eye(c,-8,y0-2,5,'#ffe066','#400');eye(c,8,y0-2,5,'#ffe066','#400');c.fillStyle='#1a0508';c.beginPath();c.moveTo(-10,y0+10);c.quadraticCurveTo(0,y0+18,10,y0+10);c.lineTo(6,y0+12);c.lineTo(0,y0+9);c.lineTo(-6,y0+12);c.fill();
  c.fillStyle=B;c.fillRect(-10,y0+30,20,4);for(let i=0;i<3;i++)ell(c,-8+i*8,y0+32,2,2,'#ffd166');
  const g=.5+Math.sin(t*4)*.3;ell(c,40,y0+40,10*g+4,10*g+4,`rgba(255,90,30,${g})`);ell(c,-40,y0+40,10*g+4,10*g+4,`rgba(255,90,30,${g})`)},
 king:(c,t,A,B,b)=>{const y0=-92+b*3;c.fillStyle='rgba(0,0,0,.6)';c.beginPath();c.moveTo(-52,0);c.quadraticCurveTo(-48,y0+40,-30,y0+20);c.lineTo(30,y0+20);c.quadraticCurveTo(48,y0+40,52,0);c.fill();
  c.fillStyle=A;c.beginPath();c.moveTo(-44,0);c.quadraticCurveTo(-40,y0+44,-26,y0+24);c.lineTo(26,y0+24);c.quadraticCurveTo(40,y0+44,44,0);for(let i=0;i<9;i++)c.lineTo(44-i*11-5.5,((i+Math.floor(t*4))%2?0:-10));c.fill();
  ell(c,0,y0+4,24,26,'#0a0610');const g=.6+Math.sin(t*3)*.3;ell(c,-9,y0+2,5,3,`rgba(255,255,255,${g})`);ell(c,9,y0+2,5,3,`rgba(255,255,255,${g})`);
  c.fillStyle=B;c.beginPath();c.moveTo(-22,y0-14);for(let i=0;i<5;i++){c.lineTo(-22+i*11,y0-36-(i%2?0:10));c.lineTo(-16.5+i*11,y0-18)}c.lineTo(22,y0-14);c.fill();for(let i=0;i<3;i++)ell(c,-11+i*11,y0-20,2.5,2.5,'#ff3d6e');
  for(let i=0;i<8;i++){const a=t*.8+i/8*Math.PI*2;ell(c,Math.cos(a)*62,y0+30+Math.sin(a)*18,3,3,`rgba(180,120,255,${.4+Math.sin(t*3+i)*.3})`)}
  for(const sd of[-1,1]){c.save();c.translate(sd*34,y0+40);c.rotate(sd*(.4+Math.sin(t*2)*.1));c.fillStyle='#0a0610';c.fillRect(-4,0,8,30);c.fillStyle=B;ell(c,0,34,7,7,B);c.restore()}},
 heart:(c,t,A,B,b)=>{const p=1+Math.sin(t*5)*.08;c.save();c.translate(0,-60);c.scale(p,p);c.fillStyle=A;c.beginPath();c.moveTo(0,30);c.bezierCurveTo(-60,-10,-30,-50,0,-22);c.bezierCurveTo(30,-50,60,-10,0,30);c.fill();
  c.strokeStyle=B;c.lineWidth=3;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-20+i*10,-20);c.quadraticCurveTo(-30+i*15,-60,-40+i*20,-80+Math.sin(t*3+i)*6);c.stroke()}const g=.5+Math.sin(t*6)*.4;ell(c,0,0,10,10,`rgba(255,255,255,${g})`);c.restore()}};

// ---------------- ambient & backgrounds ----------------
const AMB=[];
function drawAmbient(c,M,cx,cy,vw,vh,t,dt){const kind=THEMES[M.theme].amb;if(AMB.map!==M.id){AMB.length=0;AMB.map=M.id}
 while(AMB.length<40){AMB.push({x:cx+Math.random()*vw,y:cy+Math.random()*vh,s:Math.random(),v:20+Math.random()*30,ph:Math.random()*6})}
 for(const p of AMB){if(kind==='ash'){p.y+=p.v*.5*dt;p.x+=Math.sin(t+p.ph)*10*dt}else p.y-=p.v*dt*(kind==='motes'?.25:1);p.x+=Math.sin(t*1.3+p.ph)*.3;
  if(p.y<cy-10||p.y>cy+vh+10||p.x<cx-20||p.x>cx+vw+20){p.x=cx+Math.random()*vw;p.y=kind==='ash'?cy-5:cy+vh+5;if(kind==='motes')p.y=cy+Math.random()*vh}
  if(kind==='bubbles'){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.beginPath();c.arc(p.x,p.y,1.5+p.s*2.5,0,7);c.stroke()}
  else if(kind==='embers'){c.fillStyle=`rgba(255,${120+p.s*100|0},40,${.5+Math.sin(t*5+p.ph)*.3})`;c.fillRect(p.x,p.y,2,2)}
  else if(kind==='ash'){c.fillStyle='rgba(200,190,190,.45)';c.fillRect(p.x,p.y,2,2)}
  else{c.fillStyle=`rgba(140,220,255,${.25+Math.sin(t*2+p.ph)*.2})`;c.beginPath();c.arc(p.x,p.y,1.2+p.s,0,7);c.fill()}}}
function drawBattleBG(c,theme,w,h,t){const T=THEMES[theme]||THEMES.reef;const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,T.bg[0]);g.addColorStop(1,T.bg[1]);c.fillStyle=g;c.fillRect(0,0,w,h);
 if(['reef','kelp','wreck'].includes(theme)){for(let i=0;i<5;i++){const x=(i*97+t*8)%(w+100)-50;c.fillStyle='rgba(255,255,255,.05)';c.beginPath();c.moveTo(x,0);c.lineTo(x+40,0);c.lineTo(x+120,h*.75);c.lineTo(x+60,h*.75);c.fill()}}
 if(T.lava||theme==='ash'){const gg=c.createLinearGradient(0,h*.5,0,h);gg.addColorStop(0,'rgba(255,60,20,0)');gg.addColorStop(1,'rgba(255,60,20,.25)');c.fillStyle=gg;c.fillRect(0,h*.5,w,h*.5)}
 // silhouettes
 c.fillStyle='rgba(0,0,0,.22)';for(let i=0;i<9;i++){const x=i*w/8+Math.sin(i*3)*20,hh=h*(.12+((i*37)%10)/60);c.beginPath();c.moveTo(x-30,h*.48);
  if(T.deco==='weed'||T.deco==='lily'){for(let k=0;k<5;k++)c.lineTo(x+Math.sin(t+k+i)*6,h*.48-hh*k/4)}else{c.lineTo(x-8,h*.48-hh);c.lineTo(x+6,h*.48-hh*.7)}c.lineTo(x+30,h*.48);c.fill()}
 c.fillStyle=T.floor[1];c.fillRect(0,h*.48,w,h*.52);c.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<12;i++)c.fillRect((i*73)%w,h*.5+((i*41)%Math.max(1,h*.45)),18,2);
 ell(c,w/2,h*.31,w*.42,h*.05,'rgba(0,0,0,.18)');ell(c,w/2,h*(W>760?.645:.535),w*.42,h*.04,'rgba(0,0,0,.18)');
 for(let i=0;i<14;i++){const x=(i*61.3)%w,p=((t*(T.amb==='ash'?-.04:.06)+i*.137)%1+1)%1;const y=T.amb==='ash'?p*h:h-p*h;
  if(T.amb==='embers'){c.fillStyle=`rgba(255,150,50,${.6*(1-p)})`;c.fillRect(x,y,2.5,2.5)}else if(T.amb==='ash'){c.fillStyle='rgba(220,210,210,.4)';c.fillRect(x,y,2,2)}else{c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(x+Math.sin(t+i)*6,y,2+i%3,0,7);c.stroke()}}}
function drawTitleBG(c,w,h,t){const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3fb6c9');g.addColorStop(.35,'#0e3f6a');g.addColorStop(.7,'#0a0d24');g.addColorStop(1,'#4a0d14');c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<6;i++){const x=(i*w/5+t*10)%(w+200)-100;c.fillStyle='rgba(255,255,255,.04)';c.beginPath();c.moveTo(x,0);c.lineTo(x+60,0);c.lineTo(x+200,h*.5);c.lineTo(x+110,h*.5);c.fill()}
 for(let i=0;i<30;i++){const x=(i*137.5)%w,p=((t*.05+i*.071)%1);const y=h-p*h;c.fillStyle=y>h*.75?`rgba(255,120,40,${.6*(1-p)})`:`rgba(255,255,255,${.3*(1-p)})`;c.beginPath();c.arc(x+Math.sin(t+i)*8,y,1.5+i%3,0,7);c.fill()}
 for(let i=0;i<7;i++){const bx=w*(i+.5)/7,by=h,sw=Math.sin(t*1.2+i)*12;c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=5;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+sw,by-60,bx+sw*1.6,by-110-(i%3)*30);c.stroke()}}
