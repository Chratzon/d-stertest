/* Funzel – wiederverwendbare Schauplätze von Kleinbrunn */
'use strict';
window.ART=(()=>{
const {k,kn,ln,tl,thick,txt,OL,brezel,pigeon,gear,cloud,tree,bush,stars,gans,mehHead,linsHead,grafHead,funzelSVG}=FZ;

function bunting(){const P0=[232,150],P1=[380,212],P2=[528,160],C=['red','yellow','blue','green','orange','purple'];let s=ln(`M${P0} Q${P1} ${P2}`,2);for(let i=1;i<12;i++){const t=i/12,u=1-t,x=u*u*P0[0]+2*u*t*P1[0]+t*t*P2[0],y=u*u*P0[1]+2*u*t*P1[1]+t*t*P2[1];s+=`<path d="M${(x-9).toFixed(1)} ${y.toFixed(1)} L${(x+9).toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y+18).toFixed(1)}Z" class="k-${C[i%6]}" stroke="#2a2630" stroke-width="1.5" stroke-linejoin="round"/>`}return s}
function sky(o){return o.night?`<rect width="800" height="450" ${kn('nightSky')}/>${stars(40)}<circle cx="${o.moonX||420}" cy="62" r="26" ${kn('moon')}/><circle cx="${(o.moonX||420)+11}" cy="56" r="22" ${kn('nightSky')}/>`:`<rect width="800" height="450" ${kn('sky')}/><circle cx="420" cy="62" r="30" ${kn('sun')}/>`+cloud(120,52,1)+cloud(580,40,.8)}
const streetLamp=(x,y,lit,docht)=>`<rect x="${x-4}" y="${y-128}" width="8" height="128" ${k('metal2')}/><rect x="${x-12}" y="${y-8}" width="24" height="10" rx="3" ${k('metal2')}/><rect x="${x-14}" y="${y-158}" width="28" height="32" rx="4" ${lit?k('winLit'):k('dark')}/>${docht&&!lit?ln(`M${x} ${y-134} V${y-146}`,2.5):''}${lit?`<circle cx="${x}" cy="${y-142}" r="7" fill="#fff6c8"/>`:''}<path d="M${x-20} ${y-158} L${x} ${y-176} L${x+20} ${y-158}Z" ${k('metal2')}/>`;

/* ---------- Marktplatz ---------- */
function markt(o={}){
 let s=sky(o);
 s+=`<path d="M0 262 Q120 205 260 240 T520 232 Q640 180 800 214 V450 H0Z" ${kn('hill2')}/>`;
 s+=`<rect x="712" y="96" width="46" height="142" ${k('stone')}/><path d="M705 100 L735 40 L765 100Z" ${k('roofPurple')}/><rect x="728" y="124" width="14" height="22" rx="7" ${o.night?k('winLit'):k('dark')}/>`;
 if(o.smoke)s+=`<g opacity=".8">${[[760,70,9],[772,52,12],[786,30,15]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#9a99a2"/>`).join('')}</g>`;
 s+=`<path d="M704 304 Q742 272 726 238 L746 238 Q772 276 800 300 V310Z" ${kn('wood3')}/>`;
 s+=`<rect y="300" width="800" height="150" ${kn('cobble')}/>`;
 let cb='';for(let r=0,y=318;y<450;y+=22,r++)for(let x=r%2*20;x<810;x+=40)cb+=`<ellipse cx="${x}" cy="${y}" rx="15" ry="5.5"/>`;s+=`<g ${kn('cobble2')}>${cb}</g>`;
 s+=tree(272,240,.95);
 s+=`<rect x="58" y="70" width="22" height="42" ${k('brick')}/><rect x="25" y="135" width="200" height="190" ${k('wallPink')}/><path d="M10 142 L125 58 L240 142Z" ${k('roofRed')}/>`;
 s+=`<rect x="25" y="135" width="200" height="8" ${k('timber')}/><rect x="25" y="190" width="200" height="8" ${k('timber')}/><rect x="25" y="135" width="8" height="190" ${k('timber')}/><rect x="217" y="135" width="8" height="190" ${k('timber')}/>`;
 s+=`<rect x="44" y="148" width="30" height="36" ${k('winLit')}/>${ln('M59 148 V184 M44 166 H74',2)}<rect x="176" y="148" width="30" height="36" ${k('winLit')}/>${ln('M191 148 V184 M176 166 H206',2)}`;
 s+=`<rect x="83" y="152" width="84" height="28" rx="4" ${k('paper')}/>`+txt(125,171,13,'BÄCKEREI');
 s+=`<rect x="38" y="210" width="114" height="74" ${o.night?k('winLit'):k('glass')}/>${ln('M38 248 H152',2)}`+brezel(58,232,.85)+brezel(95,232,.85)+brezel(132,232,.85)+brezel(76,268,.85)+brezel(114,268,.85);
 const fl=[['red',48],['yellow',66],['purple',84],['red',102],['yellow',120],['purple',138]].filter((x,i)=>!(o.blume&&i===3));
 s+=`<rect x="34" y="286" width="122" height="14" ${k('wood2')}/>`+fl.map(([c,x])=>`<circle cx="${x}" cy="281" r="7" ${k(c)}/><circle cx="${x}" cy="281" r="2.5" ${kn('yellow')}/>`).join('');
 s+=`<rect x="166" y="218" width="46" height="107" ${k('door')}/><rect x="174" y="226" width="30" height="24" ${o.night?k('winLit'):k('glass')}/><circle cx="203" cy="276" r="3.5" ${k('brass')}/>`;
 if(!o.night)s+=pigeon(200,104,-1);
 s+=`<rect x="388" y="240" width="24" height="96" ${k('stone')}/><ellipse cx="400" cy="244" rx="34" ry="9" ${k('stone')}/>${o.dry?'':tl('M400 238 Q368 232 366 270 M400 238 Q432 232 434 270',o.frozen?'glass':'water',4)}`;
 s+=`<path d="M315 335 L319 378 Q400 397 481 378 L485 335Z" ${k('stone2')}/><ellipse cx="400" cy="335" rx="85" ry="18" ${k('stone')}/><ellipse cx="400" cy="336" rx="73" ry="12" ${kn(o.dry?'stone3':o.frozen?'glass':'water')}/>`;
 if(o.glitter)s+=`<path class="glit" d="M430 333 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3z" fill="#fff"/>`;
 s+=`<rect x="530" y="150" width="150" height="175" ${k('wallBlue')}/><path d="M515 156 L605 76 L695 156Z" ${k('roofBlue')}/><rect x="530" y="150" width="150" height="8" ${k('timber')}/><rect x="530" y="150" width="8" height="175" ${k('timber')}/><rect x="672" y="150" width="8" height="175" ${k('timber')}/><rect x="530" y="210" width="150" height="8" ${k('timber')}/>`;
 s+=`<rect x="546" y="164" width="118" height="38" rx="5" ${k('paper')}/>`+gear(561,183,8)+gear(649,183,8)+txt(605,188,12,'LINSNER');
 s+=`<rect x="545" y="226" width="56" height="48" ${o.night?k('winLit'):k('glass')}/><circle cx="563" cy="250" r="8" fill="none" stroke="#2a2630" stroke-width="3"/><circle cx="583" cy="250" r="8" fill="none" stroke="#2a2630" stroke-width="3"/>${ln('M571 249 Q573 246 575 249',3)}`;
 s+=`<rect x="614" y="232" width="46" height="93" ${k('doorGreen')}/><circle cx="622" cy="282" r="3.5" ${k('brass')}/>`;
 s+=bunting();
 if(o.holz)s+=[[712,402],[736,402],[760,402],[724,382],[748,382],[736,362]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11.5" ${k('wood')}/><circle cx="${x}" cy="${y}" r="4.5" ${k('wood3')}/>`).join('');
 if(o.lamp)s+=streetLamp(700,346,o.lamp.lit,o.lamp.docht);
 if(o.hofSign)s+=`<rect x="742" y="356" width="8" height="70" ${k('wood2')}/><path d="M700 360 H780 L792 372 L780 384 H700Z" ${k('wood3')}/>`+txt(744,377,11,'MOOSHOF');
 s+=`<rect x="34" y="348" width="130" height="8" rx="2" ${k('wood2')}/><rect x="34" y="370" width="130" height="10" rx="2" ${k('wood2')}/><rect x="44" y="378" width="8" height="26" ${k('metal2')}/><rect x="146" y="378" width="8" height="26" ${k('metal2')}/>`;
 if(!o.night)s+=`<rect x="72" y="358" width="50" height="13" transform="rotate(-6 97 364)" ${k('paper')}/>${ln('M78 362 H112 M80 367 H104',1.5)}`;
 if(!o.night)s+=pigeon(300,404,1)+pigeon(522,420,-1);
 if(o.gertrud)s+=gans(650,448,false,false,.62,o.gertrud.zeiger?`${thick('M58 -116 L96 -132','brass',4)}`:'');
 return s;
}

