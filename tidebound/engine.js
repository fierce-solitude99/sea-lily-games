// Tidebound engine: overworld, audio, input, UI, scripts, save.
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.random()*a.length|0];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------------- audio ----------------
const Snd=(()=>{let ac=null,master=null,on=store.get('sl.sound',true),cur=null,curId=null,stepT=0,step=0,nbuf=null;
 const mf=m=>440*Math.pow(2,(m-69)/12);
 function ctx(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.5;master.connect(ac.destination);
   nbuf=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){return null}}
  if(ac.state==='suspended')ac.resume().catch(()=>{});return ac}
 function note(f,t,d,type,vol,slide){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.03)}
 function noise(t,d,vol,high){const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s.buffer=nbuf;f.type=high?'highpass':'lowpass';f.frequency.value=high?6000:1800;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f).connect(g).connect(master);s.start(t);s.stop(t+d+.02)}
 function music(id){curId=id;if(!on||!ctx()){cur=null;return}const s=SONGS[id];if(!s){cur=null;return}if(cur===s)return;cur=s;step=0;stepT=ac.currentTime+.06}
 setInterval(()=>{if(!cur||!on||!ac||ac.state!=='running')return;const s=cur,dt=60/s.bpm/4;if(stepT<ac.currentTime-.3)stepT=ac.currentTime+.02;
  while(stepT<ac.currentTime+.16){const i=step%s.len;for(const tr of s.tracks){const n=tr.notes[i%tr.notes.length];if(n>0)note(mf(n),stepT,dt*(tr.len||2),tr.wave,tr.vol)}
   if(s.drums){const d=s.drums[i%s.drums.length];if(d==='k')note(120,stepT,.16,'sine',.22,45);else if(d==='s')noise(stepT,.11,.06);else if(d==='h')noise(stepT,.03,.018,true)}stepT+=dt;step++}},30);
 const FX={step:[[0,'n',.02,.004]],talk:[[620,'square',.025,.012]],select:[[880,'square',.04,.03],[1320,'square',.05,.025]],cancel:[[440,'square',.05,.03],[330,'square',.06,.025]],
  chest:[[523,'square',.07,.04],[659,'square',.07,.04],[784,'square',.07,.04],[1047,'square',.18,.04]],heal:[[660,'sine',.12,.06],[880,'sine',.12,.06],[1320,'sine',.25,.05]],
  hit:[[180,'square',.09,.07,70],[0,'n',.08,.08]],crit:[[300,'square',.06,.07,90],[0,'n',.14,.12],[90,'sawtooth',.18,.06,40]],magic:[[500,'sine',.25,.06,1200]],fire:[[0,'n',.3,.1],[160,'sawtooth',.25,.05,60]],
  light:[[1200,'sine',.2,.05,2400],[1600,'sine',.3,.04]],dark:[[220,'sawtooth',.35,.05,55]],miss:[[700,'sine',.12,.04,300]],win:[[523,'square',.1,.05],[659,'square',.1,.05],[784,'square',.1,.05],[1047,'square',.35,.05]],
  level:[[784,'square',.08,.05],[988,'square',.08,.05],[1175,'square',.08,.05],[1568,'square',.3,.05]],buy:[[988,'square',.05,.04],[1319,'square',.1,.04]],save:[[523,'sine',.2,.05],[784,'sine',.2,.05],[1047,'sine',.4,.05]],
  door:[[200,'triangle',.12,.06,120]],encounter:[[200,'square',.06,.06],[300,'square',.06,.06],[200,'square',.06,.06],[400,'square',.2,.06]],death:[[300,'sawtooth',.5,.06,50]],flee:[[400,'sine',.25,.05,1600]],
  guard:[[300,'triangle',.15,.07,500]],poison:[[200,'sine',.2,.05,140]],buff:[[440,'sine',.1,.05,880],[660,'sine',.2,.05,1320]],ice:[[1800,'triangle',.25,.04,900]]};
 function sfx(n){if(!on||!ctx())return;const seq=FX[n];if(!seq)return;let t=ac.currentTime;for(const[f,w,d,v,sl]of seq){if(w==='n')noise(t,d,v);else note(f,t,d,w,v,sl);t+=d*.8}}
 return{music,sfx,ctx,get on(){return on},toggle(){on=!on;store.set('sl.sound',on);if(!on)cur=null;else{ctx();const id=curId;cur=null;if(id)music(id)}}}})();

// ---------------- input ----------------
const K={held:{},hit:{}};const uiStack=[];
const KEYMAP={ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down',ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',Enter:'a',' ':'a',z:'a',Z:'a',Escape:'b',x:'b',X:'b',Backspace:'b',m:'menu',M:'menu'};
function uiKey(k){const top=uiStack[uiStack.length-1];if(top)top(k)}
const pushUI=h=>uiStack.push(h),popUI=h=>{const i=uiStack.lastIndexOf(h);if(i>=0)uiStack.splice(i,1)};
addEventListener('keydown',e=>{const k=KEYMAP[e.key];if(!k)return;e.preventDefault();Snd.ctx();const inUI=uiStack.length>0;if(!inUI&&!e.repeat)K.hit[k]=true;K.held[k]=true;if(inUI&&(!e.repeat||['up','down','left','right'].includes(k)))uiKey(k)});
addEventListener('keyup',e=>{const k=KEYMAP[e.key];if(k)K.held[k]=false});
document.querySelectorAll('#pad button,#ab button').forEach(b=>{const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{e.preventDefault();Snd.ctx();K.held[k]=true;if(uiStack.length)uiKey(k);else K.hit[k]=true;try{b.setPointerCapture(e.pointerId)}catch(_){}});
 const up=()=>{K.held[k]=false};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up)});
addEventListener('pointerdown',()=>Snd.ctx(),{capture:true});
$('menuBtn').onclick=()=>{if(mode==='world'&&!busy&&!uiStack.length&&!P.moving)openMenu()};
const takeHit=k=>{const v=K.hit[k];K.hit[k]=false;return v};
const isTouch=matchMedia('(hover:none)').matches||'ontouchstart' in window;

