/* Funzel – Spiel-Engine: Farben, Zeichen-Helfer, Dialog, Inventar, Szenen, Speichern, Kapitel */
'use strict';
window.FZ=(()=>{
const $=id=>document.getElementById(id);

/* ---------- Farben: jede Farbe hängt an den Grundfarben r / y / b ---------- */
const PAL={
 sky:['#9ad8ff','b'],sun:['#ffd43b','y'],cloud:['#ffffff',''],
 hill:['#86c95f','yb'],hill2:['#62ad4b','yb'],tree:['#3f8f3a','yb'],trunk:['#7a4a2a','ry'],
 cobble:['#c6c0b8',''],cobble2:['#aaa39a',''],stone:['#bdb8b0',''],stone2:['#8f8a84',''],stone3:['#6d6964',''],
 wallPink:['#f6b8b0','r'],wallCream:['#f5e6c4','y'],wallBlue:['#a8c8ec','b'],
 timber:['#6e4024','ry'],roofRed:['#cf4630','r'],roofBlue:['#46679e','b'],roofPurple:['#7e509f','rb'],
 door:['#8c4c29','ry'],doorGreen:['#3d7d58','yb'],winLit:['#ffe7a0','y'],glass:['#c4e6f7','b'],
 water:['#4aa6dc','b'],brezel:['#c47a33','ry'],
 red:['#e23b3f','r'],yellow:['#ffd23f','y'],blue:['#3a7bd5','b'],green:['#4caf50','yb'],purple:['#8e5bbf','rb'],orange:['#f28a24','ry'],pink:['#ff9cc2','r'],
 skin:['#f3c9a1','ry'],cheek:['#f29a9a','r'],hair:['#8a5a36','ry'],grayhair:['#e4e2df',''],
 apron:['#ef6f86','r'],dress:['#5b8fd6','b'],linsCoat:['#5c8a4f','yb'],grafCoat:['#4b4b57',''],grafHat:['#2e2e36',''],
 metal:['#a3acb6',''],metal2:['#737c87',''],rust:['#b2582a','ry'],brass:['#d6aa45','y'],
 wood:['#b5793f','ry'],wood2:['#8f5a2b','ry'],wood3:['#d9a364','ry'],floor:['#c89a63','ry'],tile:['#efe3cb','y'],tile2:['#ddc9a6','y'],
 fireOr:['#ff8a1f','ry'],fireYe:['#ffd23f','y'],brick:['#bd5a3c','r'],brick2:['#963f2c','r'],
 pigeon:['#a7aeb7',''],pigeonNeck:['#6fae8e','yb'],goose:['#fbfbf6',''],beak:['#f39a1e','ry'],
 paper:['#fbf6e8',''],ink:['#33303a',''],white:['#ffffff',''],dark:['#34313c',''],ribbon:['#e23b3f','r'],
 funzel:['#ffd46b','y'],lampframe:['#3e3a46',''],
 /* ab Teil 2 */
 nightSky:['#24306a','b'],moon:['#fff3c4',''],barn:['#b8432f','r'],hay:['#e8c25a','y'],cowSpot:['#3b3640',''],cowNose:['#f3a6b0','r'],
 rooster:['#c8642a','ry'],tail:['#2f6b4f','yb'],mush:['#9fe7ff','b'],mushCap:['#e35d5d','r'],hive:['#e3b04b','y'],bee:['#ffcf33','y'],
 tent:['#d9363e','r'],tent2:['#fff4e0',''],robe:['#4a3a8f','rb'],lotte:['#3fa39a','yb'],ole:['#3a7bd5','b'],
 rabbit:['#f4f1ec',''],ear:['#f6b8c8','r'],carrot:['#f28a24','ry'],leaf:['#4caf50','yb'],velvet:['#5b2a6e','rb'],
 amalie:['#6a8fb3','b'],ahair:['#7a3f20','ry'],kluft:['#2e2b33',''],shirt:['#f4f1ea','']
};
let pc='';for(const k in PAL)pc+=`.k-${k}{fill:var(--${k})}.t-${k}{stroke:var(--${k})}`;
pc+='[class^="k-"],[class^="t-"]{transition:fill 1.8s ease,stroke 1.8s ease}';
$('palcss').textContent=pc;

const S={ch:1,scene:'',inv:[],f:{},col:{r:true,y:true,b:true},sel:null,ms:0,p:'',hints:0};
const ALL={r:true,y:true,b:true};
function grey(hex){const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;const l=(.299*r+.587*g+.114*b)*.9+12;const c=v=>Math.max(0,Math.min(255,Math.round(v)));return `rgb(${c(l-4)},${c(l-2)},${c(l+5)})`}
function applyColors(col){col=col||S.col;const st=document.documentElement.style;for(const k in PAL){const [hex,ch]=PAL[k];st.setProperty('--'+k,[...ch].every(c=>col[c])?hex:grey(hex))}}
const allCol=()=>S.col.r&&S.col.y&&S.col.b;

/* ---------- Zeichen-Helfer ---------- */
const OL='stroke="#2a2630" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const k=c=>`class="k-${c}" ${OL}`;
const kn=c=>`class="k-${c}"`;
const ln=(d,w=2.5)=>`<path d="${d}" fill="none" stroke="#2a2630" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tl=(d,c,w)=>`<path d="${d}" fill="none" class="t-${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const thick=(d,c,w)=>ln(d,w+6)+tl(d,c,w);
const txt=(x,y,s,t,c='ink',w=700)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="${w}" font-family="Fredoka,sans-serif" ${kn(c)}>${t}</text>`;
const BREZ='M-9 9 C-20 4 -18 -12 -6 -10 C0 -9 0 -2 0 2 C0 -2 0 -9 6 -10 C18 -12 20 4 9 9 M-9 9 L5 -1 M9 9 L-5 -1';
const brezel=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="${BREZ}" fill="none" stroke="#2a2630" stroke-width="8" stroke-linecap="round"/><path d="${BREZ}" fill="none" class="t-brezel" stroke-width="4.6" stroke-linecap="round"/></g>`;
const pigeon=(x,y,fl=1)=>`<g transform="translate(${x} ${y}) scale(${fl} 1)"><path d="M-14 0 L-28 -4 L-26 6 Z" ${k('pigeon')}/><ellipse rx="16" ry="11" ${k('pigeon')}/>${ln('M-5 -3 Q2 5 10 -1',2)}<path d="M7 -7 Q13 -1 19 -7 L17 -12 Z" ${kn('pigeonNeck')}/><circle cx="14" cy="-12" r="7" ${k('pigeon')}/><path d="M20 -13 L27 -11 L20 -9 Z" ${k('beak')}/><circle cx="16" cy="-14" r="1.6" fill="#2a2630"/>${tl('M-3 10 L-4 16 M4 10 L5 16','pink',2.5)}</g>`;
const gear=(x,y,r)=>{let t='';for(let i=0;i<8;i++)t+=`<rect x="${-r*.24}" y="${-r*1.32}" width="${r*.48}" height="${r*.55}" rx="1.5" transform="rotate(${i*45})" ${kn('brass')} stroke="#2a2630" stroke-width="1.8"/>`;return `<g transform="translate(${x} ${y})">${t}<circle r="${r}" ${k('brass')}/><circle r="${r*.38}" ${k('paper')}/></g>`};
const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity=".95"><ellipse cx="0" cy="0" rx="46" ry="18" ${kn('cloud')}/><circle cx="-14" cy="-10" r="18" ${kn('cloud')}/><circle cx="14" cy="-14" r="22" ${kn('cloud')}/></g>`;
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-10" width="16" height="70" ${k('trunk')}/><circle cx="0" cy="-30" r="40" ${k('tree')}/><circle cx="-28" cy="-6" r="26" ${k('tree')}/><circle cx="28" cy="-8" r="28" ${k('tree')}/></g>`;
const bush=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-18" cy="0" r="20" ${k('hill2')}/><circle cx="16" cy="-2" r="22" ${k('hill2')}/><circle cx="0" cy="-14" r="22" ${k('hill2')}/></g>`;
const stars=(n,seed=7)=>{let s='',x=seed;for(let i=0;i<n;i++){x=(x*9301+49297)%233280;const a=x/233280;x=(x*9301+49297)%233280;const b=x/233280;s+=`<circle cx="${(a*800).toFixed(0)}" cy="${(b*170).toFixed(0)}" r="${(1+a*1.6).toFixed(1)}" fill="#fff8d8" opacity="${(.5+b*.5).toFixed(2)}"/>`}return s};
function arrow(x,y,dir){const a={r:0,d:90,l:180,u:-90}[dir];return `<g transform="translate(${x} ${y}) rotate(${a})" pointer-events="none"><circle r="22" fill="#1b1821" opacity=".55"/><path d="M-5 -10 L7 0 L-5 10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`}
function fog(out){const n=3-S.col.r-S.col.y-S.col.b;if(!n)return '';const o=(out?.11:.07)*n;let g=`<g opacity="${o}" pointer-events="none">`;[[120,130,240,60,40],[520,90,260,70,-50],[300,340,320,60,60],[690,270,200,50,-40]].forEach(([x,y,rx,ry,d],i)=>{g+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#e2e2ea"><animateTransform attributeName="transform" type="translate" values="0 0;${d} 8;0 0" dur="${13+i*3}s" repeatCount="indefinite"/></ellipse>`});return g+'</g>'}
function darkLayer(L,a){let m='';L.forEach(([x,y,r])=>m+=`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#dkg)"/>`);return `<defs><radialGradient id="dkg"><stop offset="0" stop-color="#000" stop-opacity="1"/><stop offset=".45" stop-color="#000" stop-opacity="1"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="dkm" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="450"><rect width="800" height="450" fill="#fff"/>${m}</mask></defs><rect class="dkr" width="800" height="450" fill="#070a22" opacity="${a}" mask="url(#dkm)" pointer-events="none"/>`}

/* ---------- Figuren ---------- */
function funzelSVG(o={}){const happy=o.sad?false:(o.happy||S.col.y)&&!S.f.flacker;const dim=o.dim!==undefined?o.dim:!!S.f.flacker;return `<path d="M24 9 a6 6 0 0 1 12 0" fill="none" stroke="#3e3a46" stroke-width="3"/><path d="M19 15 L41 15 L37 8 L23 8 Z" ${k('lampframe')}/>${happy?'<circle cx="30" cy="31" r="26" fill="#ffd46b" opacity=".25"/>':''}<rect x="16" y="15" width="28" height="31" rx="9" class="k-${o.off?'stone':'funzel'}${dim?' flack':''}" ${OL}/><path d="M16 22 H44 M16 39 H44" stroke="#3e3a46" stroke-width="2"/>${o.blank?'':`<circle cx="25" cy="28" r="2.6" fill="#2a2630"/><circle cx="35" cy="28" r="2.6" fill="#2a2630"/>${ln(happy?'M25 33 Q30 38 35 33':'M25 36 Q30 32 35 36',2.4)}`}<rect x="19" y="46" width="22" height="6" rx="2" ${k('lampframe')}/>`}
const mehHead=h=>`<circle cx="-29" cy="-6" r="9" ${k('hair')}/><circle cx="29" cy="-6" r="9" ${k('hair')}/><circle r="32" ${k('skin')}/><circle cx="-17" cy="9" r="6" ${kn('cheek')} opacity=".8"/><circle cx="17" cy="9" r="6" ${kn('cheek')} opacity=".8"/><circle cx="-11" cy="-3" r="3.2" fill="#2a2630"/><circle cx="11" cy="-3" r="3.2" fill="#2a2630"/>${ln(h?'M-10 12 Q0 22 10 12':'M-9 17 Q0 11 9 17',3)}<circle cx="-16" cy="-44" r="13" ${k('white')}/><circle cx="16" cy="-44" r="13" ${k('white')}/><circle cx="0" cy="-52" r="16" ${k('white')}/><rect x="-28" y="-38" width="56" height="15" rx="4" ${k('white')}/>`;
const nightcap=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-32 -14 Q-10 -60 40 -40 Q52 -30 50 -14 Q20 -30 -32 -14Z" ${k('blue')}/><circle cx="50" cy="-12" r="8" ${k('white')}/><rect x="-34" y="-20" width="70" height="12" rx="6" ${k('white')}/></g>`;
const linsHead=(s,cap)=>`<rect x="-10" y="24" width="20" height="16" ${k('skin')}/><ellipse cx="-33" cy="-2" rx="10" ry="16" ${k('grayhair')}/><ellipse cx="33" cy="-2" rx="10" ry="16" ${k('grayhair')}/><circle r="33" ${k('skin')}/>${cap?nightcap(0,-14,1):''}${ln('M-23 -17 q8 -6 16 0 M7 -17 q8 -6 16 0',4)}${s?`<circle cx="-13" cy="-4" r="10" class="k-glass" fill-opacity=".55" stroke="#4b4f58" stroke-width="3"/><circle cx="13" cy="-4" r="10" class="k-glass" fill-opacity=".55" stroke="#4b4f58" stroke-width="3"/>${ln('M-3 -5 Q0 -8 3 -5',3)}<circle cx="-13" cy="-4" r="3" fill="#2a2630"/><circle cx="13" cy="-4" r="3" fill="#2a2630"/>`:ln('M-19 -3 q6 -4 12 0 M7 -3 q6 -4 12 0',3)}<ellipse cx="0" cy="7" rx="7" ry="9" ${k('skin')}/><path d="M0 15 Q-13 9 -27 19 Q-14 25 0 19 Q14 25 27 19 Q13 9 0 15Z" ${k('grayhair')}/>${ln(s?'M-6 26 q6 5 12 0':'M-6 28 q6 -3 12 0',2.5)}`;
const grafHead=(e,cap)=>`<rect x="-9" y="28" width="18" height="16" ${k('skin')}/><ellipse rx="26" ry="34" ${k('skin')}/>${cap?nightcap(0,-22,.9):`<rect x="-24" y="-84" width="48" height="58" rx="5" ${k('grafHat')}/><rect x="-24" y="-42" width="48" height="9" ${kn('stone2')}/><rect x="-40" y="-31" width="80" height="9" rx="4" ${k('grafHat')}/>`}${e?`<circle cx="-11" cy="-6" r="10" class="k-pink" fill-opacity=".85" ${OL}/><circle cx="11" cy="-6" r="10" class="k-pink" fill-opacity=".85" ${OL}/><circle cx="-11" cy="-6" r="2.5" fill="#2a2630"/><circle cx="11" cy="-6" r="2.5" fill="#2a2630"/>${ln('M-22 -20 q8 -5 16 -1 M6 -21 q8 -4 16 1',3.5)}`:`${ln('M-21 -16 l14 5 M21 -16 l-14 5',4)}<circle cx="-11" cy="-5" r="3" fill="#2a2630"/><circle cx="11" cy="-5" r="3" fill="#2a2630"/>`}<path d="M-2 -4 Q4 18 20 24 Q6 30 -5 21Z" ${k('skin')}/>${e?'':`<circle cx="15" cy="23" r="6" ${k('red')}/>`}${e?ln('M-10 24 Q0 33 10 24',3):'<ellipse cx="-4" cy="27" rx="6" ry="5" fill="#2a2630"/>'}`;
const gans=(x,y,sl,key,s=1,extra='')=>`<g transform="translate(${x} ${y}) scale(${s})">${tl('M-8 -8 L-8 0 L-17 4 M10 -8 L10 0 L1 4','beak',4.5)}<path d="M-50 -40 Q-62 -62 -38 -62 Q0 -70 30 -50 Q48 -30 30 -10 Q0 0 -30 -12 Q-50 -20 -50 -40Z" ${k('goose')}/>${ln('M-34 -44 Q-8 -32 16 -44',2)}<path d="M18 -55 Q30 -90 22 -110 L40 -112 Q44 -88 34 -50Z" ${k('goose')}/><ellipse cx="33" cy="-118" rx="15" ry="13" ${k('goose')}/><path d="M45 -123 L66 -117 L45 -110Z" ${k('beak')}/>${sl?ln('M29 -121 q4 3 8 0',2.4):'<circle cx="37" cy="-121" r="2.6" fill="#2a2630"/>'+ln('M31 -129 l11 3',2.4)}${tl('M20 -80 Q32 -72 42 -82','ribbon',5)}${key?`<g transform="translate(30 -76)">${ln('M0 0 V12',2)}<circle cy="18" r="6" ${k('brass')}/><circle cy="18" r="2" fill="#2a2630"/><rect x="-2" y="23" width="4" height="15" ${k('brass')}/><rect x="2" y="31" width="6" height="4" ${k('brass')}/></g>`:''}${extra}${sl?'<text class="zz" x="52" y="-140">z z Z</text>':''}</g>`;

/* ---------- gemeinsame Gegenstands-Symbole ---------- */
const IC={
 holz:()=>[[20,44],[44,44],[32,23]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" ${k('wood')}/><circle cx="${x}" cy="${y}" r="5" ${k('wood3')}/>`).join(''),
 magnet:()=>`<path d="M13 10 v22 a19 19 0 0 0 38 0 v-22 h-12 v22 a7 7 0 0 1 -14 0 v-22 z" ${k('red')}/><rect x="13" y="8" width="12" height="9" ${k('metal')}/><rect x="39" y="8" width="12" height="9" ${k('metal')}/>`,
 schnur:()=>`<ellipse cx="30" cy="34" rx="20" ry="15" fill="none" stroke="#2a2630" stroke-width="8"/><ellipse cx="30" cy="34" rx="20" ry="15" fill="none" class="t-wood3" stroke-width="5"/><ellipse cx="30" cy="34" rx="11" ry="8" fill="none" stroke="#2a2630" stroke-width="7"/><ellipse cx="30" cy="34" rx="11" ry="8" fill="none" class="t-wood3" stroke-width="4"/>${thick('M50 34 Q58 48 48 56','wood3',3.5)}`,
 angel:()=>`${thick('M32 4 V34','wood3',2)}<path d="M20 34 v10 a12 12 0 0 0 24 0 v-10 h-8 v10 a4 4 0 0 1 -8 0 v-10 z" ${k('red')}/><rect x="20" y="33" width="8" height="6" ${k('metal')}/><rect x="36" y="33" width="8" height="6" ${k('metal')}/>`,
 brille:()=>`${ln('M8 30 L2 24 M56 30 L62 24',3)}<circle cx="20" cy="34" r="12" class="k-glass" fill-opacity=".7" stroke="#4b4f58" stroke-width="4"/><circle cx="44" cy="34" r="12" class="k-glass" fill-opacity=".7" stroke="#4b4f58" stroke-width="4"/>${ln('M29 32 Q32 28 35 32',3.5)}<path d="M14 30 l4 -4" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`,
 oel:()=>`${thick('M38 30 L58 14','metal2',2.5)}<path d="M12 54 L16 28 Q28 20 40 28 L44 54Z" ${k('metal')}/><rect x="24" y="16" width="8" height="8" ${k('metal2')}/><path d="M58 20 q4 6 0 9 q-4 -3 0 -9" ${k('brass')}/>`,
 brezel:()=>brezel(32,32,1.55),
 kurbel:()=>`<rect x="8" y="26" width="12" height="12" ${k('metal2')}/><rect x="16" y="28" width="30" height="8" ${k('metal')}/><rect x="41" y="12" width="11" height="28" rx="5" ${k('red')}/>`,
 schluessel:()=>`<circle cx="18" cy="32" r="12" ${k('brass')}/><circle cx="18" cy="32" r="5" ${k('dark')}/><rect x="28" y="29" width="28" height="7" ${k('brass')}/><rect x="45" y="35" width="5" height="9" ${k('brass')}/><rect x="52" y="35" width="4" height="6" ${k('brass')}/>`,
 scherbe:()=>`<path d="M14 52 L28 8 L52 40 L34 46Z" ${k('red')}/><path d="M26 18 L22 34" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`,
 rosa:()=>`${ln('M8 30 L2 24 M56 30 L62 24',3)}<circle cx="20" cy="34" r="12" ${k('pink')}/><circle cx="44" cy="34" r="12" ${k('pink')}/>${ln('M29 32 Q32 28 35 32',3.5)}<path d="M14 30 l4 -4 M38 30 l4 -4" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`
};

/* ---------- Kapitel & Zustand ---------- */
const CH={};let C=null;
function add(c){CH[c.n]=c}
const has=i=>S.inv.includes(i);
let fresh=null;
function give(i){if(!has(i)){S.inv.push(i);fresh=i}sfx('get');renderInv()}
function drop(i){S.inv=S.inv.filter(x=>x!==i);if(S.sel===i)S.sel=null;renderInv()}
const F=t=>talk([['funzel',t]]);
const N=t=>talk([['',t]]);
const NOPE=['Das passt nicht so recht.','Hm, nein. Das bringt nichts.','Ich glaube nicht, dass das hilft.','Netter Versuch, Partner!'];
function go(sc){S.scene=sc;S.sel=null;hideLbl();render();save();sfx('step');const e=C.scenes[sc].enter;if(e)e()}

/* ---------- Dialog ---------- */
const PEOPLE={funzel:['Funzel','#ffd46b','0 0 60 60',()=>funzelSVG()],mehlig:['Frau Mehlig','#ff9cc2','-50 -72 100 100',()=>mehHead(true)],linsner:['Herr Linsner','#9fd98b','-48 -46 96 96',()=>linsHead(true)],gans:['Gertrud','#f7c48a','4 -150 68 68',()=>gans(0,0,false,false)],graf:['Graf Grauschleier','#c9c3d4','-50 -92 100 140',()=>grafHead(true)]};
let Q=[],dlgOn=false;
function talk(lines){Q.push(...lines);if(!dlgOn)next()}
function next(){
 while(Q.length&&typeof Q[0]==='function')Q.shift()();
 if(!Q.length){if(dlgOn){dlgOn=false;$('dlgw').classList.add('hide');save()}return}
 dlgOn=true;const [who,t]=Q.shift();const p=(C&&C.people&&C.people[who])||PEOPLE[who];const d=$('dlg');
 d.className=p?'':'nar';
 d.innerHTML=(p?`<div class="pic"><svg viewBox="${p[2]}">${p[3]()}</svg></div>`:'')+`<div>${p?`<div class="who" style="color:${p[1]}">${p[0]}</div>`:''}<div class="txt"></div></div><div class="more">▼</div>`;
 d.querySelector('.txt').textContent=t;
 d.style.animation='none';void d.offsetWidth;d.style.animation='';
 $('dlgw').classList.remove('hide');hideLbl()}
$('dlgw').addEventListener('click',()=>{sfx('click');next()});

/* ---------- Darstellung & Eingabe ---------- */
const svg=$('scene');let curHS=[];
function render(){const sc=C.scenes[S.scene];curHS=sc.hs();const mir=sc.mode==='mirror';let h='',ar='',fk='';
 if(need()>0&&!S.f.ende&&C.funken)C.funken.forEach(([sn,x,y],i)=>{if(sn!==S.scene||(S.f.fk||[]).includes(i))return;const op=S.d>=3?.6:1,sc_=S.d>=3?.75:1;fk+=`<g transform="translate(${x} ${y}) scale(${sc_})" opacity="${op}" pointer-events="none"><circle r="16" fill="#fff3a0" opacity=".35" class="glit"/><path d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3Z" fill="#fff6c8" stroke="#c99a1c" stroke-width="1.5"/></g>`;curHS.push({n:'Funke',c:[x,y,22],act:()=>funke(i)})});
 curHS.forEach((x,i)=>{let r=x.r,c=x.c,a=x.arrow;
  if(mir){if(r)r=[800-r[0]-r[2],r[1],r[2],r[3]];if(c)c=[800-c[0],c[1],c[2]];if(a)a=[800-a[0],a[1],{l:'r',r:'l'}[a[2]]||a[2]]}
  h+=c?`<circle class="hs" data-i="${i}" cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`:`<rect class="hs" data-i="${i}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="12"/>`;if(a)ar+=arrow(...a)});
 let body=sc.draw();if(mir){body=`<g transform="translate(800 0) scale(-1 1)">${body}</g>`;fk=`<g transform="translate(800 0) scale(-1 1)">${fk}</g>`}
 if(sc.lights){const a=sc.darkness?sc.darkness():.8;if(a>0)body+=darkLayer(sc.lights(),a)}
 body+=fk;
 svg.innerHTML=body+ar+`<g>${h}</g>`;
 svg.setAttribute('class',sc.mode==='mirror'?'mirror':sc.mode==='past'?'past':'');
 renderInv()}
function renderInv(){const n=Math.max(6,S.inv.length);let h='';for(let i=0;i<n;i++){const id=S.inv[i];const it=id&&C.items[id];h+=it?`<button class="slot${S.sel===id?' sel':''}${fresh===id?' new':''}" data-it="${id}" aria-label="${it.n}" title="${it.n}"><svg viewBox="0 0 64 64">${it.ic()}</svg></button>`:'<div class="slot empty"></div>'}$('inv').innerHTML=h;fresh=null;showLbl();
 {const D=dif(),bs=$('bShow');bs.classList.toggle('hide',D.shows===0);bs.querySelector('span').textContent=D.shows<99?`Zeigen ${Math.max(0,D.shows-(S.shows||0))}`:'Zeigen'}
 const ex=C.extra,b=$('bExtra');if(ex&&ex.show()){b.classList.remove('hide');b.querySelector('span').textContent=ex.label();b.querySelector('svg').innerHTML=ex.icon}else b.classList.add('hide')}
let hov=null;
function showLbl(){const l=$('lbl');if(S.sel&&C.items[S.sel]){l.innerHTML=`Benutze <b>${C.items[S.sel].n}</b> mit ${hov?`<b>${hov}</b>`:'…'}`;l.classList.add('on')}else if(hov){l.textContent=hov;l.classList.add('on')}else l.classList.remove('on')}
function hideLbl(){hov=null;showLbl()}
svg.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const t=e.target.closest('[data-i]');const n=t?curHS[+t.dataset.i].n:null;if(n!==hov){hov=n;showLbl()}});
svg.addEventListener('pointerleave',hideLbl);
svg.addEventListener('click',e=>{if(dlgOn){sfx('click');return next()}const t=e.target.closest('[data-i]');if(!t){if(S.sel){S.sel=null;renderInv()}return}
 const h=curHS[+t.dataset.i];sfx('click');
 if(h.go){return go(h.go)}
 if(S.sel){const it=S.sel;S.sel=null;renderInv();if(h.use&&h.use[it])return h.use[it]();if(h.no)return h.no(it);return talk([[C.hintWho||'funzel',NOPE[Math.floor(Math.random()*NOPE.length)]]])}
 if(h.act)h.act();save()});
$('inv').addEventListener('click',e=>{if(dlgOn)return;const b=e.target.closest('[data-it]');if(!b)return;const id=b.dataset.it;sfx('click');
 if(!S.sel){S.sel=id;return renderInv()}
 if(S.sel===id){S.sel=null;return renderInv()}
 const pair=[S.sel,id].sort().join('+');S.sel=null;
 const r=C.recipes&&C.recipes[pair];if(r)return r();
 renderInv();talk([[C.hintWho||'funzel','Das lässt sich nicht miteinander kombinieren.']])});

/* ---------- Zahlenschloss (wiederverwendbar) ---------- */
let lockCb=null;
function lock(title,key,cb){S.f[key]=S.f[key]||[0,0,0];lockCb={key,cb};$('locktitle').textContent=title;drawDials();$('lock').classList.remove('hide')}
function drawDials(){const d=S.f[lockCb.key];$('dials').innerHTML=d.map((v,i)=>`<div class="dial"><button data-d="${i}" data-s="1" aria-label="Ziffer ${i+1} hoch">▲</button><div class="d">${v}</div><button data-d="${i}" data-s="-1" aria-label="Ziffer ${i+1} runter">▼</button></div>`).join('')}
$('dials').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.d,d=S.f[lockCb.key];d[i]=(d[i]+(+b.dataset.s)+10)%10;sfx('click');drawDials()});
$('lockNo').onclick=()=>{$('lock').classList.add('hide');render();save()};
$('lockOk').onclick=()=>{$('lock').classList.add('hide');lockCb.cb(S.f[lockCb.key].join(''))};

/* ---------- Ton ---------- */
let AC=null,muted=false;try{muted=localStorage.getItem('funzel-mute')==='1'}catch(e){}
function sndIcon(){$('sndw').style.opacity=muted?.15:1}
function sfx(t){if(muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const N={get:[660,990],color:[523,659,784,1047],bad:[260,196],click:[620],step:[392,494],end:[523,659,784,1047,1319,1568],magic:[880,1175,1568,1175,1760],crow:[700,900,1100,900,1300]}[t]||[440];N.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=t==='bad'?'square':t==='crow'?'sawtooth':'triangle';o.frequency.value=f;const t0=AC.currentTime+i*(t==='crow'?.12:.09),v=t==='click'?.035:t==='crow'?.05:.09;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+(t==='click'?.08:.3));o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+.35)})}catch(e){}}
$('bSnd').onclick=()=>{muted=!muted;try{localStorage.setItem('funzel-mute',muted?'1':'0')}catch(e){}sndIcon();sfx('click')};
$('bShow').onclick=()=>{if(dlgOn)return;const D=dif();if((S.shows||0)>=D.shows)return talk([[C.hintWho||'funzel','Das Zeigen ist für dieses Abenteuer aufgebraucht. Jetzt heißt es: genau hinschauen!']]);S.shows=(S.shows||0)+1;save();renderInv();svg.classList.add('showhs');setTimeout(()=>svg.classList.remove('showhs'),1600)};
$('bMenu').onclick=()=>{if(dlgOn)return;save();showTitle()};
$('bExtra').onclick=()=>{if(dlgOn||!C.extra)return;C.extra.click()};