/* ---------- Bäckerei ---------- */
function baeckerei(o={}){let s=`<rect width="800" height="310" ${kn('wallCream')}/><rect width="800" height="22" ${k('wood2')}/>`;
 for(let y=310,r=0;y<450;y+=35,r++)for(let x=0;x<800;x+=50)s+=`<rect x="${x}" y="${y}" width="50" height="35" ${kn((x/50+r)%2?'tile':'tile2')}/>`;
 s+=o.night?`<rect x="300" y="44" width="124" height="92" ${k('nightSky')}/><circle cx="392" cy="74" r="12" ${kn('moon')}/>`:`<rect x="300" y="44" width="124" height="92" ${k('sky')}/>`+cloud(345,90,.5);
 s+=`${ln('M362 44 V136 M300 90 H424',4)}<rect x="300" y="44" width="124" height="92" fill="none" ${OL} stroke-width="5"/>`;
 s+=`<rect x="130" y="0" width="40" height="70" ${k('brick2')}/><path d="M30 330 V122 Q150 38 270 122 V330Z" ${k('brick')}/>`;
 let bl='';for(let y=142;y<330;y+=24)bl+=`M${y<150?70:34} ${y} H${y<150?230:266} `;s+=`<path d="${bl}" class="t-brick2" stroke-width="2.5"/>`;
 s+=`<path d="M88 330 V252 Q150 190 212 252 V330Z" ${k('dark')}/>`;
 if(o.ofenAn)s+=`<rect x="104" y="312" width="92" height="12" rx="6" ${k('wood2')}/><path class="flick k-fireOr" d="M110 316 Q118 270 132 292 Q140 240 152 284 Q164 250 172 292 Q182 268 190 316Z"/><path class="flick k-fireYe" d="M126 316 Q134 286 144 300 Q152 274 160 300 Q168 288 174 316Z"/>`;
 s+=`<rect x="470" y="78" width="150" height="10" ${k('wood2')}/><rect x="470" y="148" width="150" height="10" ${k('wood2')}/>`+[[498,66],[545,66],[592,66],[505,136],[560,136]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="20" ry="12" ${k('brezel')}/>${ln(`M${x-8} ${y-5} l5 7 M${x} ${y-6} l5 7 M${x+8} ${y-5} l4 6`,1.8)}`).join('');
 s+=`<path d="M402 290 Q380 250 386 214 L484 214 Q492 250 470 290Z" ${k('dress')}/><path d="M406 214 Q435 206 464 214 L472 280 L398 280Z" ${k('apron')}/>`;
 s+=`<g transform="translate(435 165)">${mehHead(o.happy)}</g>`;
 s+=`<rect x="290" y="280" width="290" height="112" ${k('wood')}/><rect x="280" y="266" width="310" height="18" rx="4" ${k('wood3')}/><rect x="310" y="300" width="70" height="72" rx="6" ${k('wood2')}/><rect x="400" y="300" width="70" height="72" rx="6" ${k('wood2')}/><rect x="490" y="300" width="70" height="72" rx="6" ${k('wood2')}/>`;
 s+=`<circle cx="392" cy="262" r="10" ${k('skin')}/><circle cx="478" cy="262" r="10" ${k('skin')}/>`;
 if(o.tray)s+=`<rect x="320" y="256" width="68" height="9" rx="3" ${k('metal')}/>`+brezel(338,247,.75)+brezel(370,247,.75);else s+=`<ellipse cx="350" cy="258" rx="26" ry="11" ${k('brezel')}/>`;
 if(o.becher)s+=`<rect x="512" y="238" width="24" height="28" rx="4" ${k('white')}/>${ln('M518 232 q4 -8 0 -14 M528 232 q4 -8 0 -14',2)}`;
 s+=`<rect x="640" y="250" width="100" height="140" rx="8" ${k('metal')}/><path d="M632 250 Q636 200 690 196 Q744 200 748 250Z" ${k('metal2')}/><rect x="676" y="150" width="28" height="50" ${k('metal')}/><rect x="660" y="140" width="70" height="20" rx="8" ${k('metal')}/>`;
 s+=`<rect x="740" y="296" width="14" height="14" ${k('metal2')}/>`+(o.kurbel?'':`<rect x="750" y="299" width="30" height="8" ${k('metal')}/><rect x="772" y="276" width="11" height="30" rx="5" ${k('red')}/>`);
 s+=`<path d="M196 430 Q190 372 214 360 Q236 350 258 360 Q282 372 276 430Z" ${k('paper')}/>`+txt(236,405,15,'MEHL');
 return s}

/* ---------- Werkstatt ---------- */
const amalieHead=()=>`<circle cx="0" cy="-36" r="16" ${k('ahair')}/><circle r="30" ${k('skin')}/><path d="M-30 -4 Q-30 -32 0 -32 Q30 -32 30 -4 Q22 -22 0 -22 Q-22 -22 -30 -4Z" ${k('ahair')}/><rect x="-26" y="-22" width="52" height="10" rx="5" ${k('dark')}/><circle cx="-12" cy="-17" r="7" ${k('glass')}/><circle cx="12" cy="-17" r="7" ${k('glass')}/><circle cx="-15" cy="8" r="5" ${kn('cheek')} opacity=".7"/><circle cx="15" cy="8" r="5" ${kn('cheek')} opacity=".7"/><circle cx="-10" cy="0" r="3" fill="#2a2630"/><circle cx="10" cy="0" r="3" fill="#2a2630"/>${ln('M-8 13 Q0 20 8 13',2.6)}`;
function werkstatt(o={}){let s=`<rect width="800" height="320" ${kn('wood3')}/>`;let p='';for(let x=50;x<800;x+=50)p+=`M${x} 0 V320 `;s+=`<path d="${p}" class="t-wood2" stroke-width="2"/><rect y="320" width="800" height="130" ${kn('floor')}/>`;
 let fl='';for(let y=345;y<450;y+=28)fl+=`M0 ${y} H800 `;s+=`<path d="${fl}" class="t-wood2" stroke-width="2"/>`;
 s+=`<rect x="30" y="120" width="250" height="12" ${k('wood2')}/>${ln('M50 132 L60 150 M260 132 L250 150',4)}<rect x="44" y="84" width="34" height="36" rx="4" ${k('glass')}/><rect x="86" y="96" width="26" height="24" rx="4" ${k('glass')}/><rect x="210" y="92" width="52" height="28" ${k('wood')}/>`;
 if(o.knopf)s+=`<rect x="176" y="82" width="28" height="38" rx="5" class="k-glass" fill-opacity=".8" ${OL}/>`+[[184,104,'red'],[195,98,'yellow'],[188,113,'blue'],[198,110,'green']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="4" ${k(c)}/>`).join('');
 if(o.magnet)s+=`<path d="M137 78 v22 a15 15 0 0 0 30 0 v-22 h-9 v22 a6 6 0 0 1 -12 0 v-22 z" ${k('red')}/><rect x="137" y="76" width="9" height="8" ${k('metal')}/><rect x="158" y="76" width="9" height="8" ${k('metal')}/>`;
 s+=`<circle cx="380" cy="92" r="36" ${k('white')}/><circle cx="380" cy="92" r="3" fill="#2a2630"/>${ln('M380 92 V68 M380 92 L396 100',3)}`;
 s+=`<rect x="456" y="40" width="44" height="160" rx="8" ${k('wood2')}/><circle cx="478" cy="74" r="16" ${k('paper')}/>${ln('M478 74 V64 M478 74 L486 78',2)}${ln('M478 100 V170',2)}<circle cx="478" cy="172" r="9" ${k('brass')}/>`;
 if(o.hammer)s+=`<rect x="690" y="70" width="90" height="60" rx="6" ${k('wood2')}/><rect x="704" y="96" width="62" height="9" rx="3" ${k('wood3')}/><rect x="748" y="82" width="22" height="36" rx="3" ${k('metal2')}/>`;
 if(o.stab)s+=`<rect x="722" y="40" width="8" height="300" rx="3" ${k('wood2')}/><path d="M714 40 h24 v-8 a12 12 0 0 0 -24 0z" ${k('brass')}/>`;
 s+=`<rect x="290" y="232" width="8" height="34" ${k('metal2')}/><circle cx="294" cy="214" r="24" class="k-glass" fill-opacity=".7" stroke="#4b4f58" stroke-width="5"/><rect x="200" y="252" width="44" height="10" rx="3" ${k('metal')}/><rect x="236" y="246" width="16" height="20" rx="3" ${k('wood2')}/>`;
 if(o.kerze)s+=`<rect x="440" y="228" width="14" height="36" rx="3" ${k('white')}/><path class="flick k-fireYe" d="M447 228 q-7 -10 0 -22 q7 12 0 22z"/>`;
 if(o.uhr)s+=`<circle cx="400" cy="250" r="14" ${k('brass')}/><circle cx="400" cy="250" r="9" ${k('paper')}/>${o.uhr==='heil'?ln('M400 250 V243 M400 250 L405 253',2):''}<rect x="396" y="232" width="8" height="6" ${k('brass')}/>`;
 if(o.laterne)s+=`<g transform="translate(360 196) scale(1.15)">${funzelSVG({blank:o.laterne==='blank',off:o.laterne==='blank',happy:o.laterne==='lit',dim:false,sad:o.laterne!=='lit'})}</g>${o.laterne==='lit'?'<circle cx="395" cy="232" r="46" fill="#ffd46b" opacity=".22"/>':''}`;
 s+=`<rect x="170" y="262" width="330" height="22" rx="3" ${k('wood2')}/><rect x="186" y="284" width="298" height="62" ${k('wood')}/><rect x="190" y="346" width="16" height="70" ${k('wood2')}/><rect x="464" y="346" width="16" height="70" ${k('wood2')}/>`;
 if(o.schubOffen){s+=`<rect x="212" y="300" width="118" height="46" ${k('wood3')}/><rect x="218" y="306" width="106" height="20" ${k('dark')}/>`;if(o.schnur)s+=`<ellipse cx="270" cy="314" rx="22" ry="7" fill="none" stroke="#2a2630" stroke-width="6"/><ellipse cx="270" cy="314" rx="22" ry="7" fill="none" class="t-wood3" stroke-width="3.5"/>`}
 else s+=`<rect x="222" y="296" width="100" height="38" rx="3" ${k('wood3')}/><rect x="262" y="310" width="20" height="8" rx="3" ${k('brass')}/>`;
 const coat=o.person==='amalie'?'amalie':'linsCoat';
 if(o.person){s+=`<path d="M566 240 Q610 222 654 240 L672 418 L548 418Z" ${k(coat)}/>`;
  if(o.person==='amalie')s+=`<path d="M582 250 Q610 242 638 250 L648 410 L572 410Z" ${k('shirt')}/>`;else s+=`${ln('M610 238 V418',2)}${[270,302,334].map(y=>`<circle cx="619" cy="${y}" r="4" ${k('brass')}/>`).join('')}`;
  s+=`${thick('M570 252 Q546 300 560 342',coat,15)}${thick('M650 252 Q674 300 660 342',coat,15)}<circle cx="560" cy="346" r="10" ${k('skin')}/><circle cx="660" cy="346" r="10" ${k('skin')}/><ellipse cx="584" cy="422" rx="20" ry="8" ${k('dark')}/><ellipse cx="636" cy="422" rx="20" ry="8" ${k('dark')}/>`;
  s+=`<g transform="translate(610 190)">${o.person==='amalie'?amalieHead():linsHead(o.sees,o.cap)}</g>`}
 return s}

