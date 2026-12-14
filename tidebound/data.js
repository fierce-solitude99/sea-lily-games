// Tidebound game data: music, characters, skills, items, gear, enemies, maps, story.

// ---------------- music (generated from chord progressions) ----------------
const SONGS=(()=>{const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};const MODES={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10],phr:[0,1,3,5,7,8,10],dor:[0,2,3,5,7,9,10],hm:[0,2,3,5,7,8,11]};
 function mk(o){const sc=MODES[o.mode],R=mulberry(o.seed),len=o.prog.length*16;const deg=(d,oct)=>{const i=((d%7)+7)%7,o2=Math.floor(d/7);return o.root+12*(oct+o2)+sc[i]};
  const bass=[],arp=[],lead=[];let cur=0;
  for(let b=0;b<o.prog.length;b++){const ch=o.prog[b],tones=[ch,ch+2,ch+4];
   for(let s=0;s<16;s++){const i=b*16+s;
    bass[i]=o.bassPat[s]==='x'?deg(ch,2):o.bassPat[s]==='o'?deg(ch+4,2):0;
    arp[i]=o.arp&&s%(o.arpRate||2)===0?deg(tones[(s/(o.arpRate||2))%3|0]+(s>=8&&o.arpUp?7:0),3):0;
    if(s%(o.leadRate||2)===0){const strong=s%8===0;if(!strong&&R()<(o.rest||.3)){lead[i]=0;continue}
     if(strong){const t=tones[R()*3|0];cur=t+(Math.abs(t-cur)>3?0:0)}else{cur+=[-2,-1,-1,1,1,2][R()*6|0];cur=Math.max(-1,Math.min(9,cur))}lead[i]=deg(cur,4)}else lead[i]=0}}
  for(let i=0;i<len;i++){bass[i]=bass[i]||0;arp[i]=arp[i]||0;lead[i]=lead[i]||0}
  const tracks=[{notes:bass,wave:o.bassWave||'triangle',vol:o.bassVol||.09,len:3},{notes:lead,wave:o.leadWave||'square',vol:o.leadVol||.032,len:o.leadLen||2}];if(o.arp)tracks.push({notes:arp,wave:o.arpWave||'triangle',vol:o.arpVol||.03,len:2});
  return{bpm:o.bpm,len,tracks,drums:o.drums||null}}
 const D1='k---h---s---h---',D2='k-h-s-h-k-k-s-h-',D3='k-hhs-h-kkh-s-hs',D4='k---------s-----';
 return{
  title:mk({bpm:72,root:57,mode:'min',prog:[0,5,2,4],bassPat:'x-------o-------',arp:1,arpRate:2,arpUp:1,leadRate:4,rest:.35,seed:11,leadWave:'triangle',leadVol:.05,leadLen:4}),
  town:mk({bpm:104,root:60,mode:'maj',prog:[0,3,4,0,5,3,1,4],bassPat:'x---o---x---o---',arp:1,arpRate:2,seed:4,leadWave:'square',drums:D1.split('')}),
  field:mk({bpm:96,root:55,mode:'dor',prog:[0,3,0,6],bassPat:'x--x--o-x--x--o-',arp:1,arpRate:2,seed:21,leadWave:'triangle',leadVol:.045,drums:D1.split('')}),
  wreck:mk({bpm:84,root:53,mode:'min',prog:[0,5,3,4],bassPat:'x-----x-o-----o-',arp:1,arpRate:4,seed:33,leadWave:'sawtooth',leadVol:.022,rest:.45,drums:D4.split('')}),
  glimmer:mk({bpm:88,root:62,mode:'maj',prog:[0,4,5,3],bassPat:'x-------o-------',arp:1,arpRate:2,arpUp:1,seed:8,leadWave:'sine',leadVol:.06,leadRate:4,leadLen:3}),
  deep:mk({bpm:66,root:50,mode:'phr',prog:[0,1,0,6],bassPat:'x---------------',arp:1,arpRate:4,seed:51,leadWave:'sine',leadVol:.05,leadRate:4,rest:.55,leadLen:4}),
  vents:mk({bpm:112,root:52,mode:'hm',prog:[0,5,3,4],bassPat:'x-x-o-x-x-x-o-x-',arp:0,seed:61,leadWave:'sawtooth',leadVol:.025,drums:D2.split('')}),
  limbo:mk({bpm:70,root:56,mode:'min',prog:[0,5,0,4],bassPat:'x-------x-------',arp:1,arpRate:4,seed:71,leadWave:'triangle',leadVol:.05,leadRate:4,rest:.4,leadLen:4}),
  hell:mk({bpm:120,root:52,mode:'phr',prog:[0,1,0,6,0,1,5,6],bassPat:'x-xx-xx-x-xx-x-o',arp:0,seed:81,leadWave:'sawtooth',leadVol:.024,drums:D3.split('')}),
  throne:mk({bpm:76,root:49,mode:'hm',prog:[0,5,1,4],bassPat:'x-------o-------',arp:1,arpRate:2,seed:91,leadWave:'square',leadVol:.025,leadRate:4,rest:.4,drums:D4.split('')}),
  battle:mk({bpm:152,root:57,mode:'min',prog:[0,5,3,4],bassPat:'x-x-x-x-o-o-o-o-',arp:1,arpRate:2,seed:101,leadWave:'square',leadVol:.03,drums:D2.split('')}),
  battle2:mk({bpm:160,root:52,mode:'phr',prog:[0,1,5,6],bassPat:'xxx-xxx-oo-oxx-o',arp:1,arpRate:2,seed:111,leadWave:'sawtooth',leadVol:.024,drums:D3.split('')}),
  boss:mk({bpm:164,root:55,mode:'hm',prog:[0,5,3,4,0,5,1,4],bassPat:'x-xxx-xxo-oox-xo',arp:1,arpRate:1,seed:121,leadWave:'square',leadVol:.03,drums:D3.split('')}),
  final:mk({bpm:150,root:50,mode:'hm',prog:[0,5,1,4,0,3,5,4],bassPat:'x-xxx-x-o-oox-x-',arp:1,arpRate:1,arpUp:1,seed:131,leadWave:'sawtooth',leadVol:.026,drums:D3.split('')}),
  ending:mk({bpm:80,root:60,mode:'maj',prog:[0,5,3,4,0,5,3,4],bassPat:'x-------o-------',arp:1,arpRate:2,arpUp:1,seed:141,leadWave:'triangle',leadVol:.055,leadRate:4,leadLen:4,rest:.2})}})();

// ---------------- party ----------------
const CHARS={
 sera:{name:'Sera',hp:50,mp:18,atk:10,def:6,mag:8,spd:9,grow:{hp:9.5,mp:2.6,atk:2.3,def:1.6,mag:2.0,spd:.9},
  skills:[[1,'tide_slash'],[3,'lumen_heal'],[6,'coral_lance'],[9,'bloom_burst'],[12,'renewal'],[15,'radiant_tide'],[19,'lilys_grace'],[23,'tidebound']]},
 pip:{name:'Pip',hp:72,mp:10,atk:11,def:10,mag:4,spd:5,grow:{hp:13,mp:1.4,atk:2.5,def:2.3,mag:.8,spd:.6},
  skills:[[1,'shell_bash'],[1,'guard'],[7,'crab_crush'],[10,'iron_shell'],[14,'rampage'],[18,'tidal_hammer']]},
 nyx:{name:'Nyx',hp:42,mp:30,atk:5,def:5,mag:13,spd:8,grow:{hp:7.5,mp:4,atk:1,def:1.3,mag:2.8,spd:1},
  skills:[[1,'frost_glint'],[1,'ink_cloud'],[11,'leech_light'],[12,'glow_nova'],[13,'mend'],[16,'cold_star'],[20,'starlight_rain']]}};