// ---------------- UI helpers ----------------
function say(name,text){return new Promise(res=>{const d=$('dlg');d.hidden=false;$('dlgName').textContent=name||'';$('dlgName').hidden=!name;const T=$('dlgText'),chars=[...text];let i=0,done=false;T.textContent='';$('dlgMore').hidden=true;
 const tm=setInterval(()=>{i+=2;T.textContent=chars.slice(0,i).join('');if(i%8===0)Snd.sfx('talk');if(i>=chars.length){clearInterval(tm);done=true;$('dlgMore').hidden=false}},26);
 const adv=()=>{if(!done){clearInterval(tm);T.textContent=text;done=true;$('dlgMore').hidden=false;return}popUI(h);d.onclick=null;d.hidden=true;res()};
 const h=k=>{if(k==='a'||k==='b')adv()};pushUI(h);d.onclick=adv})}
function choose(items,o={}){return new Promise(res=>{const m=document.createElement('div');m.className='menu panel';const pos=o.pos||'center';
 if(pos==='center'){Object.assign(m.style,{left:'50%',top:'50%',transform:'translate(-50%,-50%)',width:o.width||'min(92vw,380px)'})}
 else if(pos==='battle'){const wide=innerWidth>760;Object.assign(m.style,{left:wide?'16px':'50%',transform:wide?'none':'translateX(-50%)',bottom:`calc(${$('party').offsetHeight+16}px + env(safe-area-inset-bottom))`,width:o.width||'min(94vw,420px)',maxHeight:'46vh'})}
 else if(pos==='dlg'){Object.assign(m.style,{right:'max(12px,calc(50vw - 360px))',bottom:(innerHeight-$('dlg').getBoundingClientRect().top+10)+'px',minWidth:'200px'})}
 let sel=items.findIndex(it=>!it.disabled);if(sel<0)sel=0;
 m.innerHTML=(o.title?`<div class="ttl">${esc(o.title)}</div>`:'')+items.map((it,i)=>`<button data-i="${i}" ${it.disabled?'disabled':''}><span>${esc(it.label)}</span>${it.right!=null?`<small>${esc(it.right)}</small>`:''}</button>`).join('')+(o.desc?'<div class="desc"></div>':'');
 document.body.appendChild(m);const btns=[...m.querySelectorAll('button')];
 const paint=()=>{btns.forEach((b,i)=>b.classList.toggle('sel',i===sel));if(o.desc){m.querySelector('.desc').textContent=items[sel]&&items[sel].desc||''}btns[sel]&&btns[sel].scrollIntoView({block:'nearest'});if(o.onMove)o.onMove(sel)};paint();
 const fin=i=>{popUI(h);m.remove();Snd.sfx(i<0?'cancel':'select');res(i)};
 const h=k=>{if(k==='up'||k==='down'){const d=k==='up'?-1:1;let n=sel;for(let s=0;s<items.length;s++){n=(n+d+items.length)%items.length;if(!items[n].disabled)break}sel=n;paint();Snd.sfx('talk')}
  else if(k==='a'){if(items[sel]&&!items[sel].disabled)fin(sel)}else if(k==='b'&&o.cancel!==false)fin(-1)};
 pushUI(h);btns.forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!items[i].disabled)fin(i)});
 btns.forEach(b=>b.onpointerenter=()=>{sel=+b.dataset.i;paint()})})}
async function ask(name,text,opts){const d=$('dlg');d.hidden=false;$('dlgName').textContent=name||'';$('dlgName').hidden=!name;$('dlgText').textContent=text;$('dlgMore').hidden=true;const r=await choose(opts.map(l=>({label:l})),{pos:'dlg',cancel:false});d.hidden=true;return r}
function toast(big,small,ms=2400){const t=$('toast');t.innerHTML=`<b>${esc(big)}</b>${small?`<span>${esc(small)}</span>`:''}`;t.style.transition='none';t.style.opacity=0;void t.offsetWidth;t.style.transition='opacity .5s';t.style.opacity=1;clearTimeout(t._tm);t._tm=setTimeout(()=>t.style.opacity=0,ms)}
async function fade(on){$('fade').style.opacity=on?1:0;await sleep(360)}
function screen(html){const s=$('screens');s.innerHTML=html;return s.firstElementChild}
function clearScreen(){$('screens').innerHTML=''}

// ---------------- canvas ----------------
const cv=$('cv'),c=cv.getContext('2d');let W=0,H=0,DPR=1;const TS=32;let ZOOM=1;
function resize(){DPR=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);const across=W<700?10.5:W<1100?15:19;ZOOM=Math.max(1,W/(across*TS));if(H/ZOOM<8*TS)ZOOM=H/(8*TS)}
addEventListener('resize',resize);resize();

// ---------------- game state ----------------
let G=null,M=null,mode='title',busy=0,lastSave=null;const lock=()=>busy++,unlock=()=>{busy=Math.max(0,busy-1)};
const P={x:0,y:0,fx:0,fy:0,dir:'down',moving:false,prog:0,from:null,trail:[],walkT:0};
function freshChar(id){return{lv:1,xp:0,hp:1,mp:0,st:{}}}
function newGame(){G={map:START.map,x:START.x,y:START.y,dir:'up',party:['sera'],chars:{},inv:{kelp:3,pearl_tonic:1},gold:40,flags:{},chests:{},time:0,gear:{},steps:20};
 for(const id in CHARS){G.chars[id]=freshChar(id);G.gear[id]={w:0,a:0}}const s=stats('sera');G.chars.sera.hp=s.hp;G.chars.sera.mp=s.mp}