/* ---------- Effekte ---------- */
function flash(color){const fl=document.createElement('div');fl.className='flash';fl.style.background=color;$('stage').appendChild(fl);setTimeout(()=>fl.remove(),1500)}
function fadeDark(ms=3000){const r=svg.querySelector('.dkr');if(r){r.style.transition=`opacity ${ms}ms ease`;requestAnimationFrame(()=>r.style.opacity=0)}}

/* ---------- Speichern ---------- */
const key=n=>'funzel-v2-teil'+n;
function save(){if(!C)return;try{localStorage.setItem(key(C.n),JSON.stringify({scene:S.scene,inv:S.inv,f:S.f,col:S.col,ms:S.ms,p:S.p,hints:S.hints,d:S.d||1,shows:S.shows||0}))}catch(e){}}
function load(n){try{let d=JSON.parse(localStorage.getItem(key(n))||'null');if(!d&&n===1)d=JSON.parse(localStorage.getItem('funzel-farbdieb-v1')||'null');if(d&&d.scene&&CH[n].scenes[d.scene]){if(d.ms==null)d.ms=(d.t||0)*1000;return d}}catch(e){}return null}
function clear(n){try{localStorage.removeItem(key(n));if(n===1)localStorage.removeItem('funzel-farbdieb-v1')}catch(e){}}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Schwierigkeit & Funken ---------- */
const DIFF={1:{n:'Leicht',funken:0,shows:99,hints:99,pen:0},2:{n:'Mittel',funken:3,shows:3,hints:99,pen:30000},3:{n:'Schwer',funken:5,shows:0,hints:3,pen:30000}};
const dif=()=>DIFF[S.d||1];
const need=()=>C&&C.funken?Math.min(dif().funken,C.funken.length):0;
const haveF=()=>(S.f.fk||[]).length;
function funke(i){S.f.fk=S.f.fk||[];if(S.f.fk.includes(i))return;S.f.fk.push(i);sfx('magic');flash('#fff3a0');render();save();drawTimer();
 const n=need(),h=haveF();talk([[C.hintWho||'funzel',h>=n?`Ein Funke! Jetzt hab ich alle ${n} zusammen. Ich fühl mich ganz hell!`:h>n?'Noch ein Funke! Mehr Licht schadet nie.':`Ein Funke! Noch ${n-h} ${n-h===1?'fehlt':'fehlen'} mir.`]])}