const SKILLS={
 attack:{name:'Attack',mp:0,power:1,kind:'phys',target:'one'},
 // Sera
 tide_slash:{name:'Tide Slash',mp:3,power:1.55,kind:'phys',el:'water',target:'one',col:'#7fe3f0',desc:'A sweeping water-edged cut.'},
 lumen_heal:{name:'Lumen Heal',mp:4,power:1.6,type:'heal',target:'ally',field:true,desc:'Restore HP to one ally.'},
 coral_lance:{name:'Coral Lance',mp:6,power:1.05,hits:2,kind:'phys',target:'one',col:'#ff6f61',desc:'Two fast coral thrusts.'},
 bloom_burst:{name:'Bloom Burst',mp:9,power:1.15,kind:'mag',el:'light',target:'all',desc:'Petals of light hit all enemies.'},
 renewal:{name:'Renewal',mp:14,type:'revive',revive:.5,target:'ally',field:true,desc:'Revive a fallen ally with half HP.'},
 radiant_tide:{name:'Radiant Tide',mp:12,power:2.6,kind:'mag',el:'light',target:'one',desc:'A crushing wave of pure light.'},
 lilys_grace:{name:"Lily's Grace",mp:18,power:1.3,type:'heal',target:'allies',field:true,cure:true,desc:'Heal and cure the whole party.'},
 tidebound:{name:'Tidebound',mp:24,power:2.2,kind:'mag',el:'light',target:'all',desc:'The light of the Great Lily, all at once.'},
 // Pip
 shell_bash:{name:'Shell Bash',mp:3,power:1.35,kind:'phys',target:'one',st:{stun:1},chance:.3,col:'#e8d6a6',desc:'Slam with the shell. May stun.'},
 guard:{name:'Taunt Guard',mp:2,type:'buff',target:'self',st:{taunt:3,shield:3},label:'Guarding!',col:'#7fe3f0',desc:'Draw enemy attacks and harden up.'},
 crab_crush:{name:'Crab Crush',mp:6,power:2.0,kind:'phys',target:'one',st:{defDown:3},chance:.6,col:'#ff6b4a',desc:'Huge pinch. May lower defense.'},
 iron_shell:{name:'Iron Shell',mp:10,type:'buff',target:'allies',st:{shield:3},label:'Shielded',col:'#ffd166',desc:'Raise the whole party\'s defense.'},
 rampage:{name:'Rampage',mp:12,power:1.35,kind:'phys',target:'all',col:'#ff6b4a',desc:'Scuttle through every enemy.'},
 tidal_hammer:{name:'Tidal Hammer',mp:14,power:3.3,kind:'phys',el:'water',target:'one',st:{stun:1},chance:.4,col:'#7fe3f0',desc:'A shell-crushing overhead blow.'},
 // Nyx
 frost_glint:{name:'Frost Glint',mp:3,power:1.45,kind:'mag',el:'ice',target:'one',desc:'A shard of deep-sea cold.'},
 ink_cloud:{name:'Ink Cloud',mp:5,power:.55,kind:'mag',el:'dark',target:'all',st:{blind:3},chance:.6,desc:'Damage and blind all enemies.'},
 leech_light:{name:'Leech Light',mp:7,power:1.7,kind:'mag',el:'dark',target:'one',drain:.5,desc:'Steal life from a foe.'},
 glow_nova:{name:'Glow Nova',mp:10,power:1.35,kind:'mag',el:'light',target:'all',desc:'Lantern light bursts outward.'},
 mend:{name:'Mend',mp:11,power:1.05,type:'heal',target:'allies',field:true,desc:'Heal the whole party.'},
 cold_star:{name:'Cold Star',mp:14,power:1.75,kind:'mag',el:'ice',target:'all',desc:'Freezing starlight on all enemies.'},
 starlight_rain:{name:'Starlight Rain',mp:20,power:2.25,kind:'mag',el:'light',target:'all',desc:'Nyx\'s ultimate lantern spell.'},
 // enemies
 bite:{name:'Bite',power:1.2,kind:'phys',target:'one'},
 pinch:{name:'Pinch',power:1.3,kind:'phys',target:'one',col:'#ff6b4a'},
 sting:{name:'Sting',power:.8,kind:'phys',target:'one',st:{poison:3},chance:.6,col:'#c77dff'},
 shock:{name:'Shock',power:1.1,kind:'mag',el:'light',target:'one',st:{stun:1},chance:.2},
 ink:{name:'Ink Spray',power:.6,kind:'mag',el:'dark',target:'all',st:{blind:2},chance:.4},
 spines:{name:'Spine Volley',power:.8,kind:'phys',target:'all',col:'#b388ff'},
 lash:{name:'Thorn Lash',power:1.1,kind:'phys',target:'all',col:'#a8e05f'},
 constrict:{name:'Constrict',power:1.6,kind:'phys',target:'one',st:{stun:1},chance:.25,col:'#a8e05f'},
 cutlass:{name:'Ghost Cutlass',power:1.5,kind:'phys',target:'one',col:'#bfe6ff'},
 broadside:{name:'Broadside',power:1.0,kind:'mag',el:'dark',target:'all'},
 wail:{name:'Wail',power:.9,kind:'mag',el:'dark',target:'all'},
 drain:{name:'Soul Drain',power:1.2,kind:'mag',el:'dark',target:'one',drain:.6},
 eyebeam:{name:'Eye Beam',power:1.4,kind:'mag',el:'dark',target:'one',st:{stun:1},chance:.2},
 lure:{name:'Hypno Lure',power:.9,kind:'mag',el:'light',target:'all',st:{blind:2},chance:.35},
 gulp:{name:'Gulp',power:1.9,kind:'phys',target:'one',col:'#ffd166'},
 fireball:{name:'Fireball',power:1.3,kind:'mag',el:'fire',target:'one',st:{burn:3},chance:.3},
 firebreath:{name:'Fire Breath',power:1.05,kind:'mag',el:'fire',target:'all',st:{burn:2},chance:.25},
 magma:{name:'Magma Wave',power:1.3,kind:'mag',el:'fire',target:'all'},
 slam:{name:'Slam',power:1.6,kind:'phys',target:'one'},
 slime:{name:'Acid Slime',power:1.0,kind:'mag',el:'poison',target:'one',st:{poison:3,defDown:2},chance:.5},
 cleave:{name:'Cleave',power:1.25,kind:'phys',target:'all',col:'#ff3d2e'},
 curse:{name:'Curse',power:1.2,kind:'mag',el:'dark',target:'one',st:{defDown:3},chance:.6},
 hellfire:{name:'Hellfire',power:1.45,kind:'mag',el:'fire',target:'all',st:{burn:2},chance:.35},
 bargain:{name:"Devil's Due",power:2.2,kind:'mag',el:'dark',target:'one'},
 regen:{name:'Mend Flesh',type:'buff',target:'self',st:{regen:3},label:'Regen'},
 hollow:{name:'Hollow Grasp',power:1.6,kind:'mag',el:'dark',target:'one',drain:.5},
 void_storm:{name:'Void Storm',power:1.4,kind:'mag',el:'dark',target:'all',st:{blind:2},chance:.3},
 crown:{name:'Crown of Night',power:1.15,kind:'mag',el:'dark',target:'all',st:{defDown:2},chance:.5},
 heartbeat:{name:'Hollow Heartbeat',power:1.7,kind:'mag',el:'dark',target:'all'},
 swallow:{name:'Swallow Light',power:2.4,kind:'mag',el:'dark',target:'one',drain:.4}};
for(const k in SKILLS)SKILLS[k].id=k;