function stats(id){const C=CHARS[id],s=G.chars[id],L=s.lv-1,g=G.gear[id]||{w:0,a:0},w=GEAR.weapon[id][g.w]||{},a=GEAR.armor[g.a]||{};
 return{hp:Math.round(C.hp+C.grow.hp*L+(a.hp||0)),mp:Math.round(C.mp+C.grow.mp*L+(w.mp||0)),atk:Math.round(C.atk+C.grow.atk*L+(w.atk||0)),def:Math.round(C.def+C.grow.def*L+(a.def||0)),mag:Math.round(C.mag+C.grow.mag*L+(w.mag||0)),spd:Math.round(C.spd+C.grow.spd*L+(a.spd||0))}}
function skillsOf(id){return CHARS[id].skills.filter(([l])=>G.chars[id].lv>=l).map(([,s])=>s)}
const xpNext=L=>Math.round(10*Math.pow(L,1.9)+10);
function healAll(){for(const id of G.party){const s=stats(id);G.chars[id].hp=s.hp;G.chars[id].mp=s.mp;G.chars[id].st={}}}
function join(id){const lv=Math.max(G.chars[id].lv,G.chars.sera.lv-1);G.chars[id].lv=lv;G.chars[id].xp=0;if(!G.party.includes(id))G.party.push(id);const s=stats(id);G.chars[id].hp=s.hp;G.chars[id].mp=s.mp;
 const best=Math.max(...G.party.filter(p=>p!==id).map(p=>G.gear[p].w));G.gear[id]={w:Math.min(best,GEAR.weapon[id].length-1),a:G.gear.sera.a};const s2=stats(id);G.chars[id].hp=s2.hp;G.chars[id].mp=s2.mp}
function saveGame(){G.map=M.id;G.x=P.x;G.y=P.y;G.dir=P.dir;store.set('tb.save',G);lastSave=JSON.parse(JSON.stringify(G))}

// ---------------- maps ----------------
const MAPCACHE={};
function buildMap(id){if(MAPCACHE[id])return MAPCACHE[id];const d=MAPS[id];let tiles,ents=[],w,h,info={};
 if(d.ascii){const rows=d.ascii.trim().split('\n').map(r=>r.replace(/\r/g,''));h=rows.length;w=Math.max(...rows.map(r=>r.length));
  tiles=rows.map(r=>[...r.padEnd(w,'#')].map(ch=>(d.legend&&d.legend[ch])||LEGEND[ch]||'floor'))}
 else{const g=genDungeon(d);tiles=g.T;w=d.w;h=d.h;info=g}
 for(const e of(d.ents||[]))ents.push({...e});
 if(info.rooms){const R=mulberry(d.seed+7),rooms=info.order;
  ents.push({kind:'warp',x:info.entry.x,y:info.entry.y,to:d.back[0],tx:d.back[1],ty:d.back[2],sprite:'stairsUp'});
  const br=info.boss;if(d.boss)ents.push({kind:'boss',x:br.cx,y:br.cy,sprite:d.boss.sprite,script:d.boss.script,solid:true,hideIf:d.boss.flag});
  if(d.next)ents.push({kind:'warp',x:br.cx,y:br.y+br.h-1,to:d.next[0],tx:d.next[1],ty:d.next[2],sprite:'stairsDown',showIf:d.boss?d.boss.flag:null});
  const mid=rooms[Math.floor(rooms.length*.45)];if(d.shrine!==false)ents.push({kind:'shrine',x:mid.cx,y:mid.y,solid:true,sprite:'shrine'});mid.safe=true;info.entryRoom.safe=true;
  const others=rooms.filter(r=>r!==br&&r!==info.entryRoom&&r!==mid);const sorted=others.slice().sort((a,b)=>b.dist-a.dist);
  (d.chests||[]).forEach((it,i)=>{const r=sorted[i%sorted.length];const off=Math.floor(i/sorted.length);ents.push({kind:'chest',x:r.x+1+off,y:r.y+r.h-2,item:it,id:id+':c'+i,solid:true,sprite:'chest'})});
  (d.npcs||[]).forEach((n,i)=>{const r=n.near?info.entryRoom:others[(i*3+1)%others.length];ents.push({kind:'npc',x:r.x+r.w-2,y:r.y+1,solid:true,...n})});
  // make sure no solid thing blocks a passage: relocate within its room if needed
  const W_=new Set(['floor','deco']);const solid=new Set();const key=(x,y)=>x+','+y;
  const reach=()=>{const s=new Set([key(info.spawn.x,info.spawn.y)]),q=[[info.spawn.x,info.spawn.y]];while(q.length){const[x,y]=q.pop();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=key(nx,ny);if(s.has(k)||solid.has(k)||!(tiles[ny]&&W_.has(tiles[ny][nx])))continue;s.add(k);q.push([nx,ny])}}return s};
  const base=reach().size;const placed=[];
  const ok=(x,y)=>{if(!(tiles[y]&&W_.has(tiles[y][x]))||solid.has(key(x,y))||(info.spawn.x===x&&info.spawn.y===y)||ents.some(e=>e.x===x&&e.y===y&&!e.solid&&e.kind!=='warp'))return false;solid.add(key(x,y));const s=reach();const good=s.size===base-solid.size&&[...placed,{x,y}].every(p=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>s.has(key(p.x+dx,p.y+dy))));if(!good)solid.delete(key(x,y));return good};
  for(const e of ents){if(!e.solid&&e.kind!=='warp')continue;if(ok(e.x,e.y)){placed.push(e);continue}const r=info.order.find(r=>e.x>=r.x&&e.x<r.x+r.w&&e.y>=r.y&&e.y<r.y+r.h)||info.order[0];let done=false;
   for(let yy=r.y;yy<r.y+r.h&&!done;yy++)for(let xx=r.x;xx<r.x+r.w&&!done;xx++)if(ok(xx,yy)){e.x=xx;e.y=yy;placed.push(e);done=true}}}
 const map={id,def:d,w,h,tiles,ents,info,theme:d.theme};MAPCACHE[id]=map;return map}