function gate(){const n=need(),h=haveF();if(h>=n)return true;S.f.gateSeen=1;save();talk([[C.hintWho||'funzel',`Moment noch! Für das große Finale brauche ich genug Licht – mir fehlen noch ${n-h} Funke${n-h===1?'':'n'}. Sie glitzern irgendwo in diesem Abenteuer. Schau genau hin!`]]);return false}

/* ---------- Zeit, Spieler, Bestenliste ---------- */
let ticking=null,armed=null,last=0;
const fmt=ms=>{const s=Math.floor(ms/1000);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const paused=()=>document.visibilityState!=='visible'||S.f.ende||!$('title').classList.contains('hide')||!$('who').classList.contains('hide')||!$('board').classList.contains('hide');
function startClock(){clearInterval(ticking);last=performance.now();drawTimer();ticking=setInterval(()=>{const now=performance.now(),d=Math.min(now-last,1000);last=now;if(paused())return;S.ms+=d;drawTimer();if(C&&C.tick)C.tick(d)},250)}
function drawTimer(){const n=need();$('timer').textContent=`${S.p?S.p+' · ':''}${dif().n} · ${fmt(S.ms)}${n?` · ✦ ${Math.min(haveF(),n)}/${n}`:''}`;$('timer').classList.toggle('hide',!C||!!S.f.ende)}
const PKEY='funzel-spieler',BKEY='funzel-bestenliste';
function players(){try{return JSON.parse(localStorage.getItem(PKEY)||'[]')}catch(e){return []}}
function setPlayers(L){try{localStorage.setItem(PKEY,JSON.stringify(L.slice(0,10)))}catch(e){}}
function board(){try{return JSON.parse(localStorage.getItem(BKEY)||'{}')}catch(e){return {}}}
function setBoard(b){try{localStorage.setItem(BKEY,JSON.stringify(b))}catch(e){}}
let whoCb=null;
function askPlayer(cb){whoCb=cb;const L=players();drawDiff();$('chips').innerHTML=L.map(n=>`<span class="chip"><button class="cn" data-p="${esc(n)}">${esc(n)}</button><button class="cx" data-x="${esc(n)}" aria-label="${esc(n)} entfernen">×</button></span>`).join('');
 $('whoname').value='';$('who').classList.remove('hide');$('wholamp').innerHTML=funzelSVG({happy:true,dim:false});if(!L.length)setTimeout(()=>$('whoname').focus(),50)}
let chosenD=1;try{chosenD=+localStorage.getItem('funzel-stufe')||1}catch(e){}
function drawDiff(){$('diffsel').innerHTML=[1,2,3].map(d=>`<button type="button" class="seg${d===chosenD?' on':''}" data-d="${d}" aria-pressed="${d===chosenD}"><b>${DIFF[d].n}</b><small>${['Viele Tipps, keine Funken','3 Funken suchen, Tipps kosten Zeit','5 Funken, nur 3 Tipps'][d-1]}</small></button>`).join('')}
$('diffsel').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;sfx('click');chosenD=+b.dataset.d;try{localStorage.setItem('funzel-stufe',chosenD)}catch(x){}drawDiff()});
function pickPlayer(n){n=n.trim().slice(0,16);if(!n){$('whoname').focus();$('whobox').classList.remove('shake');void $('whobox').offsetWidth;$('whobox').classList.add('shake');return}
 setPlayers([n,...players().filter(x=>x.toLowerCase()!==n.toLowerCase())]);$('who').classList.add('hide');const cb=whoCb;whoCb=null;if(cb)cb(n,chosenD)}
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sfx('click');if(b.dataset.x!=null){setPlayers(players().filter(x=>x!==b.dataset.x));b.parentNode.remove();return}pickPlayer(b.dataset.p)});
$('whoform').addEventListener('submit',e=>{e.preventDefault();sfx('click');pickPlayer($('whoname').value)});
$('whoBack').onclick=()=>{$('who').classList.add('hide');whoCb=null;if(!C||!$('title').classList.contains('hide'))return;showTitle()};
let boardTab=1,boardD=1;
const bkey=(n,d)=>`${n}-${d}`;
function entries(b,n,d){return (b[bkey(n,d)]||[]).concat(d===1&&b[n]?b[n]:[]).sort((x,y)=>x.ms-y.ms)}
function showBoard(n,d){boardTab=n||boardTab;if(d)boardD=d;const b=board(),L=Object.keys(CH).map(Number).sort((a,b)=>a-b);
 $('btabs').innerHTML=L.map(i=>`<button class="tab${i===boardTab?' on':''}" data-t="${i}">${i}</button>`).join('');
 $('bdiffs').innerHTML=[1,2,3].map(x=>`<button class="seg sm${x===boardD?' on':''}" data-bd="${x}">${DIFF[x].n}</button>`).join('');const E=entries(b,boardTab,boardD);$('btitle').textContent=`Teil ${boardTab}: ${CH[boardTab].title}`;
 $('blist').innerHTML=E.length?E.slice(0,10).map((e,i)=>`<li class="${i<3?'m'+i:''}"><span class="rk">${i+1}</span><span class="nm">${esc(e.p||'?')}</span><span class="tm">${fmt(e.ms)}</span><span class="ht">${e.h?e.h+(e.h===1?' Tipp':' Tipps'):'ohne Tipp'}</span></li>`).join(''):'<li class="empty">Noch keine Zeiten. Wer schafft den ersten Eintrag?</li>';
 $('bclear').classList.toggle('hide',!E.length);$('bclear').textContent='Liste leeren';$('bclear').dataset.arm='';
 $('board').classList.remove('hide')}