/* ---------- Turmtor ---------- */
function turmtor(o={}){let s=(o.night?`<rect width="800" height="450" ${kn('nightSky')}/>${stars(30,3)}<circle cx="150" cy="70" r="24" ${kn('moon')}/>`:`<rect width="800" height="450" ${kn('sky')}/>`+cloud(140,70,.9))+`<path d="M0 300 Q200 260 400 290 T800 280 V450 H0Z" ${kn('hill2')}/><rect y="370" width="800" height="80" ${kn('hill')}/>`;
 s+=`<rect x="280" y="-10" width="340" height="392" ${k('stone')}/>`;let b='';for(let y=20,r=0;y<380;y+=34,r++){b+=`M280 ${y} H620 `;for(let x=280+(r%2)*35;x<620;x+=70)b+=`M${x} ${y} V${y+34} `}s+=`<path d="${b}" class="t-stone2" stroke-width="2"/>`;
 s+=`<rect x="610" y="36" width="80" height="22" ${k('metal2')}/><rect x="686" y="26" width="22" height="42" rx="4" ${k('metal')}/>`;
 if(o.smoke)s+=`<g opacity=".85">${[[722,40,16],[748,26,22],[784,12,28]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#a3a2ab"/>`).join('')}</g>`;
 s+=o.torOffen?`<path d="M385 382 V232 Q460 160 535 232 V382Z" ${k('dark')}/><path d="M385 382 V232 Q400 214 418 202 V382Z" ${k('wood2')}/>`:`<path d="M385 382 V232 Q460 160 535 232 V382Z" ${k('wood2')}/>${ln('M422 196 V382 M460 186 V382 M498 196 V382',2)}<rect x="385" y="250" width="150" height="10" ${k('metal2')}/><rect x="385" y="336" width="150" height="10" ${k('metal2')}/>${thick('M450 294 a10 10 0 0 1 20 0 v8','metal',4)}<rect x="444" y="300" width="32" height="28" rx="5" ${k('metal')}/><circle cx="460" cy="312" r="3" fill="#2a2630"/>${ln('M460 312 V320',2.5)}`;
 if(o.night)s+=`<rect x="452" y="128" width="16" height="22" rx="3" ${k('winLit')}/><path d="M446 128 L460 116 L474 128Z" ${k('metal2')}/>`;
 s+=`<rect x="124" y="262" width="10" height="120" ${k('wood2')}/><rect x="66" y="246" width="128" height="64" rx="4" ${k('paper')}/>`+(o.schild2?txt(130,272,13,'WILLKOMMEN!','green')+txt(130,290,12,'– Graf G.','ink',400):txt(130,270,14,'BETRETEN','red')+txt(130,286,14,'VERBOTEN!','red')+txt(130,302,11,'– Graf G.','ink',400));
 s+=bush(240,380,1)+bush(760,392,.9);
 s+=gans(672,400,o.gansSchlaeft,o.key);
 return s}

/* ---------- Turmspitze ---------- */
function turmspitze(o={}){let s=`<rect width="800" height="450" ${kn('stone')}/>`;let b='';for(let y=30,r=0;y<370;y+=40,r++){b+=`M0 ${y} H800 `;for(let x=(r%2)*45;x<800;x+=90)b+=`M${x} ${y} V${y+40} `}s+=`<path d="${b}" class="t-stone2" stroke-width="2"/><rect y="370" width="800" height="80" ${k('wood2')}/>`;
 const nt=o.night;
 s+=`<clipPath id="win"><circle cx="250" cy="190" r="112"/></clipPath><g clip-path="url(#win)"><rect x="130" y="70" width="240" height="240" ${kn(nt?'nightSky':'sky')}/>${nt?`<circle cx="310" cy="120" r="14" ${kn('moon')}/>`:`<circle cx="310" cy="120" r="18" ${kn('sun')}/>`}<path d="M130 230 Q200 200 260 222 T370 215 V320 H130Z" ${kn('hill2')}/>`;
 [[160,236,'roofRed','wallPink'],[205,244,'roofBlue','wallBlue'],[255,232,'roofPurple','wallCream'],[300,246,'roofRed','wallCream'],[340,238,'roofBlue','wallPink']].forEach(([x,y,r,w])=>{s+=`<rect x="${x-14}" y="${y}" width="28" height="30" ${k(w)}/><path d="M${x-19} ${y+2} L${x} ${y-18} L${x+19} ${y+2}Z" ${k(r)}/>${nt?`<rect x="${x-5}" y="${y+10}" width="10" height="10" ${kn('winLit')}/>`:''}`});
 s+=`<rect x="130" y="276" width="240" height="40" ${kn('hill')}/></g><circle cx="250" cy="190" r="112" fill="none" stroke="#2a2630" stroke-width="16"/><circle cx="250" cy="190" r="112" fill="none" class="t-stone2" stroke-width="11"/>${thick('M250 78 V302 M138 190 H362','stone2',5)}`;
 if(o.kasimir)s+=`<g transform="translate(250 300) scale(.8)">${rooster(o.kraeht)}</g>`;
 s+=`<g transform="translate(110 330)">${ln('M0 0 L-30 50 M0 0 L30 50 M0 0 V52',4)}<rect x="-46" y="-26" width="90" height="20" rx="8" transform="rotate(-20)" ${k('brass')}/></g>`;
 s+=`<rect x="664" y="270" width="96" height="104" rx="8" ${k('metal')}/><ellipse cx="712" cy="268" rx="28" ry="12" ${k('red')}/>`+txt(712,320,12,'NEUSTART');
 s+=`<path d="M522 210 Q560 194 598 210 L640 428 L480 428Z" ${k(o.cap?'blue':'grafCoat')}/><path d="M522 212 L560 248 L598 212 L604 186 L560 206 L516 186Z" ${k(o.cap?'blue':'grafCoat')}/>`;
 const cc=o.cap?'blue':'grafCoat';
 s+=o.ende?`${thick('M528 228 Q500 290 520 330',cc,14)}${thick('M592 228 Q630 260 640 210',cc,14)}<circle cx="520" cy="334" r="9" ${k('skin')}/><circle cx="642" cy="204" r="9" ${k('skin')}/>`:`${thick('M528 228 Q506 260 540 196',cc,14)}<path d="M538 184 l26 -6 l4 22 l-26 6z" ${k('white')}/>${thick('M592 228 Q614 290 600 330',cc,14)}<circle cx="600" cy="334" r="9" ${k('skin')}/>`;
 s+=`<g transform="translate(560 150)">${grafHead(o.ende,o.cap)}</g>`;
 if(o.sneeze)s+=`<text class="atch k-red" x="612" y="108">HATSCHI!</text>`;
 if(o.sparkle)s+=[[470,90,'red'],[650,80,'yellow'],[690,150,'blue'],[440,160,'purple'],[620,40,'green']].map(([x,y,c])=>`<path d="M${x} ${y-9} L${x+3} ${y-3} L${x+9} ${y} L${x+3} ${y+3} L${x} ${y+9} L${x-3} ${y+3} L${x-9} ${y} L${x-3} ${y-3}Z" class="k-${c} glit"/>`).join('');
 return s}

/* ---------- Hahn (Teil 2, auch Turm) ---------- */
function rooster(open){return `${tl('M-6 0 V22 M8 0 V22','beak',4)}${tl('M-6 22 l-8 4 M-6 22 l6 4 M8 22 l-6 4 M8 22 l8 4','beak',3)}<path d="M-30 -20 Q-60 -70 -44 -86 Q-36 -60 -26 -48 Q-40 -84 -22 -92 Q-20 -64 -16 -46Z" ${k('tail')}/><ellipse cx="0" cy="-18" rx="30" ry="24" ${k('rooster')}/>${ln('M-14 -22 Q0 -8 14 -20',2)}<path d="M14 -34 Q22 -62 30 -66 Q40 -60 36 -40Z" ${k('rooster')}/><circle cx="30" cy="-66" r="13" ${k('rooster')}/><path d="M22 -78 q3 -10 8 -4 q4 -10 8 -2 q6 -6 6 4 q-10 4 -22 2z" ${k('red')}/><path d="M${open?'40 -70 L56 -74 L44 -66 L56 -58 L40 -62':'40 -68 L54 -64 L40 -60'}Z" ${k('beak')}/><path d="M36 -58 q4 10 -2 12 q-4 -6 2 -12z" ${k('red')}/><circle cx="32" cy="-69" r="2.4" fill="#2a2630"/>`}

return {markt,baeckerei,werkstatt,turmtor,turmspitze,rooster,amalieHead,streetLamp,sky};
})();