function genDungeon(d){const R=mulberry(d.seed),w=d.w,h=d.h,T=[...Array(h)].map(()=>Array(w).fill('wall')),rooms=[];
 for(let t=0;rooms.length<d.rooms&&t<900;t++){const rw=5+(R()*6|0),rh=4+(R()*5|0),rx=2+(R()*(w-rw-4)|0),ry=2+(R()*(h-rh-4)|0);
  if(rooms.some(r=>rx<r.x+r.w+2&&rx+rw+2>r.x&&ry<r.y+r.h+2&&ry+rh+2>r.y))continue;rooms.push({x:rx,y:ry,w:rw,h:rh,cx:rx+(rw>>1),cy:ry+(rh>>1)})}
 for(const r of rooms)for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)T[y][x]='floor';
 const order=[rooms[0]],left=rooms.slice(1);while(left.length){const a=order[order.length-1];left.sort((p,q)=>Math.hypot(p.cx-a.cx,p.cy-a.cy)-Math.hypot(q.cx-a.cx,q.cy-a.cy));order.push(left.shift())}
 const dig=(a,b)=>{let x=a.cx,y=a.cy;const wide=R()<.35;const horizFirst=R()<.5;const put=(x,y)=>{T[y][x]='floor';if(wide&&y+1<h-1)T[y+1][x]='floor'};
  if(horizFirst){while(x!==b.cx){put(x,y);x+=Math.sign(b.cx-x)}while(y!==b.cy){put(x,y);y+=Math.sign(b.cy-y)}}else{while(y!==b.cy){put(x,y);y+=Math.sign(b.cy-y)}while(x!==b.cx){put(x,y);x+=Math.sign(b.cx-x)}}put(x,y)};
 for(let i=1;i<order.length;i++)dig(order[i-1],order[i]);for(let i=0;i<Math.floor(order.length/4);i++){const a=order[(R()*order.length)|0],b=order[(R()*order.length)|0];if(a!==b&&Math.abs(order.indexOf(a)-order.indexOf(b))>2)dig(a,b)}
 const e=order[0];const fl=(x,y)=>T[y]&&T[y][x]==='floor';
 const cnt=(bx,by)=>{const s=new Set([e.cx+','+e.cy]),q=[[e.cx,e.cy]];while(q.length){const[x,y]=q.pop();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(s.has(k)||(nx===bx&&ny===by)||!fl(nx,ny))continue;s.add(k);q.push([nx,ny])}}return s.size};
 const all=cnt(-1,-1);const cands=[[e.x,e.y],[e.x+e.w-1,e.y],[e.x,e.y+e.h-1],[e.x+e.w-1,e.y+e.h-1]];for(let y=e.y;y<e.y+e.h;y++)for(let x=e.x;x<e.x+e.w;x++)cands.push([x,y]);
 let entry={x:e.x,y:e.y};for(const[x,y]of cands){if(x===e.cx&&y===e.cy)continue;if(cnt(x,y)===all-1){entry={x,y};break}}
 const spawn=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>({x:entry.x+dx,y:entry.y+dy})).find(p=>p.x>=e.x&&p.x<e.x+e.w&&p.y>=e.y&&p.y<e.y+e.h&&fl(p.x,p.y));
 const dist=[...Array(h)].map(()=>Array(w).fill(-1)),q=[[entry.x,entry.y]];dist[entry.y][entry.x]=0;
 while(q.length){const[x,y]=q.shift();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(T[ny]&&T[ny][nx]==='floor'&&dist[ny][nx]<0){dist[ny][nx]=dist[y][x]+1;q.push([nx,ny])}}}
 for(const r of order)r.dist=dist[r.cy][r.cx];const boss=order.slice(1).reduce((a,b)=>b.dist>a.dist?b:a);
 const ordered=order.slice().sort((a,b)=>a.dist-b.dist);
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++)if(T[y][x]==='floor'){const v=R();if(v<d.deco)T[y][x]='deco'}
 const reach=()=>{const seen=new Set([entry.x+','+entry.y]),q=[[entry.x,entry.y]];while(q.length){const[x,y]=q.pop();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(!seen.has(k)&&T[ny]&&(T[ny][nx]==='floor'||T[ny][nx]==='deco')){seen.add(k);q.push([nx,ny])}}}return seen};const total=reach().size;
 for(const r of order){if(r===boss||r===e)continue;if(R()<.5){const bx=r.x+1+(R()*(r.w-2)|0),by=r.y+1+(R()*(r.h-3)|0);if(bx!==r.cx&&by!==r.cy&&by!==r.y+r.h-2&&bx!==r.x+r.w-2){const old=T[by][bx];T[by][bx]='block';if(reach().size!==total-1)T[by][bx]=old}}}
 for(let y=boss.y;y<boss.y+boss.h;y++)for(let x=boss.x;x<boss.x+boss.w;x++)T[y][x]='floor';for(let y=e.y;y<e.y+e.h;y++)for(let x=e.x;x<e.x+e.w;x++)T[y][x]='floor';
 return{T,rooms,order:ordered,entry,spawn,boss,entryRoom:e}}
const WALK=new Set(['floor','path','deco','bridge']);
function entAt(x,y){return M.ents.find(e=>e.x===x&&e.y===y&&entVisible(e))}
function entVisible(e){if(e.hideIf&&G.flags[e.hideIf])return false;if(e.showIf&&!G.flags[e.showIf])return false;if(e.kind==='chest'&&G.chests[e.id]&&e.vanish)return false;return true}
function blocked(x,y){if(x<0||y<0||x>=M.w||y>=M.h)return true;if(!WALK.has(M.tiles[y][x]))return true;const e=entAt(x,y);return!!(e&&e.solid)}
function inSafeRoom(x,y){const rs=M.info&&M.info.order;if(!rs)return false;return rs.some(r=>r.safe&&x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h)}