const ITEMS={
 kelp:{name:'Kelp Wrap',desc:'Restores 45 HP.',price:12,hp:45,field:1,battle:1},
 sand_dollar:{name:'Sand Dollar',desc:'Cures poison, burn, blind and stun.',price:10,cure:1,field:1,battle:1},
 sea_grape:{name:'Sea Grape',desc:'Restores 20 MP.',price:35,mp:20,field:1,battle:1},
 pearl_tonic:{name:'Pearl Tonic',desc:'Restores half of max HP.',price:55,hpPct:.5,field:1,battle:1},
 phoenix:{name:'Phoenix Coral',desc:'Revives a fallen ally with half HP.',price:140,revive:.5,field:1,battle:1},
 ink_bomb:{name:'Ink Bomb',desc:'Deals 60 damage to all enemies.',price:45,dmg:60,all:1,battle:1,col:'#b388ff'},
 deep_kelp:{name:'Deep Kelp',desc:'Restores 160 HP.',price:60,hp:160,field:1,battle:1},
 star_grape:{name:'Star Grape',desc:'Restores 60 MP.',price:110,mp:60,field:1,battle:1},
 ember_salt:{name:'Ember Salt',desc:'Deals 160 damage to all enemies.',price:120,dmg:160,all:1,battle:1,col:'#ff7a1a'},
 tide_feast:{name:'Tide Feast',desc:'Restores 120 HP to the whole party.',price:150,hp:120,all:1,field:1,battle:1},
 lily_tear:{name:'Lily Tear',desc:'Fully restores HP and MP of the whole party.',price:0,hpPct:1,mp:999,all:1,field:1,battle:1}};

const GEAR={weapon:{
  sera:[{name:'Driftwood Blade',atk:0,price:0},{name:'Coral Blade',atk:6,price:80},{name:'Pearl Saber',atk:13,mag:3,price:240},{name:'Moonshell Edge',atk:21,mag:6,price:560},{name:'Vent-Forged Blade',atk:30,mag:9,price:1100},{name:'Soulsteel Saber',atk:40,mag:13,price:1900},{name:'Lilyheart',atk:52,mag:18,price:3200}],
  pip:[{name:'Bare Claws',atk:0,price:0},{name:'Barnacle Knuckles',atk:6,price:80},{name:'Iron Pincers',atk:13,price:240},{name:'Anchor Fists',atk:21,price:560},{name:'Obsidian Claws',atk:30,price:1100},{name:'Brimstone Pincers',atk:40,price:1900},{name:'Leviathan Claws',atk:52,price:3200}],
  nyx:[{name:'Glow Wand',atk:0,mag:0,price:0},{name:'Coral Wand',atk:2,mag:6,mp:4,price:80},{name:'Lantern Rod',atk:4,mag:13,mp:8,price:240},{name:'Abyss Staff',atk:6,mag:21,mp:12,price:560},{name:'Cinder Rod',atk:8,mag:30,mp:18,price:1100},{name:'Styx Scepter',atk:10,mag:40,mp:24,price:1900},{name:'Starfall Staff',atk:12,mag:52,mp:32,price:3200}]},
 armor:[{name:'Kelp Tunic',def:0,hp:0,price:0},{name:'Scale Vest',def:4,hp:10,price:90},{name:'Nacre Mail',def:9,hp:24,price:260},{name:'Abyssal Plate',def:15,hp:45,price:600},{name:'Ember Scale',def:22,hp:70,price:1150},{name:'Ashen Aegis',def:30,hp:100,price:2000},{name:'Tidebound Mantle',def:40,hp:140,price:3300}]};

const SHOPS={lumen:{name:"Murex's Shell Shop",keeper:'Murex',tier:2,items:['kelp','sand_dollar','sea_grape','pearl_tonic','phoenix','ink_bomb']},
 glimmer:{name:'Lanternmonger',keeper:'Halo',tier:4,items:['kelp','sand_dollar','sea_grape','pearl_tonic','deep_kelp','phoenix','ink_bomb','star_grape']},
 wharf:{name:'Obol Exchange',keeper:'Tally',tier:6,items:['deep_kelp','sand_dollar','pearl_tonic','star_grape','phoenix','ember_salt','tide_feast']}};

// ---------------- enemies ----------------
const ENEMIES={};const TUNE=(typeof TUNE_OVERRIDE!=='undefined'&&TUNE_OVERRIDE)||{hp:30,hpG:1.38,atk:5.4,def:2.8,mag:5.2,k:1.12};
function foe(id,name,art,col,t,o={}){t=t<2?t:2+(t-2)*TUNE.k;ENEMIES[id]={name,art,col,hp:Math.round(TUNE.hp*Math.pow(TUNE.hpG,t)*(o.hpM||1)),atk:Math.round((8+TUNE.atk*t)*(o.atkM||1)),def:Math.round((3+TUNE.def*t)*(o.defM||1)),mag:Math.round((6+TUNE.mag*t)*(o.magM||1)),spd:Math.round((5+1.15*t)*(o.spdM||1)),
 xp:Math.round(6*Math.pow(1.42,t)*(o.xpM||1)),gold:Math.round(6*Math.pow(1.27,t)*(o.goldM||1)),skills:o.skills||['attack'],weak:o.weak||[],resist:o.resist||[],drop:o.drop,boss:!!o.boss,scale:o.scale||1,music:o.music,phase2:o.phase2,ai:o.ai}}