$('btabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){sfx('click');showBoard(+b.dataset.t)}});
$('bclear').onclick=()=>{const b=$('bclear');if(!b.dataset.arm){b.dataset.arm='1';b.textContent='Wirklich leeren?';return}const B=board();delete B[bkey(boardTab,boardD)];if(boardD===1)delete B[boardTab];setBoard(B);showBoard()};
$('bdiffs').addEventListener('click',e=>{const b=e.target.closest('[data-bd]');if(b){sfx('click');showBoard(boardTab,+b.dataset.bd)}});
$('bBoardClose').onclick=()=>{$('board').classList.add('hide')};
$('bBoard').onclick=()=>{sfx('click');showBoard(1)};
$('bEndBoard').onclick=()=>{sfx('click');showBoard(C.n,S.d||1)};

/* ---------- Titel & Kapitelauswahl ---------- */
function showTitle(){clearInterval(ticking);applyColors(ALL);$('timer').classList.add('hide');$('meter').classList.add('hide');
 $('tsvg').innerHTML=CH[1]&&CH[1].scenes.markt?CH[1].scenes.markt.draw():'';$('tlamp').innerHTML=funzelSVG({happy:true,dim:false});
 const L=Object.keys(CH).map(Number).sort((a,b)=>a-b),B=board();
 $('chlist').innerHTML=L.map(n=>{const c=CH[n],sv=load(n);const st=sv?(sv.f&&sv.f.ende?'done':'run'):'new';const bs=[1,2,3].map(d=>entries(B,n,d)[0]);const best=bs.some(Boolean);
  return `<div class="chrow ${st}"><button class="ch" data-n="${n}"><span class="num">${n}</span><span class="cht"><b>${c.title}</b><small>${st==='run'?`Weiterspielen${sv.p?' mit '+esc(sv.p):''} · ${DIFF[sv.d||1].n} · ${fmt(sv.ms||0)}`:st==='done'?'Geschafft ✓ – nochmal spielen':c.teaser}</small>${best?`<small class="best">Bestzeiten: ${bs.map((e,i)=>`${DIFF[i+1].n[0]} ${e?fmt(e.ms):'–'}`).join(' · ')}</small>`:''}</span></button>${st==='run'?`<button class="rs" data-r="${n}" aria-label="Teil ${n} neu beginnen" title="Neu beginnen">↺</button>`:''}</div>`}).join('');
 $('title').classList.remove('hide')}
$('chlist').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sfx('click');
 if(b.dataset.r){const n=+b.dataset.r;if(armed!==n){armed=n;b.textContent='Neu?';b.classList.add('arm');return}armed=null;return startChapter(n,true)}
 const n=+b.dataset.n,sv=load(n);startChapter(n,!sv||!!(sv.f&&sv.f.ende))});