async function enterMap(id,x,y,dir,quiet){M=buildMap(id);if(x==null&&M.info.spawn){x=M.info.spawn.x;y=M.info.spawn.y}P.x=x;P.y=y;P.fx=x;P.fy=y;P.moving=false;if(dir)P.dir=dir;P.trail=[{x,y},{x,y},{x,y}];G.map=id;
 $('area').textContent=M.def.name;Snd.music(M.def.music);if(!quiet)toast(M.def.name,M.def.sub||'');G.steps=12+(Math.random()*10|0);
 if(M.def.onEnter){await runScript(typeof M.def.onEnter==='string'?SCRIPTS[M.def.onEnter]:M.def.onEnter)}saveGame()}
async function warp(id,x,y,dir){lock();try{Snd.sfx('door');await fade(true);await enterMap(id,x,y,dir);await fade(false)}finally{unlock()}}

// ---------------- scripts ----------------
class GameOver extends Error{}
const API={say,choose,ask,sleep,toast,
 flag:k=>!!G.flags[k],set:(k,v=true)=>{G.flags[k]=v},
 give:async(item,n=1,quiet)=>{G.inv[item]=(G.inv[item]||0)+n;if(!quiet){Snd.sfx('chest');await say('',`Received ${ITEMS[item].name}${n>1?' ×'+n:''}!`)}},
 take:(item,n=1)=>{G.inv[item]=Math.max(0,(G.inv[item]||0)-n)},has:item=>(G.inv[item]||0)>0,
 gold:async n=>{G.gold+=n;Snd.sfx('buy');await say('',`Received ${n} pearls.`)},
 join:async id=>{join(id);Snd.sfx('level');await say('',`${CHARS[id].name} joined the party!`)},
 heal:()=>{healAll();Snd.sfx('heal')},
 battle:async spec=>{const r=await startBattle(spec);if(r==='lose')throw new GameOver();return r},
 shop:id=>openShop(id),warp:(m,x,y,d)=>warp(m,x,y,d),music:id=>Snd.music(id),fade,
 story:text=>storyCard(text),lv:()=>G.chars.sera.lv,party:()=>G.party.slice(),save:()=>saveGame(),
 ending:()=>ending(),shake:(a=8)=>{shakeAmt=a}};
async function runScript(fn){if(!fn)return;lock();try{await fn(API)}catch(e){if(e instanceof GameOver){busy=0;await gameOver();return}console.error(e)}finally{unlock()}}
async function storyCard(text){return new Promise(res=>{const s=screen(`<div class="full" style="cursor:pointer"><div class="story"></div><div style="margin-top:22px;color:var(--pink)">▼</div></div>`);
 const el=s.querySelector('.story');const chars=[...text];let i=0,done=false;const tm=setInterval(()=>{i+=2;el.textContent=chars.slice(0,i).join('');if(i>=chars.length){clearInterval(tm);done=true}},22);
 const adv=()=>{if(!done){clearInterval(tm);el.textContent=text;done=true;return}popUI(h);clearScreen();res()};const h=k=>{if(k==='a'||k==='b')adv()};pushUI(h);s.onclick=adv})}