const BOSS={hpM:5.5,atkM:1,magM:1,defM:1.1,xpM:7,goldM:10,boss:1};
// Kelp Shallows (tier 0-1.2)
foe('snapclaw','Snapclaw','crab',['#ff6b4a','#c2452d'],0,{hpM:.85,atkM:.9,skills:['attack','pinch'],drop:['kelp',.2]});
foe('drift_jelly','Drift Jelly','jelly',['#ff9ad5','#ffd6e3'],.4,{skills:['attack','sting'],hpM:.85,drop:['sand_dollar',.15]});
foe('kelp_eel','Kelp Eel','eel',['#6fbf73','#2f6a3a'],.8,{skills:['attack','bite'],spdM:1.3});
foe('spine_urchin','Spine Urchin','urchin',['#7b5cff','#c9b8ff'],1.1,{skills:['attack','spines'],defM:1.5,hpM:.9,weak:['ice']});
foe('bramble','Bramble Eel','thorneel',['#3f7a3a','#a8e05f'],1.3,{...BOSS,hpM:4.2,skills:['attack','lash','constrict','bite'],weak:['ice'],music:'boss'});
// Merrow's Grave (tier 1.8-3)
foe('sailor','Drowned Sailor','ghost',['#bfe6ff','#7fe3f0'],1.5,{skills:['attack','wail'],weak:['light'],drop:['sea_grape',.15]});
foe('barnacle','Barnacle Crab','crab',['#a08a70','#5a4a3a'],1.8,{skills:['attack','pinch'],defM:1.4,drop:['kelp',.25]});
foe('bilge_eel','Bilge Eel','eel',['#556b7a','#2a3a46'],2.1,{skills:['bite','attack'],spdM:1.3});
foe('rust_urchin','Rust Urchin','urchin',['#b5651d','#ffcf8a'],2.3,{skills:['spines','attack'],defM:1.5,weak:['ice']});
foe('cutthroat','Cutthroat Fish','fish',['#8fa3b5','#d0dbe5'],2.6,{skills:['bite','attack'],spdM:1.25,drop:['pearl_tonic',.1]});
foe('captain','Captain Drowned','captain',['#a9c8d8','#7fe3f0'],3.1,{...BOSS,hpM:4.2,skills:['cutlass','broadside','attack','drain'],weak:['light']});
// Midnight Trench (tier 3.6-5)
foe('gulper','Gulper','angler',['#2b2f4a','#8cf0ff'],3.5,{skills:['gulp','attack','lure'],scale:.75});
foe('watcher','Watcher','eye',['#5a2a6a','#ff3d6e'],3.8,{skills:['eyebeam','attack'],weak:['light'],drop:['sea_grape',.2]});
foe('shade','Lantern Shade','ghost',['#6a7fd0','#8cf0ff'],4.1,{skills:['drain','wail'],weak:['light'],resist:['dark']});
foe('abyss_slug','Abyss Slug','slug',['#3a4a7a','#8cf0ff'],4.4,{skills:['slime','attack'],hpM:1.3,weak:['fire']});
foe('trench_knight','Trench Knight','knight',['#3b4f6b','#8cf0ff'],4.8,{skills:['attack','slam'],defM:1.4,drop:['pearl_tonic',.15]});
foe('warden','Lantern Warden','angler',['#1d2238','#ffd166'],5.5,{...BOSS,scale:1.5,skills:['gulp','lure','swallow','attack'],weak:['ice']});
// Ember Vents (tier 5.5-6.8)
foe('cinder_crab','Cinder Crab','crab',['#d94a2a','#ffb347'],5.3,{skills:['pinch','fireball'],resist:['fire'],weak:['water','ice']});
foe('magma_slug','Magma Slug','slug',['#b03a1a','#ffcf4a'],5.6,{skills:['slime','fireball'],hpM:1.3,resist:['fire'],weak:['water','ice']});
foe('vent_golem','Vent Golem','golem',['#4a3a36','#ff7a1a'],6.0,{skills:['slam','attack'],defM:1.6,hpM:1.2,weak:['water','ice'],drop:['deep_kelp',.2]});
foe('scald_eel','Scald Eel','eel',['#ff7a1a','#ffd166'],6.2,{skills:['bite','firebreath'],spdM:1.3,weak:['ice']});
foe('ember_jelly','Ember Jelly','jelly',['#ff7a3a','#ffd166'],6.5,{skills:['sting','fireball'],weak:['water','ice'],drop:['star_grape',.08]});
foe('leviathan','Magma Leviathan','serpent',['#8a1a0a','#ffb347'],7.0,{...BOSS,hpM:4.8,skills:['firebreath','magma','bite','fireball'],resist:['fire'],weak:['water','ice']});
// River of Ash (tier 7.3-8.4)
foe('lost_soul','Lost Soul','ghost',['#d0c0c0','#ff6b6b'],7.6,{skills:['wail','drain'],weak:['light'],drop:['sea_grape',.2]});
foe('ash_imp','Ash Imp','imp',['#8a2a2a','#ffd166'],7.9,{skills:['fireball','attack'],spdM:1.3,weak:['light','water']});
foe('ferry_wraith','Ferry Wraith','ghost',['#6a6a8a','#c9c0ff'],8.2,{skills:['drain','curse'],weak:['light']});
foe('bone_knight','Bone Knight','knight',['#a89a8a','#ff3d2e'],8.5,{skills:['slam','cleave'],defM:1.4,weak:['light'],drop:['deep_kelp',.2]});
foe('regret','Eye of Regret','eye',['#3a1a1a','#ffd166'],8.7,{skills:['eyebeam','curse'],weak:['light']});
foe('moray','Three-Headed Moray','thorneel',['#5a1a1a','#ff7a1a'],8.9,{...BOSS,hpM:4.8,skills:['cleave','firebreath','constrict','bite'],weak:['ice','light']});
// Gate of Nine Tides (tier 8.7-9.8)
foe('imp_lord','Imp Lord','imp',['#b02a4a','#ffd166'],8.4,{skills:['hellfire','fireball','attack'],spdM:1.25,weak:['light','water']});
foe('brim_golem','Brimstone Golem','golem',['#3a1a2a','#ff3d6e'],8.7,{skills:['slam','cleave'],defM:1.5,hpM:1.2,weak:['water','ice']});
foe('gate_warden','Gate Warden','knight',['#4a1a3a','#ff3d6e'],9.0,{skills:['cleave','curse','slam'],defM:1.3,weak:['light'],drop:['star_grape',.15]});
foe('wail_jelly','Wailing Jelly','jelly',['#9a2a5a','#ff8fab'],9.3,{skills:['wail','sting'],weak:['ice'],drop:['phoenix',.08]});
foe('duke','Abyss Duke','duke',['#4a0d18','#ffd166'],9.1,{...BOSS,skills:['hellfire','bargain','cleave','curse'],weak:['light','water'],
 phase2:{text:'The Abyss Duke laughs and his wounds knit shut with fire!',skills:['hellfire','bargain','regen','cleave']}});
// Hollow Throne (tier 10-11)
foe('hollow_knight','Hollow Knight','knight',['#2a1a3a','#b388ff'],9.05,{skills:['slam','cleave','curse'],defM:1.35,weak:['light']});
foe('void_eye','Void Eye','eye',['#1a0a2a','#b388ff'],9.35,{skills:['eyebeam','void_storm'],weak:['light'],drop:['star_grape',.2]});
foe('hollow_shade','Hollow Shade','ghost',['#3a2a5a','#b388ff'],9.65,{skills:['drain','wail','hollow'],weak:['light'],resist:['dark']});
foe('null_slug','Null Slug','slug',['#2a1a3a','#b388ff'],9.95,{skills:['slime','hollow'],hpM:1.35,weak:['fire','light'],drop:['deep_kelp',.25]});
foe('hollow_king','The Hollow King','king',['#2a1438','#b388ff'],10.7,{...BOSS,hpM:4.6,music:'final',skills:['crown','hollow','void_storm','attack'],weak:['light'],resist:['dark'],
 phase2:{text:'The crown shatters. A hollow heart opens in the King\'s chest, starving and enormous.',stats:{atk:0},skills:['heartbeat','swallow','void_storm','crown']}});
(()=>{const k=ENEMIES.hollow_king;k.phase2.stats={atk:Math.round(k.atk*1.08),mag:Math.round(k.mag*1.1),spd:k.spd+3}})();