function startChapter(n,fresh){
 const run=()=>{Q=[];dlgOn=false;$('dlgw').classList.add('hide');applyColors();$('title').classList.add('hide');$('end').classList.add('hide');$('meter').classList.add('hide');
  render();save();startClock();sfx('step');if(C.init)C.init(fresh);if(fresh)talk(C.intro.slice());else talk([[C.hintWho||'funzel',C.hint()]])};
 if(fresh)return askPlayer((p,d)=>{C=CH[n];S.ch=n;clear(n);Object.assign(S,{scene:C.start,inv:[],f:{},col:{...(C.col||ALL)},sel:null,ms:0,hints:0,shows:0,p,d:d||1});run()});
 C=CH[n];S.ch=n;Object.assign(S,{p:'',ms:0,hints:0,shows:0,d:1},load(n),{sel:null});if(!S.col)S.col={...ALL};
 if(!S.p)return askPlayer(p=>{S.p=p;run()});run()}
function showEnd(text){clearInterval(ticking);
 let rank=-1;const b=board();const K=bkey(C.n,S.d||1);const E=entries(b,C.n,S.d||1);
 if(!S.f.scored){S.f.scored=1;const e={p:S.p||'?',ms:Math.round(S.ms),h:S.hints||0,d:Date.now()};E.push(e);E.sort((a,b)=>a.ms-b.ms);b[K]=E.slice(0,30);if((S.d||1)===1)delete b[C.n];setBoard(b);rank=E.indexOf(e)}
 S.f.ende=1;save();drawTimer();$('meter').classList.add('hide');
 $('etitle').textContent=C.endTitle||'Geschafft!';$('esub').textContent=C.endSub||'';
 $('etime').textContent=text.replace('{min}',`${fmt(S.ms)} Minuten`);$('elamp').innerHTML=funzelSVG({happy:true,dim:false});
 $('erank').innerHTML=rank<0?'':`<b>${esc(S.p)}</b> · ${dif().n}: ${fmt(S.ms)} · ${S.hints?S.hints+(S.hints===1?' Tipp':' Tipps'):'ohne Tipp'}<br>${rank===0?(E.length>1?`Neue Bestzeit auf ${dif().n}! Platz 1.`:`Erster Eintrag in der Bestenliste (${dif().n})!`):`Platz ${rank+1} von ${E.length} in der Bestenliste.`}`;
 const nx=CH[C.n+1];$('bNext').classList.toggle('hide',!nx);if(nx)$('bNext').textContent=`Weiter mit Teil ${nx.n}`;
 const e=$('end'),cw=$('confw');cw.innerHTML='';const CC=['#e23b3f','#ffd23f','#3a7bd5','#4caf50','#f28a24','#8e5bbf','#ff9cc2'];for(let i=0;i<60;i++){const c=document.createElement('i');c.className='conf';c.style.cssText=`left:${Math.random()*100}%;background:${CC[i%7]};animation-duration:${3+Math.random()*4}s;animation-delay:${-Math.random()*6}s`;cw.appendChild(c)}
 e.classList.remove('hide')}