// ---------------- interaction ----------------
const DIRS={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
async function interact(){const[dx,dy]=DIRS[P.dir],e=entAt(P.x+dx,P.y+dy);if(!e)return;
 if(e.kind==='npc'||e.kind==='boss'||e.kind==='sign'){const fn=typeof e.script==='function'?e.script:SCRIPTS[e.script];if(e.kind==='npc'&&!e.still)e.face=({up:'down',down:'up',left:'right',right:'left'})[P.dir];await runScript(fn)}
 else if(e.kind==='chest'){if(G.chests[e.id]){await runScript(async A=>A.say('','The chest is empty.'));return}G.chests[e.id]=true;const it=e.item;
  await runScript(async A=>{if(typeof it==='number'){await A.gold(it)}else if(it.startsWith('gear:')){const[,who,slot]=it.split(':');const g=G.gear[who];if(slot==='w')g.w=Math.min(g.w+1,GEAR.weapon[who].length-1);else{const na=Math.min(g.a+1,GEAR.armor.length-1);for(const k in G.gear)G.gear[k].a=na}Snd.sfx('chest');await A.say('',slot==='w'?`Found ${GEAR.weapon[who][g.w].name}! (${CHARS[who].name}'s weapon)`:`Found ${GEAR.armor[g.a].name}! (armor for the whole party)`);for(const p of G.party){const s=stats(p);G.chars[p].hp=Math.min(G.chars[p].hp,s.hp)}}else await A.give(it,1)})}
 else if(e.kind==='shrine'){await runScript(async A=>{const r=await A.ask('','A sea lily shrine glows softly. Rest here? (Restores the party and saves.)',['Rest and save','Not now']);if(r===0){A.heal();A.save();Snd.sfx('save');await A.say('','The party is restored. Your journey is saved.')}})}}
async function onStep(){const e=entAt(P.x,P.y);if(e&&e.kind==='warp'){await warp(e.to,e.tx,e.ty,e.dir||P.dir);return}
 if(e&&e.kind==='trigger'&&!(e.once&&G.flags[e.once])){if(e.once)G.flags[e.once]=true;await runScript(SCRIPTS[e.script]);return}
 const enc=M.def.enc;if(enc&&!inSafeRoom(P.x,P.y)&&!G.flags.noEnc){G.steps--;if(G.steps<=0){G.steps=enc.min+(Math.random()*(enc.max-enc.min)|0);const grp=pick(enc.groups);lock();let lost=false;try{const r=await startBattle({groups:grp,canFlee:true});lost=r==='lose'}finally{unlock()}if(lost){busy=0;await gameOver()}}}}

// ---------------- overworld update/draw ----------------
let shakeAmt=0,walkDT=.14;
function updateWorld(dt){if(busy||uiStack.length){K.hit={};return}
 if(P.moving){P.prog+=dt/walkDT;if(P.prog>=1){P.moving=false;P.fx=P.x;P.fy=P.y;onStep()}else{P.fx=P.from.x+(P.x-P.from.x)*P.prog;P.fy=P.from.y+(P.y-P.from.y)*P.prog}P.walkT+=dt;return}
 if(takeHit('menu')||takeHit('b')){openMenu();return}if(takeHit('a')){interact();return}
 const d=['up','down','left','right'].find(k=>K.held[k]);if(!d)return;P.dir=d;const[dx,dy]=DIRS[d],nx=P.x+dx,ny=P.y+dy;
 if(blocked(nx,ny)){const e=entAt(nx,ny);if(e&&e.kind==='boss')interact();return}
 P.trail.unshift({x:P.x,y:P.y});P.trail.length=4;P.from={x:P.x,y:P.y};P.x=nx;P.y=ny;P.moving=true;P.prog=0;if(Math.random()<.5)Snd.sfx('step')}
function drawWorld(t,dt){const vw=W/ZOOM,vh=H/ZOOM;c.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);
 let cx=P.fx*TS+TS/2-vw/2,cy=P.fy*TS+TS/2-vh/2;const mw=M.w*TS,mh=M.h*TS;cx=mw<vw?(mw-vw)/2:clamp(cx,0,mw-vw);cy=mh<vh?(mh-vh)/2:clamp(cy,0,mh-vh);
 if(shakeAmt>0){cx+=rnd(-shakeAmt,shakeAmt)/ZOOM;cy+=rnd(-shakeAmt,shakeAmt)/ZOOM;shakeAmt=Math.max(0,shakeAmt-dt*30)}
 c.fillStyle=THEMES[M.theme].void;c.fillRect(0,0,vw,vh);c.save();c.translate(-Math.round(cx*ZOOM)/ZOOM,-Math.round(cy*ZOOM)/ZOOM);
 const x0=Math.max(0,Math.floor(cx/TS)),y0=Math.max(0,Math.floor(cy/TS)),x1=Math.min(M.w-1,Math.ceil((cx+vw)/TS)),y1=Math.min(M.h-1,Math.ceil((cy+vh)/TS));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)drawTile(c,M,x,y,TS,t);
 const list=[];for(const e of M.ents)if(entVisible(e)&&e.x>=x0-1&&e.x<=x1+1&&e.y>=y0-1&&e.y<=y1+1)list.push({y:e.y,draw:()=>drawEntity(c,e,e.x*TS,e.y*TS,TS,t,G)});
 const walking=P.moving;G.party.forEach((id,i)=>{let px,py,dir=P.dir;if(i===0){px=P.fx;py=P.fy}else{const a=P.trail[i-1]||{x:P.x,y:P.y},b=P.trail[i]||a;const k=P.moving?P.prog:1;px=b.x+(a.x-b.x)*k;py=b.y+(a.y-b.y)*k;dir=a.x>b.x?'right':a.x<b.x?'left':a.y>b.y?'down':a.y<b.y?'up':P.dir}
  list.push({y:py-.01*i,draw:()=>drawHero(c,id,px*TS+TS/2,py*TS+TS-3,.55,t,walking?'walk':'idle',dir)})});
 list.sort((a,b)=>a.y-b.y).forEach(o=>o.draw());
 drawAmbient(c,M,cx,cy,vw,vh,t,dt);c.restore();
 if(M.def.dark){const lx=(P.fx*TS+TS/2-cx),ly=(P.fy*TS+TS/2-cy),r=(G.party.includes('nyx')?5.2:3.6)*TS;const g=c.createRadialGradient(lx,ly,r*.25,lx,ly,r);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,M.def.dark);c.fillStyle=g;c.fillRect(0,0,vw,vh)}
 if(M.def.tint){c.fillStyle=M.def.tint;c.fillRect(0,0,vw,vh)}}

// ---------------- menus ----------------
async function openMenu(){lock();Snd.sfx('select');try{for(;;){const h=Math.floor(G.time/3600),m=Math.floor(G.time/60)%60;
 const r=await choose([{label:'Party',right:''},{label:'Items',right:Object.values(G.inv).reduce((a,b)=>a+b,0)+''},{label:'Skills'},{label:'Sound',right:Snd.on?'On':'Off'},{label:'Controls'},{label:'Quit to title'}],{title:`${G.gold} pearls · ${h}h ${String(m).padStart(2,'0')}m · Saving happens at lily shrines`});
 if(r<0)break;if(r===0)await partyScreen();if(r===1)await itemMenu(false);if(r===2)await skillMenuField();if(r===3)Snd.toggle();if(r===4)await say('',isTouch?'Use the arrows to walk. A talks, opens chests and confirms. B or ☰ Menu opens this menu and goes back.':'Arrow keys or WASD walk. Enter, Space or Z talks, opens and confirms. Esc or X opens the menu and goes back.');
 if(r===5){const q=await choose([{label:'Quit (unsaved progress since the last shrine or new area is lost)'},{label:'Keep playing'}]);if(q===0){title();return}}}}finally{unlock()}}
function partyScreen(){return new Promise(res=>{const html=G.party.map(id=>{const s=stats(id),ch=G.chars[id],g=G.gear[id];return`<div class="pm"><b>${CHARS[id].name}</b> · Lv ${ch.lv}<div class="nums"><span>HP ${ch.hp}/${s.hp}</span><span>MP ${ch.mp}/${s.mp}</span></div><div class="nums"><span>ATK ${s.atk}</span><span>DEF ${s.def}</span></div><div class="nums"><span>MAG ${s.mag}</span><span>SPD ${s.spd}</span></div><div class="nums"><span>XP to next</span><span>${xpNext(ch.lv)-ch.xp}</span></div><div style="font-size:12px;color:var(--soft);margin-top:4px">${esc(GEAR.weapon[id][g.w].name)}<br>${esc(GEAR.armor[g.a].name)}</div></div>`}).join('');
 const s=screen(`<div class="full" style="cursor:pointer"><h2 style="font:900 28px Cinzel,serif;margin:0 0 14px">Party</h2><div class="stat">${html}</div><p style="color:var(--soft);margin-top:18px">Tap or press any button to close</p></div>`);
 const done=()=>{popUI(h);clearScreen();res()};const h=k=>{if(k==='a'||k==='b')done()};pushUI(h);s.onclick=done})}