// ---------------- maps ----------------
const E=(x,y,kind,o={})=>({x,y,kind,...o});
const W2=(x,y,to,tx,ty,o={})=>({x,y,kind:'warp',to,tx,ty,sprite:'edge',...o});
const N=(x,y,name,look,script,o={})=>({x,y,kind:'npc',name,look,script,solid:true,...o});
const S1=(name,line)=>async A=>A.say(name,line);
const lines=(name,arr)=>async A=>{for(const l of arr)await A.say(name,l)};
const MAPS={
 lumen:{name:'Lumen Reef',sub:'Home, beneath the Great Lily',theme:'reef',music:'town',ascii:`
##########,,,,############
##########,,,,############
#~~~~~~##..,,..##^^^^^^###
#~~~~~~#*..,,..*#HHHHHH###
#~~~~~~...,,,,...HHHHHH..#
#~~~~~*...,,,,......,....#
#*.......,,..,,,,,,,,,,..#
#^^^^^..,,......*........#
#HHHHH..,...o....o.......,
#HHHHH..,................,
#......*,,,,,,,,,,,,,,,,,,
#.......,................,
#..*....,...o....o.......#
#~~~....,...........*.^^^#
#~~~~...,,,,,,,,,,,,..HHH#
#~~~~~..*...........*.HHH#
##########################`,
  ents:[...[10,11,12,13].map(x=>W2(x,0,'shallows',null,null)),...[8,9,10,11].map(y=>W2(25,y,'wreck',null,null,{showIf:'b1',sprite:'portal'})),
   N(14,9,'The Great Lily',null,'greatLily',{sprite:'greatlily',still:true}),
   N(6,11,'Nana Wren',{type:'merfolk',col:'#7a6fd0',skin:'#e8b896',elder:1},'nana'),
   N(18,5,'Murex',{type:'crab',col:'#ff8a5b'},async A=>{await A.say('Murex','Shells, snacks and sharp things! Let\'s trade.');await A.shop('lumen')}),
   N(14,3,'Captain Sol',{type:'merfolk',col:'#2e6fbf',hair:'#d9a441',hat:'#1d3557',tail:'#2ec4b6'},'sol'),
   N(4,11,'Tad',{type:'fish',col:'#ffd166'},'tad'),
   N(20,13,'Old Barnaby',{type:'merfolk',col:'#8a6f5a',elder:1,tail:'#5a8a7a'},'barnaby'),
   N(24,10,'Current Keeper',{type:'fish',col:'#7fb8ff'},S1('Current Keeper','The eastern current runs out to the old wreck. It\'s far too wild to ride right now. Something is stirring it up from the shallows.'),{hideIf:'b1'}),
   E(21,11,'shrine',{solid:true,sprite:'shrine'}),
   E(9,3,'sign',{solid:true,script:S1('','North: Kelp Shallows. East: Merrow Current (closed).')})]},
 shallows:{name:'Kelp Shallows',sub:'Chapter 1',theme:'kelp',music:'field',seed:1201,w:52,h:40,rooms:13,deco:.07,
  enc:{min:11,max:18,groups:[['snapclaw'],['snapclaw'],['snapclaw','snapclaw'],['drift_jelly'],['drift_jelly','snapclaw'],['kelp_eel'],['kelp_eel'],['spine_urchin'],['kelp_eel','drift_jelly']]},
  back:['lumen',12,1],next:['wreck',null,null],boss:{sprite:'thorneel',script:'bossBramble',flag:'b1'},
  chests:['kelp','sand_dollar',30,'gear:sera:w','pearl_tonic','kelp'],
  npcs:[{name:'Lost Diver',look:{type:'merfolk',col:'#c97b5a',tail:'#5aa0c9'},script:'shallowsDiver'},{name:'Sea Slug Pilgrim',look:{type:'fish',col:'#c77dff'},script:'pilgrim'}]},
 wreck:{name:"Merrow's Grave",sub:'Chapter 2',theme:'wreck',music:'wreck',seed:2207,w:56,h:44,rooms:15,deco:.08,
  enc:{min:11,max:18,groups:[['sailor'],['sailor','barnacle'],['barnacle','barnacle'],['bilge_eel'],['bilge_eel','sailor'],['rust_urchin','barnacle'],['cutthroat'],['cutthroat','bilge_eel'],['sailor','rust_urchin']]},
  back:['lumen',24,10],next:['glimmer',11,2],boss:{sprite:'captain',script:'bossCaptain',flag:'b2'},
  chests:['gear:pip:w',60,'pearl_tonic','gear:sera:a','sea_grape','phoenix',80,'kelp'],
  npcs:[{name:'Pip',look:{type:'crab',col:'#e2553a'},script:'pipJoin',hideIf:'pip',near:1},{name:'Bones',look:{type:'ghost'},script:'wreckGhost'},{name:'Shipwright Ghost',look:{type:'ghost'},script:'wreckGhost2'}]},
 glimmer:{name:'Glimmerhold',sub:'City of lanterns in the midnight zone',theme:'glimmer',music:'glimmer',ascii:`
###########,,###########
#^^^^^###..,,..###^^^^^#
#HHHHH#*...,,...*#HHHHH#
#HHHHH....,,,,....HHHHH#
#.........,,,,.........#
#..o....,,..,,....o....#
#,,,,,,,,,......,,,,,,,#
#.*......~~~~~~......*.#
#........~~~~~~........#
#^^^^...,~~~~~~,...^^^^#
#HHHH...,,,,,,,,...HHHH#
#HHHH*..,......,..*HHHH#
#.......,......,.......#
#.........,,,,.........#
##########,,,,##########`,
  ents:[...[11,12].map(x=>W2(x,0,'wreck',null,null)),...[10,11,12,13].map(x=>W2(x,14,'trench',null,null,{showIf:'nyx'})),
   W2(12,12,'vents',null,null,{showIf:'b3',sprite:'portal'}),
   N(11,13,'Gate Guard',{type:'lantern',col:'#3a5a9a'},S1('Gate Guard','Nobody goes down into the Trench. Not without a lantern-witch to light the way. Not since the Warden started eating our lights.'),{hideIf:'nyx'}),
   N(19,12,'Nyx',{type:'lantern',col:'#3a2560'},'nyxJoin',{hideIf:'nyx'}),
   N(6,4,'Halo',{type:'lantern',col:'#4a6fd0'},async A=>{await A.say('Halo','Lanterns, tonics, things that glow. Light is scarce, but I\'ll sell what I have.');await A.shop('glimmer')}),
   N(4,12,'Mayor Wick',{type:'lantern',col:'#7a5ab0'},'mayor'),
   N(20,8,'Glimmer Child',{type:'lantern',col:'#5ab0d0'},'gchild'),
   N(5,5,'Old Lamplighter',{type:'lantern',col:'#8a8aa0'},'lamplighter'),
   E(17,4,'shrine',{solid:true,sprite:'shrine'})],onEnter:'glimmerArrive'},
 trench:{name:'Midnight Trench',sub:'Chapter 3',theme:'trench',music:'deep',seed:3301,w:60,h:46,rooms:16,deco:.06,dark:'rgba(2,4,12,.93)',
  enc:{min:12,max:18,groups:[['gulper'],['gulper','watcher'],['watcher','watcher'],['shade'],['shade','gulper'],['abyss_slug'],['abyss_slug','watcher'],['trench_knight'],['trench_knight','shade']]},
  back:['glimmer',12,13],next:['glimmer',12,11],boss:{sprite:'angler',script:'bossWarden',flag:'b3'},
  chests:['gear:nyx:w',150,'star_grape','gear:sera:w','pearl_tonic','phoenix','gear:pip:w',120,'deep_kelp'],
  npcs:[{name:'Dim Lantern',look:{type:'lantern',col:'#2a3a6a'},script:'trenchLantern'},{name:'Blind Fish',look:{type:'fish',col:'#8a8aa0'},script:'blindFish'}]},
 vents:{name:'Ember Vents',sub:'Chapter 4',theme:'vents',music:'vents',seed:4409,w:60,h:46,rooms:16,deco:.07,tint:'rgba(255,80,20,.05)',
  enc:{min:12,max:18,groups:[['cinder_crab'],['cinder_crab','cinder_crab'],['magma_slug'],['magma_slug','cinder_crab'],['vent_golem'],['scald_eel'],['scald_eel','ember_jelly'],['ember_jelly','ember_jelly'],['vent_golem','ember_jelly']]},
  back:['glimmer',12,11],boss:{sprite:'serpent',script:'bossLeviathan',flag:'b4'},
  chests:['gear:sera:a','gear:nyx:w',200,'deep_kelp','ember_salt','gear:pip:w','star_grape','phoenix',250],
  npcs:[{name:'Vent Hermit',look:{type:'crab',col:'#8a4a3a'},script:'ventHermit'},{name:'Scorched Diver',look:{type:'merfolk',col:'#6a3a2a',tail:'#a05030'},script:'scorched'}]},
 wharf:{name:'Limbo Wharf',sub:'Chapter 5 · The Drowned Inferno',theme:'ash',music:'limbo',tint:'rgba(255,40,20,.05)',battleBg:'ash',ascii:`
########################
#^^^^^##...*....##^^^^^#
#HHHHH#.........*#HHHHH#
#HHHHH............HHHHH#
#......,,,,,,,,,,......#
#..o...,..........o....#
#.*....,...............#
#......,,,,,,,,,,,.....#
#~~~~~~~~~~~=~~~~~~~~~~#
#~~~~~~~~~~~=~~~~~~~~~~#
#~~~~~~~~~~~~~~~~~~~~~~#
########################`,
  ents:[N(12,9,'Old Obol',{type:'ferryman'},'ferryman',{still:true}),
   W2(20,6,'gate',null,null,{showIf:'b5a',sprite:'portal'}),W2(21,5,'throne',null,null,{showIf:'b5',sprite:'portal'}),
   N(8,2,'Tally',{type:'imp',col:'#a03a3a'},async A=>{await A.say('Tally','Pearls, obols, teeth, regrets. All currency spends down here, sweetie.');await A.shop('wharf')}),
   N(4,6,'Weeping Soul',{type:'ghost'},'soul1'),N(19,7,'Drowned Fisherman',{type:'ghost'},'soul2'),N(15,1,'Ash Imp',{type:'imp',col:'#7a3030'},'wharfImp'),
   E(14,2,'shrine',{solid:true,sprite:'shrine'})],onEnter:'wharfArrive'},
 ashriver:{name:'River of Ash',sub:'Where drowned memories burn',theme:'ash',music:'hell',battleMusic:'battle2',seed:5503,w:62,h:48,rooms:17,deco:.08,tint:'rgba(255,40,20,.06)',
  enc:{min:12,max:18,groups:[['lost_soul'],['lost_soul','lost_soul'],['ash_imp'],['ash_imp','lost_soul'],['ferry_wraith'],['ferry_wraith','ash_imp'],['bone_knight'],['bone_knight','lost_soul'],['regret'],['regret','ash_imp']]},
  back:['wharf',12,7],next:['gate',null,null],boss:{sprite:'thorneel',script:'bossMoray',flag:'b5a'},
  chests:['gear:sera:w','gear:sera:a',300,'deep_kelp','tide_feast','gear:nyx:w','star_grape','phoenix','ember_salt'],
  npcs:[{name:'Memory of a Sailor',look:{type:'ghost'},script:'ashMemory'},{name:'Ash Imp',look:{type:'imp',col:'#7a3030'},script:'ashImp'}]},
 gate:{name:'Gate of Nine Tides',sub:'Chapter 5 · The Duke\'s domain',theme:'gate',music:'hell',battleMusic:'battle2',seed:6607,w:62,h:48,rooms:17,deco:.07,tint:'rgba(255,30,60,.05)',
  enc:{min:12,max:18,groups:[['imp_lord'],['imp_lord','ash_imp'],['brim_golem'],['brim_golem','imp_lord'],['gate_warden'],['gate_warden','lost_soul'],['wail_jelly'],['wail_jelly','wail_jelly'],['bone_knight','imp_lord']]},
  back:['wharf',20,7],next:['throne',null,null],boss:{sprite:'duke',script:'bossDuke',flag:'b5'},
  chests:['gear:pip:w',400,'tide_feast','gear:sera:w','star_grape','phoenix','gear:nyx:w','lily_tear','deep_kelp'],
  npcs:[{name:'Tally',look:{type:'imp',col:'#a03a3a'},near:1,script:async A=>{await A.say('Tally','Psst! Followed you down. Can\'t let my best customers run out of supplies, can I?');await A.shop('wharf')}},{name:'Chained Merrow',look:{type:'merfolk',col:'#5a4a6a',tail:'#4a6a7a'},script:'chained'},{name:'Gate Imp',look:{type:'imp',col:'#a02a4a'},script:'gateImp'}]},
 throne:{name:'The Hollow Throne',sub:'Chapter 6',theme:'throne',music:'throne',battleMusic:'battle2',seed:7717,w:64,h:50,rooms:18,deco:.06,dark:'rgba(5,0,10,.82)',
  enc:{min:13,max:19,groups:[['hollow_knight'],['hollow_knight','void_eye'],['void_eye','void_eye'],['hollow_shade'],['hollow_shade','hollow_knight'],['null_slug'],['null_slug','void_eye'],['hollow_shade','void_eye','hollow_shade']]},
  back:['wharf',21,6],boss:{sprite:'king',script:'bossKing',flag:'b6'},
  chests:['gear:sera:a','gear:sera:w','gear:pip:w','gear:nyx:w','lily_tear',500,'tide_feast','star_grape','phoenix'],
  npcs:[{name:'Tally',look:{type:'imp',col:'#a03a3a'},near:1,script:async A=>{await A.say('Tally','Psst! Followed you down. Can\'t let my best customers run out of supplies, can I?');await A.shop('wharf')}},{name:'Echo of the Lily',look:{type:'ghost'},script:'echo1'},{name:'Hollow Child',look:{type:'ghost'},script:'echo2'}]}};
