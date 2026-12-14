// Tidebound battle system with animated actions.
const Battle=(()=>{
 const B={en:[],pa:[],fx:[],shake:0,flash:0,flashCol:'#fff',bw:400,bh:700,theme:'reef',hi:null,tap:null,boss:null,t:0};
 const tweens=new Set();
 const E={lin:p=>p,out:p=>1-(1-p)**3,in:p=>p*p*p,io:p=>p<.5?4*p**3:1-(-2*p+2)**3/2,back:p=>1+2.7*(p-1)**3+1.7*(p-1)**2};
 function tw(o,props,dur,ease=E.io){for(const t of tweens)if(t.o===o)for(const k in props)delete t.to[k];return new Promise(res=>{const from={};for(const k in props)from[k]=o[k];let el=0;
  const t={o,to:{...props},step(dt){el+=dt;const p=Math.min(1,el/dur),e=p>=1?1:ease(p);for(const k in this.to)o[k]=from[k]+(this.to[k]-from[k])*e;if(p>=1){tweens.delete(t);res()}}};tweens.add(t)})}
 const wait=s=>new Promise(r=>setTimeout(r,s*1000));
 function layout(){let bw=400,bh=H*bw/W;if(bh<380){bh=380;bw=W*bh/H}B.bw=bw;B.bh=bh;const ne=B.en.length;
  B.en.forEach((u,i)=>{const n=ne,span=Math.min(bw*.9,n*110);u.hx=bw/2-span/2+span*(i+.5)/n;u.hy=bh*(u.boss?.27:.3)+(n>2&&i%2?bh*.045:0)});
  const np=B.pa.length,pspan=Math.min(bw*.86,np*120);const wide=W>760;B.pa.forEach((u,i)=>{u.hx=bw/2-pspan/2+pspan*(i+.5)/np;u.hy=bh*(wide?.64:.53)})}
 const C=()=>W/B.bw;
 // ---------- effects ----------
 function part(x,y,o={}){B.fx.push({k:'p',x,y,vx:o.vx??rnd(-80,80),vy:o.vy??rnd(-120,20),life:o.life??rnd(.4,.8),max:o.life??.7,col:o.col||'#fff',sz:o.sz??rnd(2,4.5),g:o.g??160,glow:o.glow})}
 function burst(x,y,col,n=18,sp=160,o={}){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=rnd(sp*.3,sp);part(x,y,{vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,col,life:rnd(.35,.75),g:o.g??90,sz:rnd(2,5),glow:o.glow})}}
 function ring(x,y,col,r0=6,r1=60,life=.4,w=4){B.fx.push({k:'r',x,y,r0,r1,life,max:life,col,w})}
 function slash(x,y,col,dir=1,size=46){B.fx.push({k:'s',x,y,col,dir,size,life:.32,max:.32})}
 function num(x,y,text,col='#fff',big){B.fx.push({k:'n',x,y,text:String(text),col,life:1.1,max:1.1,vy:-70,big})}
 function stars(x,y){for(let i=0;i<5;i++)B.fx.push({k:'star',x,y,a:i/5*Math.PI*2,life:1.1,max:1.1})}
 function stepFx(dt){for(const f of B.fx){f.life-=dt;if(f.k==='p'){f.vy+=f.g*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.98}else if(f.k==='n'){f.y+=f.vy*dt;f.vy*=.9}else if(f.k==='star')f.a+=dt*5}B.fx=B.fx.filter(f=>f.life>0)}
 function drawFx(c){for(const f of B.fx){const p=Math.max(0,f.life/f.max);c.globalAlpha=Math.min(1,p*1.4);
  if(f.k==='p'){if(f.glow){c.shadowColor=f.col;c.shadowBlur=10}c.fillStyle=f.col;c.beginPath();c.arc(f.x,f.y,f.sz*p+.5,0,7);c.fill();c.shadowBlur=0}
  else if(f.k==='r'){const r=f.r0+(f.r1-f.r0)*(1-p);c.strokeStyle=f.col;c.lineWidth=f.w*p+1;c.beginPath();c.arc(f.x,f.y,r,0,7);c.stroke()}
  else if(f.k==='s'){const q=1-p,s=f.size;c.save();c.translate(f.x,f.y);c.scale(f.dir,1);c.lineCap='round';for(let k=0;k<3;k++){c.strokeStyle=k===0?f.col:'rgba(255,255,255,.9)';c.lineWidth=(k===0?9:3)*p+1;c.beginPath();const a0=-2.4+q*.6,a1=a0+2.2*Math.min(1,q*2.2);c.arc(-s*.1,s*.1,s,a0,a1);c.stroke();if(k===0)c.globalAlpha*=.6}c.restore()}
  else if(f.k==='n'){const sz=f.big?30:22;c.font=`900 ${sz}px Nunito,sans-serif`;c.textAlign='center';c.lineWidth=5;c.strokeStyle='rgba(0,0,0,.75)';const bounce=f.life>f.max-.15?(1-(f.max-f.life)/.15)*-8:0;c.strokeText(f.text,f.x,f.y+bounce);c.fillStyle=f.col;c.fillText(f.text,f.x,f.y+bounce)}
  else if(f.k==='star'){c.fillStyle='#ffd166';const x=f.x+Math.cos(f.a)*22,y=f.y+Math.sin(f.a)*7;c.font='16px sans-serif';c.textAlign='center';c.fillText('✦',x,y)}}c.globalAlpha=1}
 // ---------- units ----------
 function mkEnemy(id){const d=ENEMIES[id];return{side:'e',id,name:d.name,d,art:d.art,col:d.col,boss:!!d.boss,s:{hp:d.hp,mp:99,atk:d.atk,def:d.def,mag:d.mag,spd:d.spd},hp:d.hp,mp:99,st:{},ox:0,oy:0,sc:1,alpha:1,flashT:0,alive:true,scale:d.scale||1,phase:1}}
 function mkHero(id){const s=stats(id),ch=G.chars[id];return{side:'p',id,name:CHARS[id].name,s,hp:ch.hp,mp:ch.mp,st:{...ch.st},ox:0,oy:0,sc:1,alpha:1,flashT:0,alive:ch.hp>0,pose:'idle'}}
 const alive=side=>(side==='e'?B.en:B.pa).filter(u=>u.alive);
 function cx(u){return u.hx+u.ox}function cy(u){return u.hy+u.oy-(u.side==='e'?ENEMY_H(u)/2:30)}
 const ENEMY_H=u=>(u.boss?110:64)*u.scale;
 function hud(){$('party').innerHTML=B.pa.map(u=>`<div class="pm${u===B.actor?' act':''}${u.alive?'':' ko'}"><b>${esc(u.name)}</b><div class="bar hp"><i style="width:${u.hp/u.s.hp*100}%"></i></div><div class="bar mp"><i style="width:${u.s.mp?u.mp/u.s.mp*100:0}%"></i></div><div class="nums"><span>${u.hp}/${u.s.hp}</span><span>${u.mp} MP</span></div><div class="st">${stTxt(u)}</div></div>`).join('')}
 function stTxt(u){const m={poison:'Poison',burn:'Burn',stun:'Stun',blind:'Blind',shield:'Shield',taunt:'Guarding',atkUp:'ATK↑',defDown:'DEF↓',regen:'Regen'};return Object.keys(u.st).filter(k=>u.st[k]>0&&m[k]).map(k=>m[k]).join(' · ')}
 function log(t){const l=$('log');l.hidden=!t;l.textContent=t||''}
 // ---------- damage ----------
 function calc(a,t,sk){const mag=sk.kind==='mag';let A=mag?a.s.mag:a.s.atk;if(a.st.atkUp>0)A*=1.35;let D=mag?t.s.def*.6:t.s.def;if(t.st.shield>0)D*=1.6;if(t.defending)D*=1.8;if(t.st.defDown>0)D*=.6;
  let d=sk.power*A*A/(A+D)*1.25*rnd(.9,1.1);let crit=false,note='';const el=sk.el||'phys',tw=t.d&&t.d.weak||[],tr=t.d&&t.d.resist||[];
  if(tw.includes(el)){d*=1.6;note='WEAK!'}else if(tr.includes(el)){d*=.5;note='resist'}
  if(!mag&&Math.random()<(sk.crit||.07)){d*=1.6;crit=true}return{d:Math.max(1,Math.round(d)),crit,note}}
 async function hurt(t,dmg,col,crit,note){t.hp=Math.max(0,t.hp-dmg);t.flashT=.18;num(cx(t),cy(t)-10,dmg,crit?'#ffd166':col||'#fff',crit);if(crit)num(cx(t),cy(t)-38,'CRITICAL','#ffd166');else if(note)num(cx(t),cy(t)-36,note,note==='WEAK!'?'#ff8fab':'#9fc3cf');
  B.shake=crit?10:5;Snd.sfx(crit?'crit':'hit');const kb=t.side==='e'?-14:14;tw(t,{oy:kb},.08,E.out).then(()=>tw(t,{oy:0},.25,E.out));if(t.side==='p')t.pose='hurt';
  if(t.hp<=0)await die(t);else if(t.side==='p')setTimeout(()=>{if(t.alive)t.pose='idle'},350);hud()}
 async function die(t){t.alive=false;if(t.side==='e'){Snd.sfx('death');for(let i=0;i<26;i++)part(cx(t)+rnd(-30,30)*t.scale,cy(t)+rnd(-30,30)*t.scale,{col:i%2?t.col[0]:'#fff',vy:rnd(-160,-40),g:-40,life:rnd(.5,1),glow:true});await tw(t,{alpha:0,sc:1.25},.45,E.out)}
  else{t.pose='ko';t.st={};num(cx(t),cy(t)-30,'KO','#ff6b6b')}}
 async function healFx(t,amt){t.hp=Math.min(t.s.hp,t.hp+amt);num(cx(t),cy(t)-10,'+'+amt,'#5bf0c8');for(let i=0;i<16;i++)part(cx(t)+rnd(-24,24),cy(t)+rnd(0,30),{vx:rnd(-10,10),vy:rnd(-110,-50),g:-10,col:i%2?'#5bf0c8':'#ffd6e3',life:rnd(.6,1),glow:true});ring(cx(t),cy(t)+18,'#5bf0c8',4,40,.5,3);hud()}
 // ---------- action animations ----------
 async function lunge(a,t,fn){const dx=cx(t)-cx(a),dy=(t.hy+t.oy)-(a.hy+a.oy);const k=.72;a.pose='attack';await tw(a,{ox:a.ox+dx*k,oy:a.oy+dy*k-(a.side==='p'?-30:0)},.2,E.out);await fn();await wait(.08);await tw(a,{ox:0,oy:0},.26,E.io);a.pose='idle'}
 async function charge(a,col){a.pose='cast';Snd.sfx('magic');for(let i=0;i<14;i++){const ang=Math.random()*Math.PI*2,r=rnd(40,70);part(cx(a)+Math.cos(ang)*r,cy(a)+Math.sin(ang)*r,{vx:-Math.cos(ang)*r*2.6,vy:-Math.sin(ang)*r*2.6,g:0,life:.38,col,glow:true})}ring(cx(a),cy(a),col,50,6,.38,3);await wait(.38)}
 async function bolt(a,t,col,kind){const o={x:cx(a),y:cy(a)},tx=cx(t),ty=cy(t),mx=(o.x+tx)/2+rnd(-60,60),my=Math.min(o.y,ty)-rnd(40,90);const p={k:0};
  const trail=setInterval(()=>{const q=p.k,x=(1-q)**2*o.x+2*(1-q)*q*mx+q*q*tx,y=(1-q)**2*o.y+2*(1-q)*q*my+q*q*ty;p.x=x;p.y=y;for(let i=0;i<3;i++)part(x+rnd(-4,4),y+rnd(-4,4),{vx:rnd(-20,20),vy:rnd(-20,20),g:0,life:.35,col:i?col:'#fff',sz:rnd(2,5),glow:true})},16);
  B.fx.push(p.orb={k:'p',x:o.x,y:o.y,vx:0,vy:0,g:0,life:9,max:9,col:'#fff',sz:6,glow:true});
  await tw(p,{k:1},kind==='fast'?.22:.34,E.in);clearInterval(trail);p.orb.life=0;burst(tx,ty,col,22,190,{glow:true});ring(tx,ty,col,6,58,.35,4);B.flash=.12;B.flashCol=col}
 async function wave(side,col){const xs=alive(side).map(cx),y=alive(side).length?cy(alive(side)[0]):B.bh*.3;const x0=Math.min(...xs)-60,x1=Math.max(...xs)+60;const p={x:x0};
  const tm=setInterval(()=>{for(let i=0;i<6;i++)part(p.x+rnd(-10,10),y+rnd(-50,40),{vx:rnd(-30,30),vy:rnd(-60,10),g:20,col:i%2?col:'#fff',life:.5,glow:true})},16);await tw(p,{x:x1},.45,E.io);clearInterval(tm);B.flash=.15;B.flashCol=col;B.shake=8}
 async function shield(t,col){ring(cx(t),cy(t),col,10,54,.5,5);ring(cx(t),cy(t),'#fff',4,40,.4,2);Snd.sfx('guard');await wait(.2)}
 // ---------- execute ----------
 async function act(a,sk,targets){log(`${a.name}${sk.id==='attack'?' attacks!':' uses '+sk.name+'!'}`);await wait(.25);
  if(sk.mp&&a.side==='p'){a.mp-=sk.mp;hud()}
  const col=sk.col||({light:'#ffe9a8',fire:'#ff7a1a',dark:'#b388ff',ice:'#9ff7ff',water:'#7fe3f0',poison:'#9b6bff'}[sk.el]||'#fff');
  if(sk.type==='heal'||sk.type==='revive'){await charge(a,'#5bf0c8');Snd.sfx('heal');for(const t of targets){if(sk.type==='revive'){if(!t.alive){t.alive=true;t.pose='idle';t.hp=0;await healFx(t,Math.round(t.s.hp*sk.revive))}}else if(t.alive)await healFx(t,Math.round(a.s.mag*sk.power*1.4*rnd(.95,1.05)));if(sk.cure)t.st={}}a.pose='idle';return}
  if(sk.type==='buff'){await charge(a,col);for(const t of targets){if(!t.alive)continue;await shield(t,col);for(const k in sk.st)t.st[k]=sk.st[k];if(sk.st.taunt)t.st.taunt=sk.st.taunt;num(cx(t),cy(t)-20,sk.label||sk.name,col);Snd.sfx('buff')}hud();a.pose='idle';return}
  const hitOne=async t=>{if(!t.alive)return;if(sk.kind!=='mag'&&a.st.blind>0&&Math.random()<.5){num(cx(t),cy(t)-10,'MISS','#9fc3cf');Snd.sfx('miss');return}
   const hits=sk.hits||1;for(let h=0;h<hits&&t.alive;h++){const r=calc(a,t,sk);if(sk.kind!=='mag')slash(cx(t),cy(t),col,a.side==='p'?1:-1,40*(t.scale||1));await hurt(t,r.d,'#fff',r.crit,r.note);
    if(sk.drain&&a.alive){const hd=Math.round(r.d*sk.drain);a.hp=Math.min(a.s.hp,a.hp+hd);num(cx(a),cy(a)-10,'+'+hd,'#5bf0c8')}if(hits>1)await wait(.12)}
   if(t.alive&&sk.st&&Math.random()<(sk.chance||.5)){for(const k in sk.st){t.st[k]=sk.st[k];num(cx(t),cy(t)-48,({poison:'Poisoned',burn:'Burned',stun:'Stunned',blind:'Blinded',defDown:'DEF down'})[k]||k,'#ffd166');if(k==='stun')stars(cx(t),cy(t)-40);if(k==='poison')Snd.sfx('poison')}hud()}};
  if(sk.kind==='mag'){await charge(a,col);if(targets.length>1){await wave(targets[0].side,col);Snd.sfx(sk.el==='fire'?'fire':sk.el==='dark'?'dark':sk.el==='ice'?'ice':'light');await Promise.all(targets.map(t=>hitOne(t)))}else{await bolt(a,targets[0],col);Snd.sfx(sk.el==='fire'?'fire':sk.el==='dark'?'dark':sk.el==='ice'?'ice':'light');await hitOne(targets[0])}a.pose='idle'}
  else if(targets.length>1){a.pose='attack';await tw(a,{oy:a.oy+(a.side==='p'?-40:30)},.18,E.out);await wave(targets[0].side,col);for(const t of targets)hitOne(t);await wait(.45);await tw(a,{ox:0,oy:0},.25);a.pose='idle'}
  else await lunge(a,targets[0],()=>hitOne(targets[0]))}
 // ---------- turns ----------
 async function heroTurn(u){B.actor=u;hud();log(`${u.name}'s turn`);u.defending=false;
  for(;;){const items=[{label:'Attack'},{label:'Skills',disabled:!skillsOf(u.id).some(s=>SKILLS[s].battle!==false)},{label:'Items',disabled:!Object.keys(G.inv).some(k=>G.inv[k]>0&&ITEMS[k].battle)},{label:'Defend'}];if(B.canFlee)items.push({label:'Run'});
   const r=await choose(items,{pos:'battle',cancel:false,title:`${u.name} · ${u.hp}/${u.s.hp} HP · ${u.mp} MP`});
   if(r===0){const t=await pickTarget('e');if(!t)continue;return{sk:SKILLS.attack,targets:[t]}}
   if(r===1){const list=skillsOf(u.id).filter(s=>SKILLS[s].battle!==false);const r2=await choose(list.map(s=>({label:SKILLS[s].name,right:SKILLS[s].mp+' MP',disabled:u.mp<SKILLS[s].mp,desc:SKILLS[s].desc})),{pos:'battle',desc:true,title:'Skills'});if(r2<0)continue;const sk=SKILLS[list[r2]];
    const tg=await targetsFor(sk,u);if(!tg)continue;return{sk,targets:tg}}
   if(r===2){const ids=Object.keys(G.inv).filter(k=>G.inv[k]>0&&ITEMS[k].battle);const r3=await choose(ids.map(k=>({label:ITEMS[k].name,right:'×'+G.inv[k],desc:ITEMS[k].desc})),{pos:'battle',desc:true,title:'Items'});if(r3<0)continue;
    const it=ITEMS[ids[r3]];const tg=it.dmg?await targetsFor({target:it.all?'all':'one'},u):it.all?alive('p'):[await pickTarget('p',it.revive?x=>!x.alive:x=>x.alive)];if(!tg||!tg[0])continue;return{item:ids[r3],targets:tg}}
   if(r===3)return{defend:true};if(r===4)return{flee:true}}}
 async function targetsFor(sk,u){if(sk.target==='all')return alive('e');if(sk.target==='allies')return B.pa.filter(p=>sk.type==='revive'?!p.alive:p.alive);if(sk.target==='self')return[u];
  if(sk.target==='ally'){const t=await pickTarget('p',sk.type==='revive'?x=>!x.alive:x=>x.alive);return t?[t]:null}const t=await pickTarget('e');return t?[t]:null}
 async function pickTarget(side,ok=x=>x.alive){const list=(side==='e'?B.en:B.pa).filter(ok);if(!list.length)return null;
  const p=choose(list.map(u=>({label:u.name,right:u.side==='e'?`${Math.ceil(u.hp/u.s.hp*100)}%`:`${u.hp}/${u.s.hp}`})),{pos:'battle',title:'Choose a target',onMove:i=>{B.hi=list[i]}});
  B.tap=u=>{const i=list.indexOf(u);if(i>=0){B.tapIdx=i;uiKey('__tap'+i)}};
  const res=await new Promise(async r=>{const m=document.querySelectorAll('.menu');const menu=m[m.length-1];B.tapHook=u=>{const i=list.indexOf(u);if(i>=0&&menu){const b=menu.querySelectorAll('button')[i];b&&b.click()}};r(await p)});
  B.hi=null;B.tapHook=null;return res<0?null:list[res]}
 async function useItem(a,k,targets){const it=ITEMS[k];G.inv[k]--;log(`${a.name} uses ${it.name}!`);a.pose='cast';await wait(.3);
  if(it.dmg){Snd.sfx('fire');for(const t of targets){await bolt(a,t,it.col||'#ff7a1a','fast');await hurt(t,Math.round(it.dmg*rnd(.9,1.1)),'#fff',false,'')}a.pose='idle';return}
  for(const t of targets){if(it.revive&&!t.alive){t.alive=true;t.pose='idle';t.hp=0;await healFx(t,Math.round(t.s.hp*it.revive))}else if(t.alive){if(it.hp)await healFx(t,it.hp);if(it.hpPct)await healFx(t,Math.round(t.s.hp*it.hpPct));if(it.mp){t.mp=Math.min(t.s.mp,t.mp+it.mp);num(cx(t),cy(t)-26,'+'+it.mp+' MP','#7fb8ff');Snd.sfx('heal')}if(it.cure){t.st={};num(cx(t),cy(t)-40,'Cured','#5bf0c8')}}}hud();a.pose='idle'}
 function aiChoose(u){const opts=u.d.skills||['attack'];let id=pick(opts);if(u.d.ai)id=u.d.ai(u,B)||id;const sk=SKILLS[id];
  if(sk.type==='heal'||sk.type==='buff')return{sk,targets:sk.target==='allies'?alive('e'):[u]};
  if(sk.target==='all')return{sk,targets:alive('p')};const ps=alive('p'),taunt=ps.find(p=>p.st.taunt>0);let t=taunt&&Math.random()<.75?taunt:pick(ps);if(Math.random()<.25){t=ps.reduce((a,b)=>b.hp<a.hp?b:a)}return{sk,targets:[t]}}
 async function tick(u){if(!u.alive)return;for(const k of['poison','burn']){if(u.st[k]>0){const d=Math.max(1,Math.round(u.s.hp*(k==='burn'?.09:.07)));num(cx(u),cy(u)-10,d,k==='burn'?'#ff7a1a':'#b388ff');u.hp=Math.max(0,u.hp-d);u.flashT=.15;for(let i=0;i<8;i++)part(cx(u)+rnd(-20,20),cy(u)+rnd(-10,20),{vy:rnd(-60,-20),g:-20,col:k==='burn'?'#ff7a1a':'#9b6bff',life:.6});if(u.hp<=0)await die(u);await wait(.25)}}
  if(u.st.regen>0&&u.alive){await healFx(u,Math.round(u.s.hp*.08))}for(const k in u.st)if(u.st[k]>0)u.st[k]--;hud()}
 async function run(spec){B.en=[];B.fx=[];const ids=spec.groups;for(const id of ids)B.en.push(mkEnemy(id));B.pa=G.party.map(mkHero);B.canFlee=spec.canFlee!==false&&!B.en.some(e=>e.boss);B.boss=B.en.find(e=>e.boss)||null;
  B.theme=spec.bg||M.def.battleBg||M.theme;layout();$('party').hidden=false;hud();Snd.music(spec.music||(B.boss?(B.boss.d.music||'boss'):M.def.battleMusic||'battle'));
  for(const u of B.en){u.alpha=0;u.oy=-30;tw(u,{alpha:1,oy:0},.5,E.out)}await fade(false);log(B.boss?`${B.boss.name} appears!`:`${B.en.length>1?'Enemies appear':B.en[0].name+' appears'}!`);await wait(.7);
  let result=null,round=0;
  while(!result){round++;const order=[...B.pa,...B.en].filter(u=>u.alive).map(u=>({u,k:u.s.spd*rnd(.85,1.15)})).sort((a,b)=>b.k-a.k).map(o=>o.u);
   for(const u of order){if(!u.alive)continue;if(!alive('e').length||!alive('p').length)break;
    if(u.side==='e'&&u.d.phase2&&u.phase===1&&u.hp<u.s.hp*.5){u.phase=2;log(u.d.phase2.text);B.flash=.3;B.flashCol=u.col[0];B.shake=14;Snd.sfx('dark');Object.assign(u.s,u.d.phase2.stats||{});if(u.d.phase2.skills)u.d.skills=u.d.phase2.skills;await wait(1.2)}
    if(u.st.stun>0){log(`${u.name} is stunned!`);stars(cx(u),cy(u)-40);await wait(.6);u.st.stun--;continue}
    if(u.side==='p'){const cmd=await heroTurn(u);B.actor=null;hud();
     if(cmd.flee){log('Sera tries to slip away…');await wait(.4);const avgE=alive('e').reduce((a,e)=>a+e.s.spd,0)/alive('e').length,avgP=alive('p').reduce((a,p)=>a+p.s.spd,0)/alive('p').length;
      if(Math.random()<.55+(avgP-avgE)*.03){Snd.sfx('flee');log('Got away safely!');for(const p of B.pa)await tw(p,{oy:80,alpha:0},.18);result='flee';break}log("Couldn't escape!");await wait(.6);continue}
     if(cmd.defend){u.defending=true;log(`${u.name} braces.`);await shield(u,'#7fe3f0');continue}
     if(cmd.item){await useItem(u,cmd.item,cmd.targets);continue}
     let tg=cmd.targets.filter(t=>t.alive||cmd.sk.type==='revive');if(!tg.length&&cmd.sk.target!=='ally'&&cmd.sk.type!=='revive')tg=alive('e').slice(0,1);await act(u,cmd.sk,tg)}
    else{const c2=aiChoose(u);await act(u,c2.sk,c2.targets.filter(t=>t.alive||c2.sk.type==='revive'))}
    await tick(u);log('');if(!alive('e').length){result='win';break}if(!alive('p').length){result='lose';break}}}
  for(const u of B.pa){const ch=G.chars[u.id];ch.hp=u.alive?u.hp:0;ch.mp=u.mp;ch.st={}}
  if(result==='win')await victory();else if(result==='lose'){log('');await wait(.6)}
  $('party').hidden=true;log('');B.en=[];return result}
 async function victory(){Snd.music(null);Snd.sfx('win');log('Victory!');await wait(.4);let xp=0,gold=0;const drops=[];for(const e of B.en){xp+=e.d.xp;gold+=e.d.gold;if(e.d.drop&&Math.random()<e.d.drop[1])drops.push(e.d.drop[0])}
  G.gold+=gold;for(const k of drops)G.inv[k]=(G.inv[k]||0)+1;let msg=`Victory! ${xp} XP and ${gold} pearls.`;if(drops.length)msg+=` Found ${drops.map(k=>ITEMS[k].name).join(', ')}.`;
  for(const p of B.pa)if(p.alive)p.pose='win';await say('',msg);
  for(const u of B.pa){if(!u.alive)continue;const ch=G.chars[u.id];ch.xp+=xp;while(ch.xp>=xpNext(ch.lv)&&ch.lv<40){ch.xp-=xpNext(ch.lv);const before=skillsOf(u.id);ch.lv++;const s=stats(u.id);ch.hp=Math.min(s.hp,ch.hp+Math.round(s.hp*.25));ch.mp=Math.min(s.mp,ch.mp+Math.round(s.mp*.25));Snd.sfx('level');
   const learned=skillsOf(u.id).filter(k=>!before.includes(k));await say('',`${u.name} reached level ${ch.lv}!${learned.length?' Learned '+learned.map(k=>SKILLS[k].name).join(', ')+'!':''}`)}}}
 function update(dt){B.t+=dt;for(const t of[...tweens])t.step(dt);stepFx(dt);for(const u of[...B.en,...B.pa])u.flashT=Math.max(0,u.flashT-dt);B.shake=Math.max(0,B.shake-dt*30);B.flash=Math.max(0,B.flash-dt)}
 function draw(c,t,dt){layout();const s=C();c.setTransform(DPR*s,0,0,DPR*s,0,0);c.save();if(B.shake>0)c.translate(rnd(-B.shake,B.shake)*.6,rnd(-B.shake,B.shake)*.6);
  drawBattleBG(c,B.theme,B.bw,B.bh,t);
  for(const u of B.en){if(u.alpha<=0)continue;c.save();c.globalAlpha=u.alpha;drawEnemy(c,u.art,u.hx+u.ox,u.hy+u.oy,u.scale*u.sc,t,u.col,u.flashT>0,u.boss);c.restore();
   if(u.alive&&!u.boss){const w=56,x=u.hx-w/2,y=u.hy-ENEMY_H(u)-14;c.fillStyle='rgba(0,0,0,.5)';c.fillRect(x,y,w,5);c.fillStyle=u.hp/u.s.hp<.3?'#ff6b6b':'#ff8fab';c.fillRect(x,y,w*u.hp/u.s.hp,5)}}
  for(const u of B.pa){c.save();c.globalAlpha=u.alpha;drawHero(c,u.id,u.hx+u.ox,u.hy+u.oy,1,t,u.pose,'up',u.flashT>0);c.restore();if(u.defending&&u.alive){c.strokeStyle='rgba(127,227,240,.5)';c.lineWidth=2;c.beginPath();c.arc(u.hx,u.hy-30,38,0,7);c.stroke()}}
  if(B.hi&&B.hi.alive||B.hi&&!B.hi.alive&&B.hi.side==='p'){const u=B.hi,x=cx(u),y=(u.side==='e'?u.hy-ENEMY_H(u)-24:u.hy-80)+Math.sin(t*8)*4;c.fillStyle='#ffd166';c.beginPath();c.moveTo(x-9,y-12);c.lineTo(x+9,y-12);c.lineTo(x,y);c.fill()}
  drawFx(c);c.restore();
  if(B.boss&&B.boss.alpha>0){const w=Math.min(B.bw*.8,320),x=B.bw/2-w/2,y=34;c.fillStyle='rgba(0,0,0,.55)';c.fillRect(x-2,y-2,w+4,12);c.fillStyle=B.boss.col[0];c.fillRect(x,y,w*B.boss.hp/B.boss.s.hp,8);c.font='800 13px Nunito,sans-serif';c.fillStyle='#fff';c.textAlign='center';c.fillText(B.boss.name,B.bw/2,y-6)}
  if(B.flash>0){c.globalAlpha=B.flash*1.8;c.fillStyle=B.flashCol;c.fillRect(0,0,B.bw,B.bh);c.globalAlpha=1}}
 cv.addEventListener('pointerdown',e=>{if(mode!=='battle'||!B.tapHook)return;const s=C(),x=e.clientX/s,y=e.clientY/s;let best=null,bd=1e9;for(const u of[...B.en,...B.pa]){const d=Math.hypot(x-cx(u),y-cy(u));if(d<bd&&d<70){bd=d;best=u}}if(best)B.tapHook(best)});
 return{run,update,draw,B}})();