async function pickMember(title,filter){const ids=G.party;const r=await choose(ids.map(id=>{const s=stats(id),ch=G.chars[id];return{label:CHARS[id].name,right:`HP ${ch.hp}/${s.hp} · MP ${ch.mp}/${s.mp}`,disabled:filter&&!filter(id)}}),{title});return r<0?null:ids[r]}
async function itemMenu(){for(;;){const ids=Object.keys(G.inv).filter(k=>G.inv[k]>0);if(!ids.length){await say('','Your bag is empty.');return}
 const r=await choose(ids.map(k=>({label:ITEMS[k].name,right:'×'+G.inv[k],desc:ITEMS[k].desc,disabled:!ITEMS[k].field})),{title:'Items',desc:true});if(r<0)return;const it=ITEMS[ids[r]];
 if(it.all){for(const id of G.party)if(G.chars[id].hp>0){const ch=G.chars[id],s=stats(id);if(it.hp)ch.hp=Math.min(s.hp,ch.hp+it.hp);if(it.hpPct)ch.hp=Math.min(s.hp,ch.hp+Math.round(s.hp*it.hpPct));if(it.mp)ch.mp=Math.min(s.mp,ch.mp+it.mp)}G.inv[ids[r]]--;Snd.sfx('heal');continue}const who=await pickMember('Use on…',id=>it.revive?G.chars[id].hp<=0:G.chars[id].hp>0);if(!who)continue;applyItemField(ids[r],who)}}
function applyItemField(k,who){const it=ITEMS[k],ch=G.chars[who],s=stats(who);if(it.hp)ch.hp=Math.min(s.hp,ch.hp+it.hp);if(it.hpPct)ch.hp=Math.min(s.hp,ch.hp+Math.round(s.hp*it.hpPct));if(it.mp)ch.mp=Math.min(s.mp,ch.mp+it.mp);if(it.revive)ch.hp=Math.max(1,Math.round(s.hp*it.revive));if(it.cure)ch.st={};G.inv[k]--;Snd.sfx('heal')}
async function skillMenuField(){const caster=await pickMember('Who casts?',id=>skillsOf(id).some(s=>SKILLS[s].field));if(!caster)return;const list=skillsOf(caster).filter(s=>SKILLS[s].field);
 const r=await choose(list.map(s=>({label:SKILLS[s].name,right:SKILLS[s].mp+' MP',disabled:G.chars[caster].mp<SKILLS[s].mp,desc:SKILLS[s].desc})),{title:'Skills',desc:true});if(r<0)return;const sk=SKILLS[list[r]];
 const targets=sk.target==='allies'?G.party:[await pickMember('Cast on…',id=>sk.revive?G.chars[id].hp<=0:G.chars[id].hp>0)];if(!targets[0])return;G.chars[caster].mp-=sk.mp;
 for(const id of targets){const ch=G.chars[id],s=stats(id);if(sk.revive&&ch.hp<=0)ch.hp=Math.round(s.hp*sk.revive);else if(ch.hp>0)ch.hp=Math.min(s.hp,ch.hp+Math.round(stats(caster).mag*sk.power*1.4))}Snd.sfx('heal')}
async function openShop(id){const S=SHOPS[id];for(;;){const r=await choose([{label:'Buy supplies'},{label:'Upgrade gear'},{label:'Sell'},{label:'Leave'}],{title:`${S.name} · ${G.gold} pearls`});if(r<0||r===3)return;
 if(r===0){for(;;){const r2=await choose(S.items.map(k=>({label:ITEMS[k].name,right:`${ITEMS[k].price} · own ${G.inv[k]||0}`,desc:ITEMS[k].desc,disabled:G.gold<ITEMS[k].price})),{title:`Buy · ${G.gold} pearls`,desc:true});if(r2<0)break;const k=S.items[r2];G.gold-=ITEMS[k].price;G.inv[k]=(G.inv[k]||0)+1;Snd.sfx('buy')}}
 if(r===1){for(;;){const opts=[];for(const who of G.party){const g=G.gear[who],nw=GEAR.weapon[who][g.w+1];if(nw&&g.w+1<=S.tier)opts.push({who,slot:'w',it:nw,label:`${CHARS[who].name}: ${nw.name}`,right:nw.price+'',desc:`ATK +${nw.atk}${nw.mag?' · MAG +'+nw.mag:''} (now ${GEAR.weapon[who][g.w].name})`})}
   const na=GEAR.armor[G.gear.sera.a+1];if(na&&G.gear.sera.a+1<=S.tier)opts.push({slot:'a',it:na,label:`Party armor: ${na.name}`,right:na.price+'',desc:`DEF +${na.def}, HP +${na.hp} for everyone (now ${GEAR.armor[G.gear.sera.a].name})`});
   if(!opts.length){await say(S.keeper,'That\'s the finest gear I have, friend. Check back deeper down.');break}
   const r3=await choose(opts.map(o=>({label:o.label,right:o.right,desc:o.desc,disabled:G.gold<o.it.price})),{title:`Upgrades · ${G.gold} pearls`,desc:true});if(r3<0)break;const o=opts[r3];G.gold-=o.it.price;
   if(o.slot==='w')G.gear[o.who].w++;else for(const k in G.gear)G.gear[k].a++;Snd.sfx('level');for(const p of G.party){const s=stats(p);G.chars[p].hp=Math.min(G.chars[p].hp,s.hp)}}}
 if(r===2){for(;;){const ids=Object.keys(G.inv).filter(k=>G.inv[k]>0&&ITEMS[k].price);if(!ids.length){await say(S.keeper,'Nothing to sell? No worries.');break}
   const r4=await choose(ids.map(k=>({label:ITEMS[k].name,right:`${Math.floor(ITEMS[k].price/2)} · own ${G.inv[k]}`})),{title:`Sell · ${G.gold} pearls`});if(r4<0)break;const k=ids[r4];G.inv[k]--;G.gold+=Math.floor(ITEMS[k].price/2);Snd.sfx('buy')}}}}