const START={map:'lumen',x:7,y:10};

// ---------------- story ----------------
const INTRO=`Beneath the waves, Lumen Reef glows under the Great Lily, a sea lily as tall as a tower. Its light keeps the cold dark of the deep from creeping up the slopes.

Eighteen years ago, the reef's keeper found a baby girl curled inside its petals. Her hair moved like lily fronds and shone faintly pink. They named her Sera.

Tonight, the Great Lily went dark.`;
const ENDING=[
`The Hollow King's light drifted apart like pollen in a current. In the quiet, Sera saw what he had always been: a second lily seed, dropped into the deep where no light could reach it. It had grown up hungry.

She cupped the last ember of him in her hands and gave it a little of her own glow. Not to burn. Just to be warm.`,
`The stolen light rose. It ran up through the Gate, over the River of Ash, through the Vents and the Trench and Glimmerhold, where every lantern flared at once. It reached Lumen Reef just before dawn.

The Great Lily opened.`,
`Old Obol ferried them home for free. "Never done that before," he grumbled. "Don't tell anyone."

Pip found a fine new shell in the Captain's old cabin and refused to admit how much he liked it. Nyx went back to Glimmerhold, where the Mayor named her Keeper of the Deep Lanterns. Her light was a little darker than everyone else's. Nobody minded anymore.`,
`And at the very bottom of the world, below the Hollow Throne, a small pale lily began to grow in the dark.

It glowed, just a little.

Sera visits it sometimes.`];