$('bNext').onclick=()=>{const n=C.n+1;const sv=load(n);startChapter(n,!sv||!!(sv.f&&sv.f.ende))};
$('bOver').onclick=()=>{$('end').classList.add('hide');showTitle()};

/* ---------- Anzeige (z. B. Luft) ---------- */
function meter(label,pct,warn){const m=$('meter');if(label==null){m.classList.add('hide');return}m.classList.remove('hide');m.classList.toggle('warn',!!warn);m.innerHTML=`${label}<i><b style="width:${Math.max(0,Math.min(100,pct))}%"></b></i>`}

/* ---------- Glockenspiel ---------- */
const NOTE=[{n:'C',f:523,c:'#e23b3f'},{n:'D',f:587,c:'#f28a24'},{n:'E',f:659,c:'#ffd23f'},{n:'G',f:784,c:'#4caf50'},{n:'A',f:880,c:'#3a7bd5'}];
function tone(i,len=.35){if(muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=NOTE[i].f;const t0=AC.currentTime;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.2,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+len+.4);o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+len+.5)}catch(e){}}
let melCfg=null,melIn=[],melBusy=false;
function bellBtn(i){const b=$('bells').children[i];if(b){b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),260)}}
function playNotes(seq,cb){melBusy=true;seq.forEach((n,i)=>setTimeout(()=>{tone(n);bellBtn(n)},i*480));setTimeout(()=>{melBusy=false;if(cb)cb()},seq.length*480+200)}
function melody(cfg){melCfg=cfg;melIn=[];$('meltitle').textContent=cfg.title;$('melhint').textContent=cfg.hint||'';
 $('bells').innerHTML=NOTE.map((x,i)=>{const off=(cfg.disabled||[]).includes(i);return `<button class="bell${off?' off':''}" data-b="${i}" style="--c:${x.c}" aria-label="Glocke ${x.n}${off?' (fehlt)':''}"${off?' disabled':''}><span>${off?'?':x.n}</span></button>`}).join('');
 $('melListen').classList.toggle('hide',!cfg.listen);drawMelIn();$('mel').classList.remove('hide');if(cfg.listen&&cfg.autoplay!==false)setTimeout(()=>playNotes(cfg.listen),400)}