// ---------------- battle bridge ----------------
async function startBattle(spec){mode='battle-in';Snd.sfx('encounter');$('hud').hidden=true;$('pad').hidden=true;$('ab').hidden=true;document.body.classList.remove('padOn');
 for(let i=0;i<3;i++){$('fade').style.opacity=.7;await sleep(70);$('fade').style.opacity=0;await sleep(70)}await fade(true);mode='battle';
 const r=await Battle.run(spec);await fade(true);mode='world';showWorldHUD();Snd.music(M.def.music);await fade(false);return r}
function showWorldHUD(){$('hud').hidden=false;$('pad').hidden=!isTouch;$('ab').hidden=!isTouch;document.body.classList.toggle('padOn',isTouch&&getComputedStyle($('pad')).display!=='none')}

// ---------------- title / game over / ending ----------------
function title(){mode='title';busy=0;document.body.classList.remove('padOn');$('hud').hidden=true;$('pad').hidden=true;$('ab').hidden=true;$('dlg').hidden=true;document.querySelectorAll('.menu').forEach(m=>m.remove());uiStack.length=0;Snd.music('title');
 const sv=store.get('tb.save',null);const s=screen(`<div class="full"><a class="back" href="../">← Sea Lily Games</a><h1>Tidebound</h1><p class="sub">A Sea Lily Games RPG. Follow the stolen light from the reef to the bottom of the world… and below it.</p>
 ${sv?`<button class="big" id="cont">Continue<br><small style="font-weight:700;font-size:13px">${esc(MAPS[sv.map].name)} · Sera Lv ${sv.chars.sera.lv} · ${Math.floor(sv.time/3600)}h ${String(Math.floor(sv.time/60)%60).padStart(2,'0')}m</small></button>`:''}
 <button class="big ${sv?'alt':''}" id="new">New Game</button><button class="big alt" id="snd2">Sound: ${Snd.on?'On':'Off'}</button><p style="color:var(--soft);font-size:13px;margin-top:16px">${isTouch?'Touch controls appear in game.':'Arrow keys/WASD to move · Enter/Space to act · Esc for menu'}</p></div>`);
 const btns=[...s.querySelectorAll('.big')];let sel=0;const paint=()=>btns.forEach((b,i)=>b.style.outline=i===sel&&!isTouch?'3px solid #fff':'');paint();
 const h=k=>{if(k==='up'||k==='down'){sel=(sel+(k==='up'?-1:1)+btns.length)%btns.length;paint()}if(k==='a')btns[sel].click()};pushUI(h);
 const go=async f=>{popUI(h);clearScreen();await f()};
 if(sv)$('cont').onclick=()=>go(async()=>{G=sv;lastSave=JSON.parse(JSON.stringify(G));startWorld(G.map,G.x,G.y,G.dir)});
 $('new').onclick=()=>{if(sv&&!confirmNew){confirmNew=true;$('new').textContent='Tap again to overwrite your save';return}go(async()=>{newGame();await storyCard(INTRO);startWorld(START.map,START.x,START.y,'up',true)})};
 $('snd2').onclick=()=>{Snd.toggle();$('snd2').textContent='Sound: '+(Snd.on?'On':'Off');if(Snd.on)Snd.music('title')}}
let confirmNew=false;
async function startWorld(id,x,y,dir,isNew){mode='world';showWorldHUD();await enterMap(id,x,y,dir);if(isNew&&SCRIPTS.opening)await runScript(SCRIPTS.opening)}
async function gameOver(){mode='over';Snd.music(null);Snd.sfx('death');$('hud').hidden=true;
 await new Promise(res=>{const s=screen(`<div class="full"><h1 style="font-size:clamp(34px,9vw,56px)">Sera's light fades…</h1><p class="sub">But the sea remembers. Rise again from the last place you rested.</p><button class="big" id="rise">Rise again</button><button class="big alt" id="ttl">Title screen</button></div>`);
  const h=k=>{if(k==='a')$('rise').click()};pushUI(h);$('rise').onclick=async()=>{popUI(h);clearScreen();const sv=store.get('tb.save',lastSave);G=sv;healAll();mode='world';showWorldHUD();await enterMap(G.map,G.x,G.y,G.dir,true);res()};$('ttl').onclick=()=>{popUI(h);clearScreen();title();res()}})}
async function ending(){mode='ending';$('hud').hidden=true;$('pad').hidden=true;$('ab').hidden=true;Snd.music('ending');for(const t of ENDING)await storyCard(t);
 const h=Math.floor(G.time/3600),m=Math.floor(G.time/60)%60;G.flags.cleared=true;store.set('tb.save',G);store.set('tb.cleared',(store.get('tb.cleared',0))+1);
 await new Promise(res=>{const s=screen(`<div class="full"><h1>The End</h1><p class="sub">Sera brought the light home.<br>Final level ${G.chars.sera.lv} · ${h}h ${String(m).padStart(2,'0')}m<br><br>Tidebound · a Sea Lily Games RPG</p><button class="big" id="ttl">Title screen</button><a class="big alt" href="../" style="text-decoration:none;line-height:54px">Back to Sea Lily Games</a></div>`);$('ttl').onclick=()=>{clearScreen();title();res()}})}

// ---------------- main loop ----------------
let last=performance.now();
function frame(now){const dt=Math.min(window.TB_DTCAP||.05,(now-last)/1000);last=now;const t=now/1000;
 if(mode==='world'){if(!busy&&!uiStack.length)G.time+=dt;updateWorld(dt);drawWorld(t,dt)}
 else if(mode==='battle'){G.time+=dt;Battle.update(dt);Battle.draw(c,t,dt)}
 else if(mode==='title'||mode==='over'||mode==='ending'||mode==='battle-in'){c.setTransform(DPR,0,0,DPR,0,0);drawTitleBG(c,W,H,t)}
 requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&mode==='world')try{saveGame()}catch(e){}});
title();requestAnimationFrame(frame);