const SCRIPTS={
 opening:async A=>{await A.say('Nana Wren','Sera! Sera, wake up! Come outside, quickly!');await A.say('','Above the plaza, the Great Lily hangs dark and limp. The whole reef is dim and cold.');
  await A.say('Nana Wren','It happened at midnight. A tide of black water rose out of the shallows and pulled the light right out of her petals, down into the deep.');
  await A.say('Nana Wren','Your hair still glows, child. You came from that Lily, and a little of her light lives in you. The light can find its own way home. And so can you.');
  await A.say('Sera','Then I\'ll follow it. All the way down, if I have to.');
  await A.say('Nana Wren','I was afraid you\'d say that. I\'m prouder that you did. Take these, and your old blade.');await A.give('kelp',3);
  await A.say('Nana Wren','The lily shrines will mend you and keep your journey safe. Rest at one whenever you see it. Murex sells supplies, and the path north leads to the Kelp Shallows.');A.set('opened')},
 nana:async A=>{if(A.flag('b4')){await A.say('Nana Wren','…');return}if(A.flag('b2')){await A.say('Nana Wren','A crab AND a captain\'s ghost? You\'ll have stories for a hundred tides. Be careful down there.');return}
  if(A.flag('b1')){await A.say('Nana Wren','The current to the east is calm now. Whatever took the light went that way, toward the old wreck. Take care, little lily.');return}
  await A.say('Nana Wren','North to the Kelp Shallows. Rest at the lily shrine before you go. Talk to Murex if you need supplies.');const r=await A.ask('Nana Wren','Would you like me to patch you up?',['Yes, please','I\'m fine']);if(r===0){A.heal();await A.say('Nana Wren','There. Good as new.')}},
 greatLily:async A=>{if(A.flag('b6')){await A.say('','The Great Lily blazes with light.');return}await A.say('','The Great Lily hangs dark. When you touch the stalk, your hair glows warmer for a moment, as if something far below is calling back.')},
 sol:async A=>{if(A.flag('b1')){await A.say('Captain Sol','You beat the Bramble Eel? Alone? I\'ve been guarding this gate for twenty years and I\'ve never even SEEN it. Respect.');return}
  await A.say('Captain Sol','Heading north? The shallows have gone wild since the light went out. Eels, jellies, urchins all angry. Fight smart: Defend when you\'re hurt, and Tide Slash hits hard.')},
 tad:lines('Tad',['Is it true you came out of the Lily? Do you think she\'ll make a new baby if you bring the light back?','…I want a sister.']),
 barnaby:async A=>{await A.say('Old Barnaby','In my day, folk said there was a second lily. One that fell, long ago, into the deepest dark.');await A.say('Old Barnaby','Just a story, of course. Lilies can\'t grow without light. …Can they?')},
 shallowsDiver:lines('Lost Diver',['I came to gather kelp and the water went black. Everything started biting.','If you\'re going deeper, watch out for urchins. Ice-cold blows crack their spines, but you won\'t find magic like that around here.']),
 pilgrim:async A=>{await A.say('Sea Slug Pilgrim','I am walking to the end of the sea. It is very far. I have been walking for six years.');await A.say('Sea Slug Pilgrim','Here, take this. It is heavy and I am slow.');if(!A.flag('pilgrimGift')){A.set('pilgrimGift');await A.give('sea_grape',2)}},
 bossBramble:async A=>{await A.say('','A huge eel wrapped in thorny kelp uncoils from the dark. Black water seeps from its gills.');await A.say('Bramble Eel','Ssshiny… little lily… the deep wants your light too…');
  await A.battle({groups:['bramble']});A.set('b1');await A.say('','The eel shrinks back into an ordinary, very embarrassed kelp eel and swims away fast.');
  await A.say('Sera','"The deep wants your light too." So something down there is collecting it.');await A.say('','A trail of faint pink light leads down a passage to the east. It follows the Merrow Current toward the old wreck.');A.save()},
 pipJoin:async A=>{await A.say('???','HEY! You! Lily-head! Get this beam off me!');await A.say('','A hermit crab is pinned under a fallen mast. His shell is cracked down one side.');
  await A.say('Pip','Name\'s Pip. That ghost Captain smashed up my house and took my pearl lamp. Said his "King" collects light.');await A.say('Sera','The same thing that took the Great Lily\'s light…');
  await A.say('Pip','Then we want the same ghost. I\'ll hold the line, you do the swishy sword stuff. Deal?');A.set('pip');await A.join('pip');A.save();await A.say('','Tip: Pip\'s Taunt Guard draws enemy attacks to him. Let him tank while Sera heals and slashes.')},
 wreckGhost:lines('Bones',['Arrr… it\'s cold in the Merrow. The Captain took our lanterns, every one.','He pours them into a black bottle and sends it down… down past the trench.']),
 wreckGhost2:lines('Shipwright Ghost',['The Captain didn\'t always serve the dark. He was a good skipper once. The deep promises you warmth if you bring it light.','Don\'t listen when it promises you things.']),
 bossCaptain:async A=>{await A.say('Captain Drowned','A living lily! The King will pay me a sunrise for you, girl!');await A.say('Pip','That\'s MY lamp on your belt, you soggy sheet!');
  await A.battle({groups:['captain','sailor']});A.set('b2');await A.say('Captain Drowned','Ahh… it\'s gone quiet. I can feel the sun on the deck again. Thank you.');
  await A.say('Captain Drowned','The King sits on the Hollow Throne, below the bottom of the sea. Glimmerhold\'s lantern-folk know the way down. Find the one whose light is wrong.');
  await A.say('','The Captain fades. Pip snatches back his pearl lamp and polishes it fiercely.');await A.give('phoenix',1);await A.say('','A hatch in the hold opens onto a long, dark slope. Far below, tiny lights flicker.');A.save()},
 glimmerArrive:async A=>{if(A.flag('glim'))return;A.set('glim');await A.say('','Glimmerhold: a city of lanternfish, built where sunlight never reaches. Half its lanterns have gone out.');await A.say('Pip','Cheery place.')},
 nyxJoin:async A=>{if(!A.flag('b2'))return;await A.say('???','Go away. If the Mayor sees you talking to me you\'ll be "unlucky" for a week.');
  await A.say('','The lanternfish girl\'s lure glows a deep blue-violet, darker than any other light in the city.');await A.say('Nyx','I\'m Nyx. My light is "wrong," they say. Too dark. It\'s the only light the Warden can\'t see, though.');
  await A.say('Sera','The Captain said to find the one whose light is wrong. We need to go down through the Trench.');await A.say('Nyx','…You\'re serious. Nobody ever needs me for anything.');
  await A.say('Nyx','Fine. My light will show you the path, and I know a few spells that\'ll make the Warden regret being born. Let\'s go before I come to my senses.');A.set('nyx');await A.join('nyx');A.save();
  await A.say('','Tip: Nyx\'s light widens your view in dark places. Her Ink Cloud blinds enemies, and Frost Glint is great against spiny and fiery foes.')},
 mayor:async A=>{if(A.flag('b3')){await A.say('Mayor Wick','The Warden is gone and our lights burn again! And the "wrong" girl did it. I… may have been wrong about wrong.');return}
  if(A.flag('nyx')){await A.say('Mayor Wick','You\'re traveling with THAT girl? Well… if she gets you killed, don\'t say I didn\'t warn you.');return}
  await A.say('Mayor Wick','Strangers! You must leave. Every new light that comes here gets eaten by the Lantern Warden, and we\'re running out of lights.');
  if(A.flag('b2'))await A.say('Mayor Wick','A lantern-witch? There\'s only one, that strange girl Nyx in the southeast corner. Her light is unnatural. Stay away from her.')},
 gchild:async A=>{if(A.flag('b3')){await A.say('Glimmer Child','My lantern came back! It\'s so bright I can see my own fins!');return}await A.say('Glimmer Child','My lantern went out yesterday. Mama says the Warden ate it. Can you make it come back?')},
 lamplighter:async A=>{await A.say('Old Lamplighter','Below the Trench there\'s heat. Fire, under water, imagine that. And below the heat… well, no one comes back from below the heat.');
  if(A.flag('b3')&&!A.flag('lampGift')){A.set('lampGift');await A.say('Old Lamplighter','You saved our lights. Take these. You\'ll need cool heads where you\'re going.');await A.give('star_grape',2)}},
 trenchLantern:lines('Dim Lantern',['…so… dark… The Warden… swallows every light… then glows with them…','Strike it with cold… it hates the cold…']),
 blindFish:lines('Blind Fish',['I was born down here. I don\'t miss the light, because I never had any.','But I think I would like to see it once.']),
 bossWarden:async A=>{await A.say('','Out of the black, a light appears. Then another, and another: dozens of stolen lanterns, glowing inside a mouth the size of a cave.');
  await A.say('Lantern Warden','MORE… LIGHTS… That dark one I cannot see. But the pink one… delicious…');await A.say('Nyx','Hey, ugly! You can\'t see my light? Then you won\'t see this coming!');
  await A.battle({groups:['warden']});A.set('b3');await A.say('','The Warden bursts like a lantern bag. A hundred lights float up toward Glimmerhold.');
  await A.say('Nyx','They\'re going home. All of them.');await A.say('Pip','Not ALL of them. Look, the pink light keeps sinking. Toward that heat.');await A.say('','A crack in the trench floor glows orange. A current of hot water rushes down into it.');await A.say('Nyx','Let\'s go back up to Glimmerhold first. I want to see the lights. Then we follow that current down.');A.save()},
 ventHermit:lines('Vent Hermit',['Hot enough to cook a crab! Ha! Don\'t touch the orange bits.','The big serpent in the deepest vent swallowed something pink last night. Gave it a tummy ache. It\'s been thrashing ever since.']),
 scorched:lines('Scorched Diver',['I followed a bright light down here. Every time I got close, the floor shook.','I think there\'s something under the sea floor. Something hollow.']),
 bossLeviathan:async A=>{await A.say('','The vent explodes. A serpent of cooling magma rises from the glow, the pink light flickering in its belly.');await A.say('Magma Leviathan','THE KING… PROMISED… WARMTH. GIVE… IT… BACK!');
  await A.battle({groups:['leviathan']});A.set('b4');await A.say('','The Leviathan crumbles into black glass. The pink light slips out, and the sea floor CRACKS beneath it.');A.shake(16);
  await A.say('Pip','Oh, no. No no no no—');await A.say('','The floor gives way. The sea pours down into a red darkness, and the party falls with it.');
  await A.story('Below the bottom of the sea there is another place. The drowned come here: sailors, ships, lost lanterns, old regrets. The water here does not move. It burns.\n\nSome call it the Drowned Inferno.');
  await A.warp('wharf',12,5,'down')},
 wharfArrive:async A=>{if(A.flag('wharf'))return;A.set('wharf');await A.say('Nyx','Is everyone alive?');await A.say('Pip','Debatable. Look around.');
  await A.say('','A grey wharf sits on a river of drifting ash. Pale souls wait in line beside an old ferryman with a long pole.');await A.say('Sera','The pink light, it\'s over the river. Still going down.');A.save()},
 ferryman:async A=>{if(!A.flag('ferried')){await A.say('Old Obol','Living folk. Haven\'t had living folk in a thousand years. Want to cross the River of Ash?');await A.say('Old Obol','Fare\'s one obol. Or a hundred pearls. Inflation.');
   const r=await A.ask('Old Obol','Pay 100 pearls?',['Pay 100 pearls','Not yet']);if(r!==0)return;if(G.gold<100){await A.say('Old Obol','Hm. You\'re short. Come back when you\'re not.');return}G.gold-=100;A.set('ferried');await A.say('Old Obol','Hold on to something. The river has opinions.');await A.warp('ashriver',null,null);return}
  const r=await A.ask('Old Obol','Back across? Return trips are free. I like you.',['To the River of Ash','Stay']);if(r===0)await A.warp('ashriver',null,null)},
 soul1:lines('Weeping Soul',['I don\'t remember my name. The river took it. I remember I had a garden.','If you go to the Gate, ask the Duke to give it back. He collects names. And light. And everything.']),
 soul2:async A=>{await A.say('Drowned Fisherman','Forty years at sea and I never once got bit by a fish. Then the sea itself bit me.');if(!A.flag('fishGift')){A.set('fishGift');await A.say('Drowned Fisherman','Here, I won\'t be needing this.');await A.give('tide_feast',1)}},
 wharfImp:async A=>{if(A.flag('b5')){await A.say('Ash Imp','You beat the DUKE?! I take back every rude thing I didn\'t say out loud.');return}if(A.flag('b5a')){await A.say('Ash Imp','You crossed the river AND killed the Moray? The Gate\'s open now. The portal by the east houses will take you there.');return}
  await A.say('Ash Imp','Psst. Living girl. The Duke wants your light real bad. If he offers you a deal, don\'t take it. He always wins deals. He wrote the rules.')},
 ashMemory:lines('Memory of a Sailor',['This river is made of memories. Mine are here somewhere. A wife. A dog with one ear.','The light you\'re chasing passed by. Everything it touched remembered, just for a second.']),
 ashImp:lines('Ash Imp',['Three heads guard the end of the river. Three! Smack them with cold, or with light. Heads hate light.']),
 bossMoray:async A=>{await A.say('','Three burning heads rise from the ash on one long, scarred body.');await A.say('Three-Headed Moray','LEFT: Living! MIDDLE: Living! RIGHT: …I\'m hungry.');
  await A.battle({groups:['moray','lost_soul']});A.set('b5a');await A.say('','The Moray collapses into a cloud of cinders. Past it, the ash parts, and a path leads on toward a towering gate.');
  await A.say('Nyx','The Gate of Nine Tides. Every kind of drowning ends there.');A.save()},
 chained:lines('Chained Merrow',['The Duke chained me here for asking a question. The question was "why?"','Strike him with light. Things that live down here forget how much light hurts.']),
 gateImp:async A=>{await A.say('Gate Imp','The Duke\'s in the Ninth Tide. He\'s gonna offer you a deal. He always offers a deal.');await A.say('Gate Imp','I took one once. Now I\'m an imp.')},
 bossDuke:async A=>{await A.say('Abyss Duke','Well, well. The little seedling, at my door. I can smell the sun on you, darling.');
  await A.say('Abyss Duke','A deal, then. Give me the light in your hair, and I\'ll give back the Great Lily\'s light. Fair trade. You\'ll just be… a little grey.');
  const r=await A.ask('Abyss Duke','Do we have a deal?',['Never.','What happens to me?']);if(r===1){await A.say('Abyss Duke','Oh, you\'ll be fine! Like my lovely imps. Hm? Why are they staring at you like that?');await A.say('Pip','That\'s a no.')}
  await A.say('Sera','The light isn\'t mine to sell. It isn\'t yours either.');await A.say('Abyss Duke','Then I\'ll take it the old-fashioned way!');
  await A.battle({groups:['duke']});A.set('b5');await A.say('Abyss Duke','Ha… haha… You think I\'m the one who wanted it? I\'m a middleman, darling. He\'s below. He\'s always below. And he is so… very… hungry.');
  await A.say('','The Duke dissolves into a swarm of sparks. Behind his seat, a staircase spirals down into silence.');A.save()},
 echo1:lines('Echo of the Lily',['…sister… so cold… no light reached me here…','I only wanted to be warm. Is that so wrong?']),
 echo2:lines('Hollow Child',['The King isn\'t mean. He\'s just empty. You can pour and pour and pour and he\'s still empty.','Maybe… it\'s not about pouring.']),
 bossKing:async A=>{await A.music('throne');await A.say('','At the bottom of everything, a throne of black stone. On it sits a figure made of shadow, holding the Great Lily\'s light against its chest like a candle in winter.');
  await A.say('The Hollow King','Sister\'s child. You came all this way to take it back.');await A.say('The Hollow King','Do you know what it is to be a seed in the dark? To grow without light, roots in ash, for a thousand years? I took a little warmth. Only a little.');
  await A.say('Sera','You took ALL of it. Glimmerhold\'s lanterns, the sailors, the Merrow, my home.');await A.say('The Hollow King','And still I am cold. So I will take you too, little lily. You are the last light I need.');
  await A.say('Nyx','Sera. Whatever happens, we\'re with you.');await A.say('Pip','To the last claw.');
  await A.battle({groups:['hollow_king']});A.set('b6');await A.say('The Hollow King','Why… won\'t it fill… I took everything… and it\'s still…');
  await A.say('Sera','Because you can\'t take warmth. Someone has to give it to you.');await A.say('','Sera kneels beside the fading King and gives him a little of her own glow.');await A.ending()}};