function drawMelIn(){const t=melCfg.target;$('meldots').innerHTML=(t?t.map((x,i)=>{const v=melIn[melIn.length-t.length+i];return `<i style="background:${v!=null&&melIn.length>=t.length-i?NOTE[v].c:'transparent'}"></i>`}).join(''):melIn.slice(-12).map(v=>`<i style="background:${NOTE[v].c}"></i>`).join(''))}
$('bells').addEventListener('click',e=>{const b=e.target.closest('.bell');if(!b||melBusy)return;const i=+b.dataset.b;tone(i);bellBtn(i);melIn.push(i);
 const t=melCfg.target;if(t){const tail=melIn.slice(-t.length);drawMelIn();if(tail.length===t.length&&tail.every((v,j)=>v===t[j])){melBusy=true;setTimeout(()=>{$('mel').classList.add('hide');melBusy=false;const cb=melCfg.ok;melCfg=null;sfx('end');if(cb)cb()},600)}}else drawMelIn()});
$('melListen').onclick=()=>{if(!melBusy&&melCfg&&melCfg.listen)playNotes(melCfg.listen)};
$('melClose').onclick=()=>{$('mel').classList.add('hide');const cb=melCfg&&melCfg.cancel;melCfg=null;if(cb)cb()};

$('bHint').onclick=()=>{if(dlgOn)return;sfx('click');const D=dif(),w=C.hintWho||'funzel';
 if((S.hints||0)>=D.hints)return talk([[w,'Für dieses Abenteuer hab ich keine Tipps mehr übrig. Du schaffst das auch so!']]);
 S.hints=(S.hints||0)+1;if(D.pen){S.ms+=D.pen;drawTimer()}save();
 let t=C.hint();if(need()>haveF()&&(S.f.gateSeen||Math.random()<.3))t+=` Und denk an die Funken: Mir fehlen noch ${need()-haveF()}.`;
 const left=D.hints<99?D.hints-S.hints:null;talk([[w,t+(D.pen?` (+30 Sekunden${left!=null?`, noch ${left} Tipp${left===1?'':'s'}`:''})`:'')]])};

function boot(){sndIcon();showTitle();if('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').catch(()=>{})}}

return {S,PAL,add,boot,gate,dif,need,applyColors,allCol,render,renderInv,go,give,drop,has,talk,F,N,save,sfx,flash,fadeDark,lock,showEnd,meter,melody,playNotes,tone,NOTE,esc,
 get dlgOn(){return dlgOn},
 k,kn,ln,tl,thick,txt,OL,brezel,pigeon,gear,cloud,tree,bush,stars,arrow,fog,funzelSVG,mehHead,linsHead,grafHead,nightcap,gans,IC,
 get C(){return C},get svg(){return svg},CH};
})();
