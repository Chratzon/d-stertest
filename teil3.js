/* Teil 3 – Funzel und der Spiegeljahrmarkt */
'use strict';
(()=>{
const {S,k,kn,ln,tl,thick,txt,OL,cloud,stars,render,go,give,drop,has,talk,F,N,save,sfx,flash,showEnd}=FZ;
const f=()=>S.f;

/* ---------- Figuren ---------- */
const star=(x,y,r=5,c='yellow')=>`<path d="M${x} ${y-r} L${x+r*.3} ${y-r*.3} L${x+r} ${y} L${x+r*.3} ${y+r*.3} L${x} ${y+r} L${x-r*.3} ${y+r*.3} L${x-r} ${y} L${x-r*.3} ${y-r*.3}Z" ${kn(c)}/>`;
const fabHead=(happy)=>`<path d="M-30 -14 L0 -96 L30 -14Z" ${k('robe')}/>${star(-6,-50,6)}${star(10,-30,4)}<circle cx="0" cy="-96" r="6" ${k('yellow')}/><rect x="-36" y="-20" width="72" height="12" rx="6" ${k('robe')}/><circle r="28" ${k('skin')}/>${ln('M-20 -12 q8 -6 14 0 M6 -12 q8 -6 14 0',5).replace(/#2a2630/,'#eeeeee')}<circle cx="-10" cy="-2" r="3" fill="#2a2630"/><circle cx="10" cy="-2" r="3" fill="#2a2630"/><path d="M-26 10 Q-30 60 0 74 Q30 60 26 10 Q14 22 0 18 Q-14 22 -26 10Z" ${k('grayhair')}/><ellipse cx="0" cy="8" rx="7" ry="6" ${k('skin')}/>${ln(happy?'M-8 22 Q0 28 8 22':'M-8 26 Q0 21 8 26',2.5)}`;
const fabulon=(x,y,happy)=>`<g transform="translate(${x} ${y})"><path d="M-44 40 Q0 20 44 40 L64 230 L-64 230Z" ${k('robe')}/>${star(-30,110,7)}${star(20,150,6)}${star(-10,190,8)}${star(36,80,5)}${thick(happy?'M-40 50 Q-80 0 -70 -40':'M-40 50 Q-70 100 -56 140','robe',15)}${thick('M40 50 Q70 100 56 140','robe',15)}<circle cx="${happy?-70:-56}" cy="${happy?-44:144}" r="10" ${k('skin')}/><circle cx="56" cy="144" r="10" ${k('skin')}/><g>${fabHead(happy)}</g></g>`;
const lotteHead=()=>`${[[-28,-10],[28,-10],[-20,-28],[0,-34],[20,-28],[-32,8],[32,8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" ${k('hair')}/>`).join('')}<circle r="28" ${k('skin')}/><circle cx="-14" cy="8" r="5" ${kn('cheek')} opacity=".8"/><circle cx="14" cy="8" r="5" ${kn('cheek')} opacity=".8"/><circle cx="-10" cy="-2" r="3" fill="#2a2630"/><circle cx="10" cy="-2" r="3" fill="#2a2630"/>${ln('M-9 12 Q0 20 9 12',2.6)}<circle cx="0" cy="-30" r="7" ${k('red')}/>`;
const oleHead=()=>`<circle r="26" ${k('skin')}/><path d="M-28 -6 Q-26 -32 0 -32 Q26 -32 28 -6Z" ${k('ole')}/><rect x="-6" y="-12" width="44" height="8" rx="4" ${k('ole')}/><path d="M-22 6 Q-24 34 0 36 Q24 34 22 6 Q12 14 0 12 Q-12 14 -22 6Z" ${k('hair')}/><circle cx="-9" cy="-2" r="3" fill="#2a2630"/><circle cx="9" cy="-2" r="3" fill="#2a2630"/><ellipse cx="0" cy="7" rx="5" ry="4" ${k('skin')}/>`;
const muemmel=(happy)=>`<ellipse cx="0" cy="14" rx="20" ry="16" ${k('rabbit')}/><circle cx="18" cy="18" r="6" ${k('rabbit')}/><ellipse cx="-8" cy="-34" rx="7" ry="20" transform="rotate(-12 -8 -34)" ${k('rabbit')}/><ellipse cx="-8" cy="-32" rx="3.5" ry="14" transform="rotate(-12 -8 -32)" ${kn('ear')}/><ellipse cx="8" cy="-34" rx="7" ry="20" transform="rotate(12 8 -34)" ${k('rabbit')}/><ellipse cx="8" cy="-32" rx="3.5" ry="14" transform="rotate(12 8 -32)" ${kn('ear')}/><circle cx="0" cy="-8" r="16" ${k('rabbit')}/><circle cx="-6" cy="-10" r="2.6" fill="#2a2630"/><circle cx="6" cy="-10" r="2.6" fill="#2a2630"/><circle cx="0" cy="-3" r="2.6" ${kn('pink')}/>${ln(happy?'M-4 1 Q0 5 4 1':'M-4 3 Q0 0 4 3',1.8)}`;

/* ---------- Riesenrad ---------- */
const GC=['red','yellow','blue','green','orange','purple','pink','blue'];
function wheel(o){const cx=220,cy=200,R=148;let s=`${thick(`M${cx} ${cy} L130 400 M${cx} ${cy} L310 400`,'metal2',7)}`;
 const run=o.run,base=o.mirror?(o.unten?90:-90):-90;
 let sp='';for(let i=0;i<8;i++){const a=i*45*Math.PI/180;sp+=`M${cx} ${cy} L${(cx+R*Math.cos(a)).toFixed(1)} ${(cy+R*Math.sin(a)).toFixed(1)} `}
 let g='';for(let i=0;i<8;i++){const ang=base+i*45,a=ang*Math.PI/180,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);
  const cab=`${ln('M0 0 V10',2.5)}<rect x="-17" y="10" width="34" height="26" rx="6" ${k('white')}/><path d="M-20 12 Q0 -2 20 12Z" ${k(GC[i])}/>${o.mirror&&i===0&&!o.muemmelWeg?`<g transform="translate(0 20) scale(.42)">${muemmel(false)}</g>`:''}`;
  g+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${run?`<g><animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="16s" repeatCount="indefinite"/>${cab}</g>`:cab}</g>`}
 const inner=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#2a2630" stroke-width="10"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" class="t-white" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="${R*.6}" fill="none" class="t-pink" stroke-width="3"/><path d="${sp}" class="t-white" stroke-width="3"/>${g}`;
 s+=run?`<g><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="16s" repeatCount="indefinite"/>${inner}</g>`:inner;
 s+=`<circle cx="${cx}" cy="${cy}" r="12" ${k('metal2')}/>`;return s}

/* ---------- Szenen-Bilder ---------- */
function jahrmarkt(m,o=f()){let s=`<rect width="800" height="450" ${kn('sky')}/>`+cloud(470,60,.9)+cloud(720,90,.6)+`<path d="M0 300 Q200 260 420 290 T800 270 V450 H0Z" ${kn('hill2')}/><rect y="360" width="800" height="90" ${kn('hill')}/><path d="M0 410 Q400 380 800 410 V450 H0Z" ${kn('wood3')}/>`;
 s+=wheel({mirror:m,run:!m&&o.rad,unten:o.rad,muemmelWeg:o.muemmel});
 s+=`<path d="M186 404 h70 v-10 h-14 v-10 h-14 v-10 h-14 v30z" ${k('wood2')}/>`;
 if(!m&&!o.muenze)s+=`<circle cx="232" cy="414" r="6" ${k('brass')}/><path class="glit" d="M244 404 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2z" fill="#fff"/>`;
 // Kassenhäuschen
 s+=`<rect x="380" y="290" width="90" height="110" ${k('wallBlue')}/><path d="M370 292 L425 258 L480 292Z" ${k('roofBlue')}/><rect x="392" y="306" width="66" height="44" ${k('dark')}/>`;
 if(!m)s+=`<g transform="translate(425 346) scale(.75)">${oleHead()}</g>`;else s+=`<text x="425" y="333" text-anchor="middle" font-size="11" font-weight="700" font-family="Fredoka,sans-serif" fill="#ddd">ZU</text>`;
 s+=`<rect x="392" y="350" width="66" height="10" ${k('wood3')}/>`+txt(425,383,12,'RIESENRAD','white');
 s+=`<rect x="474" y="310" width="26" height="34" rx="3" ${k('metal')}/>${(m&&!o.sicherung)?`<rect x="481" y="318" width="12" height="18" rx="3" ${k('yellow')}/><circle cx="487" cy="327" r="10" fill="#ffe45a" opacity=".4"/>`:(!m&&o.strom)?`<rect x="481" y="318" width="12" height="18" rx="3" ${k('yellow')}/>`:`<rect x="481" y="318" width="12" height="18" rx="3" ${k('dark')}/>`}`;
 s+=(m?!o.hebelgriff:o.griff)?`<rect x="370" y="380" width="8" height="30" ${k('metal2')}/><circle cx="374" cy="378" r="7" ${k('red')}/>`:`<rect x="370" y="396" width="8" height="14" ${k('metal2')}/>`;
 // Losbude
 s+=`<rect x="510" y="270" width="110" height="130" ${k('wood')}/><path d="M500 272 h130 v-30 h-130z" ${k('tent2')}/>${[0,1,2,3,4].map(i=>`<rect x="${500+i*26}" y="242" width="13" height="30" ${kn('tent')}/>`).join('')}<path d="M500 272 ${[0,1,2,3,4].map(i=>`q6.5 12 13 0 q6.5 12 13 0`).join(' ')}" ${k('tent2')}/>`;
 s+=`<rect x="522" y="290" width="86" height="56" ${k('dark')}/>`+(m?'':`<g transform="translate(565 340) scale(.62)">${lotteHead()}</g>`)+`<rect x="514" y="346" width="102" height="12" ${k('wood3')}/>`+txt(565,384,13,'LOSE','red');
 // Zauberzelt
 s+=`<path d="M630 400 L660 230 L710 150 L760 230 L790 400Z" ${k('tent2')}/>${[0,1,2].map(i=>`<path d="M710 150 L${650+i*44} 400 L${672+i*44} 400Z" ${kn('robe')}/>`).join('')}<path d="M630 400 L660 230 L710 150 L760 230 L790 400Z" fill="none" ${OL}/><path d="M690 400 Q710 320 730 400Z" ${k('dark')}/>${ln('M710 150 V118',3)}<path d="M710 118 l24 8 l-24 8z" ${k('yellow')}/>`;
 s+=`<rect x="664" y="244" width="92" height="26" rx="5" ${k('paper')}/>`+txt(710,262,13,'FABULON','robe');
 // Wimpel & Ballons
 s+=ln('M0 40 Q200 90 380 50',2)+[30,80,130,180,230,280,330].map((x,i)=>{const y=40+(x/380)*10+Math.sin(x/380*Math.PI)*36;return `<path d="M${x-8} ${y} h16 l-8 16z" ${k(GC[i])}/>`}).join('');
 s+=[[455,180,'red'],[475,170,'blue'],[465,150,'yellow']].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="13" ry="16" ${k(c)}/>${ln(`M${x} ${y+16} Q${x+4} ${y+60} 470 260`,1.5)}`).join('');
 if(m)s+=`<rect width="800" height="450" fill="#b89cff" opacity=".1"/>`;
 return s}
function zelt(m){const o=f();let s=`<rect width="800" height="450" ${kn('velvet')}/>`+stars(28,21)+`<path d="M0 0 Q200 90 400 0 Q600 90 800 0" ${kn('robe')}/>`;
 s+=`<rect y="350" width="800" height="100" ${kn('wood2')}/><rect x="40" y="330" width="420" height="24" ${k('wood3')}/>`;
 // Spiegel
 s+=`<rect x="520" y="60" width="200" height="300" rx="90" ${k('brass')}/><rect x="538" y="78" width="164" height="264" rx="76" ${o.offen?k('purple'):k('glass')}/>`;
 if(o.offen)s+=`<g opacity=".6"><circle cx="620" cy="210" r="50" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="20 14"><animateTransform attributeName="transform" type="rotate" from="0 620 210" to="360 620 210" dur="6s" repeatCount="indefinite"/></circle><circle cx="620" cy="210" r="90" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="30 20"><animateTransform attributeName="transform" type="rotate" from="360 620 210" to="0 620 210" dur="9s" repeatCount="indefinite"/></circle></g>`;
 else s+=`<path d="M570 110 Q600 96 620 104 M566 140 L600 120" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
 s+=`<rect x="590" y="344" width="60" height="40" ${k('brass')}/><g transform="translate(620 372) scale(-1 1)">${txt(0,0,15,'RÜBENMUS','ink')}</g>`;
 // Tisch mit Hut & Stab
 s+=`<rect x="300" y="270" width="160" height="14" rx="4" ${k('robe')}/><path d="M310 284 L300 350 M450 284 L460 350" stroke="#2a2630" stroke-width="6"/>`;
 s+=`<rect x="352" y="214" width="56" height="54" rx="4" ${k('grafHat')}/><rect x="340" y="262" width="80" height="10" rx="5" ${k('grafHat')}/><rect x="352" y="246" width="56" height="8" ${kn('red')}/>`;
 if(!o.karotte&&!m)s+=`<path d="M372 216 L380 186 L388 216Z" ${k('carrot')}/><path d="M380 186 q-8 -12 -2 -16 q4 8 2 16 q4 -12 10 -12 q-2 8 -10 12" ${k('leaf')}/>`;
 if(!o.zauberstab&&!m)s+=`<g transform="rotate(-12 440 262)"><rect x="410" y="256" width="58" height="8" rx="3" ${k('dark')}/><rect x="460" y="256" width="10" height="8" ${k('white')}/></g>`;
 if(!m)s+=fabulon(180,110,o.ende);
 s+=`<rect x="40" y="70" width="8" height="270" ${k('brass')}/><circle cx="44" cy="66" r="10" ${k('yellow')}/>`;
 if(m)s+=`<rect width="800" height="450" fill="#b89cff" opacity=".1"/>`;
 return s}
function losbude(){const o=f();let s=`<rect width="800" height="450" ${kn('wood3')}/>`;for(let i=0;i<16;i++)s+=`<rect x="${i*50}" y="0" width="25" height="70" ${kn('tent')}/>`;s+=`<rect y="0" width="800" height="70" fill="none" ${OL}/><path d="M0 70 ${Array.from({length:16},()=>'q25 20 50 0').join(' ')}" ${k('tent2')}/>`;
 s+=`<rect x="60" y="110" width="680" height="12" ${k('wood2')}/><rect x="60" y="200" width="680" height="12" ${k('wood2')}/>`;
 // Preise
 s+=`<g transform="translate(110 78)"><circle cx="0" cy="12" r="22" ${k('brezel')}/><circle cx="-16" cy="-8" r="9" ${k('brezel')}/><circle cx="16" cy="-8" r="9" ${k('brezel')}/><circle cx="0" cy="-2" r="16" ${k('brezel')}/><circle cx="-6" cy="-4" r="2.4" fill="#2a2630"/><circle cx="6" cy="-4" r="2.4" fill="#2a2630"/><ellipse cx="0" cy="3" rx="5" ry="4" ${k('wood3')}/></g>`;
 s+=`<g transform="translate(220 82)"><path d="M-10 26 L-6 -6 L6 -6 L10 26Z" ${k('yellow')}/><path d="M-6 -6 Q0 -30 6 -6" ${k('red')}/></g>`;
 s+=`<g transform="translate(320 88)"><circle r="20" ${k('blue')}/>${tl('M-20 0 H20 M0 -20 V20','white',3)}</g>`;
 if(!o.handspiegel)s+=`<g transform="translate(600 76)"><rect x="-4" y="12" width="8" height="24" rx="3" ${k('pink')}/><ellipse cx="0" cy="0" rx="16" ry="20" ${k('pink')}/><ellipse cx="0" cy="0" rx="11" ry="15" ${k('glass')}/><path d="M-5 -8 l4 -4" stroke="#fff" stroke-width="2.5"/></g><rect x="566" y="112" width="68" height="0" />`;
 s+=`<g transform="translate(470 82)">${ln('M-24 20 L20 -10',8)}${tl('M-24 20 L20 -10','orange',5)}<path d="M16 -18 L32 -12 L20 0Z" ${k('yellow')}/></g>`;
 s+=`<g transform="translate(160 170)"><circle r="20" ${k('green')}/><circle r="10" ${k('yellow')}/></g><g transform="translate(680 170)"><rect x="-18" y="-16" width="36" height="30" rx="4" ${k('purple')}/>${ln('M-18 -4 H18 M0 -16 V14',2)}</g>`;
 s+=`<rect x="250" y="140" width="300" height="52" rx="8" ${k('paper')}/>`+txt(400,164,18,'JEDES LOS GEWINNT!','red')+txt(400,184,13,'1 Taler pro Los','ink',500);
 // Lotte
 s+=`<path d="M340 296 Q400 278 460 296 L470 340 L330 340Z" ${k('lotte')}/><path d="M368 296 Q400 288 432 296 L438 340 L362 340Z" ${k('white')}/><g transform="translate(400 258)">${lotteHead()}</g>`;
 s+=`<rect x="80" y="330" width="640" height="120" ${k('wood')}/><rect x="70" y="318" width="660" height="18" rx="4" ${k('wood3')}/>`;
 s+=`<path d="M560 316 Q556 262 580 258 L620 258 Q644 262 640 316Z" class="k-glass" fill-opacity=".7" ${OL}/>`+[[580,300,'red'],[600,292,'yellow'],[620,304,'blue'],[592,280,'green'],[612,282,'pink']].map(([x,y,c])=>`<rect x="${x-7}" y="${y-4}" width="14" height="8" rx="2" transform="rotate(${x%30-15} ${x} ${y})" ${k(c)}/>`).join('');
 return s}

/* ---------- Szenen ---------- */
const scenes={
 jahrmarkt:{
  draw:()=>jahrmarkt(false),
  hs:()=>{const a=[
   {n:'Riesenrad',r:[80,56,280,290],act:()=>F(f().rad?'Das Riesenrad dreht sich! Hui!':'Das Riesenrad steht still. Ganz schön hoch, das Ding.')},
   {n:'Ole am Riesenrad',r:[384,296,84,64],act:oleTalk,use:{sicherung:sicherungEin,hebelgriff:griffEin},no:()=>talk([['ole','Nee, danke. Ich brauch eine Sicherung, sonst nix.']])},
   {n:'Sicherungskasten',r:[470,304,34,46],act:()=>F(f().strom?'Die Spiegel-Sicherung sitzt drin. Strom ist da!':'Im Sicherungskasten steckt eine durchgebrannte, schwarze Sicherung.'),use:{sicherung:sicherungEin}},
   {n:'Starthebel',r:[356,366,36,48],act:()=>F(f().griff?'Der Starthebel mit dem roten Griff. Steht auf „AN“.':'Der Starthebel vom Riesenrad. Der Griff ist abgebrochen – nur ein Stummel ist übrig.'),use:{hebelgriff:griffEin}},
   {n:'Losbude',r:[504,240,124,160],go:'losbude'},
   {n:'Zauberzelt',r:[636,140,154,262],go:'zelt'},
   {n:'Luftballons',r:[438,130,54,70],act:()=>F('Luftballons! Rot, Blau und Gelb – wie die drei Grundfarben aus Kleinbrunn.')}];
   if(!f().muenze)a.push({n:'Glitzern unter der Treppe',r:[214,396,46,34],act:()=>F('Unter der Treppe glitzert eine Münze! Aber sie liegt zu weit drunter – da komm ich mit der Hand nicht hin.'),use:{zauberstab:()=>{f().muenze=1;drop('zauberstab');give('muenze');render();talk([['','Mit dem Zauberstab angelst du die Münze unter der Treppe hervor.'],['funzel','Ein Taler! Und den Zauberstab legen wir Fabulon nachher wieder hin.']])}}});
   return a}},
 losbude:{
  enter:()=>{if(!f().v_l){f().v_l=1;lotteTalk()}},
  draw:losbude,
  hs:()=>{const a=[
   {n:'Lotte',r:[340,206,120,134],act:lotteTalk,use:{muenze:losKaufen},no:()=>talk([['lotte','Hübsch! Aber ein Los kostet einen Taler, Schätzchen.']])},
   {n:'Losglas',r:[552,250,96,70],act:()=>F('Ein Glas voller bunter Lose. Jedes Los gewinnt, steht da!'),use:{muenze:losKaufen}},
   {n:'Preise',r:[70,40,580,170],act:()=>F('Ein Teddy, eine Rakete, ein Ball, eine Tröte … und da hinten ein Handspiegel!')},
   {n:'Zum Jahrmarkt',r:[0,370,140,80],go:'jahrmarkt',arrow:[40,410,'l']}];
   return a}},
 zelt:{
  enter:()=>{if(!f().fab){fabTalk()}},
  draw:()=>zelt(false),
  hs:()=>{const a=[
   {n:'Fabulon',r:[110,0,150,350],act:fabTalk,use:{muemmel:finale,zauberstab:()=>talk([['fabulon','Behalt ihn noch ein bisschen. Zaubern kannst du damit eh nicht – nur ich!']]),karotte:()=>talk([['fabulon','Die ist für Mümmel, nicht für mich!']])},no:()=>talk([['fabulon','Hokus Pokus … nein, damit kann ich nichts anfangen.']])},
   {n:'Zauberspiegel',r:[520,60,200,300],act:spiegel,use:{handspiegel:lesen}},
   {n:'Schrift am Spiegel',r:[586,340,68,48],act:()=>f().wort?F('Da steht RÜBENMUS. Fabulon hat das Zauberwort spiegelverkehrt draufgeschrieben.'):talk([['','Am Spiegelfuß steht etwas, aber alles spiegelverkehrt: „SUMNEBÜR“.'],['funzel','Su-mne-bür? Das ergibt keinen Sinn … Vielleicht muss man es rückwärts lesen. Oder mit einem Spiegel.']]),use:{handspiegel:lesen}},
   {n:'Zum Jahrmarkt',r:[0,370,110,80],go:'jahrmarkt',arrow:[40,410,'l']}];
   if(!f().karotte)a.push({n:'Zylinder',r:[336,180,92,92],act:()=>{if(!f().fab)return F('Fabulons Zauberhut. Da guckt was Oranges raus.');f().karotte=1;give('karotte');render();talk([['fabulon','Ah, du hast die Karotte entdeckt! Für Mümmel hab ich immer eine im Hut. Nimm sie mit!']])}});
   if(!f().zauberstab&&!f().muenze)a.push({n:'Zauberstab',r:[404,240,72,30],act:()=>{if(!f().fab)return F('Lieber nicht, ohne zu fragen.');f().zauberstab=1;give('zauberstab');render();talk([['fabulon','Mein Zauberstab? Nimm ihn ruhig. Zaubern kann damit sowieso nur ich – aber er ist schön lang.']])}});
   return a}},
 zeltM:{mode:'mirror',
  enter:()=>{if(!f().v_zm){f().v_zm=1;talk([['','Plopp! Du purzelst mitten durch den Spiegel.'],['funzel','Huch! Alles ist verkehrt herum. Links ist rechts, und die Farben sind ganz komisch.'],['funzel','Und kein Mensch weit und breit. Nur Spiegelstille.']])}},
  draw:()=>zelt(true),
  hs:()=>[
   {n:'Zauberspiegel (zurück)',r:[520,60,200,300],act:()=>{N('Du springst zurück durch den Spiegel. Plopp!');go('zelt')}},
   {n:'Schrift am Spiegel',r:[586,340,68,48],act:()=>F('Hier drüben kann man es ganz normal lesen: RÜBENMUS!')},
   {n:'Leerer Tisch',r:[300,200,170,80],act:()=>F('Hier drüben liegt kein Hut und kein Zauberstab. Nur ihr Spiegelbild fehlt auch – komisch.')},
   {n:'Zum Spiegel-Jahrmarkt',r:[0,370,110,80],go:'jahrmarktM',arrow:[40,410,'l']}]},
 jahrmarktM:{mode:'mirror',
  enter:()=>{if(!f().v_jm){f().v_jm=1;talk([['funzel','Da! Ganz oben in der Riesenrad-Gondel! Das muss Mümmel sein!'],['muemmel','… *zitter* …'],['funzel','Viel zu hoch. Und das Spiegel-Riesenrad bewegt sich keinen Millimeter.']])}},
  draw:()=>jahrmarkt(true),
  hs:()=>{const a=[
   {n:'Spiegel-Riesenrad',r:[80,56,280,290],act:()=>F(f().rad?'Das Spiegelrad hat sich mitgedreht! Mümmels Gondel ist jetzt ganz unten.':'Das Spiegel-Riesenrad steht still. Hier drüben dreht sich nichts von allein.')},
   {n:'Leeres Kassenhäuschen',r:[384,296,84,64],act:()=>F('Niemand da. Auf dieser Seite gibt es keinen Ole – nur sein Häuschen.')},
   {n:'Hebel',r:[360,364,30,50],act:()=>{const o=f();if(o.hebelgriff)return F('Nur noch der Stummel. Den Griff haben wir.');if(!o.strom&&!o.oleGriff)return F('Der Hebel klemmt. Auf der Spiegelseite bewegt sich nur etwas, wenn es sich drüben bei uns bewegt …');o.hebelgriff=1;give('hebelgriff');render();sfx('get');talk([['','Der Hebel klemmt zwar – aber der rote Griff lässt sich abschrauben. Dreh, dreh … ab!'],['funzel','Ein Spiegel-Griff für Oles Starthebel. Hier drüben vermisst ihn keiner.']])}},
   {n:'Zum Spiegelzelt',r:[636,140,154,262],go:'zeltM'}];
   if(!f().sicherung)a.push({n:'Sicherungskasten',r:[470,304,34,46],act:()=>{f().sicherung=1;give('sicherung');render();talk([['','Im Spiegel-Sicherungskasten leuchtet eine nagelneue Sicherung. Du nimmst sie heraus.'],['funzel','Hier drüben braucht die doch eh keiner.']])}});
   if(!f().muemmel){const top=!f().rad;a.push({n:'Mümmel',c:top?[220,72,34]:[220,370,34],act:()=>{if(top)return F('Mümmel zittert ganz oben in der Gondel. Viel zu hoch, da kommen wir nicht hin!');talk([['muemmel','… *schnupper* …'],['funzel','Er traut sich nicht raus. Vielleicht mit etwas Leckerem?']])},use:{karotte:()=>{if(top)return F('So hoch kann ich nicht werfen.');drop('karotte');f().muemmel=1;give('muemmel');render();sfx('magic');talk([['muemmel','*Schnupper* … *knabber knabber* …'],['','Mümmel hoppelt aus der Gondel und kuschelt sich in deine Arme.'],['funzel','Hab ich dich! Jetzt aber schnell zurück zu Fabulon.']])}}})}
   return a}}
};

function fabTalk(){
 if(f().ende)return talk([['fabulon','Hokus Pokus Rübenmus! Ihr seid die besten Assistenten, die ich je hatte!']]);
 if(has('muemmel'))return finale();
 if(f().fab)return talk([['fabulon','Mümmel ist auf der anderen Seite des Spiegels. Das Zauberwort steht spiegelverkehrt unten am Rahmen.'],['fabulon','Und denkt dran: Was man auf der einen Seite tut, spiegelt sich auf der anderen!']]);
 f().fab=1;
 talk([['fabulon','Oh weh, oh weh! Ein Publikum! Aber die Vorstellung fällt aus. Mein Zauberhase Mümmel ist weg!'],['fabulon','Beim Proben ist er durch meinen Zauberspiegel gehüpft – und jetzt sitzt er auf der anderen Seite fest.'],['funzel','Und warum holen Sie ihn nicht einfach zurück?'],['fabulon','Der Spiegel öffnet sich nur mit dem Zauberwort. Ich hab es vor Aufregung vergessen! Zum Glück hab ich es unten an den Rahmen geschrieben …'],['fabulon','… spiegelverkehrt, damit es keiner klaut. Und meinen Handspiegel hab ich letzte Woche zerbrochen. Ach, ach!'],['fabulon','Bedient euch ruhig an meinem Tisch, wenn ihr etwas braucht.']])}
function lotteTalk(){
 if(f().handspiegel)return talk([['lotte','Na, gefällt dir der Handspiegel? Viel Spaß damit, Schätzchen!']]);
 talk([['lotte','Lose, Lose, Lose! Jedes Los gewinnt! Nur einen Taler das Stück!'],['funzel','Einen Taler? Haben wir leider nicht.'],['lotte','Dann musst du einen finden, Schätzchen. Auf dem Jahrmarkt verlieren die Leute ständig Münzen.']])}
function losKaufen(){if(f().handspiegel)return talk([['lotte','Du hast doch schon gewonnen!']]);
 drop('muenze');f().handspiegel=1;give('handspiegel');render();sfx('magic');
 talk([['','Du ziehst ein buntes Los aus dem Glas und faltest es auf …'],['lotte','Nummer sieben! Das ist … der Handspiegel! Herzlichen Glückwunsch!'],['funzel','Ein Spiegel! Genau richtig, um spiegelverkehrte Schrift zu lesen.']])}
function lesen(){f().wort=1;render();talk([['','Du hältst den Handspiegel an den Rahmen. Im Spiegel steht ganz normal:'],['','„RÜBENMUS“'],['funzel','Rübenmus? Ha! Typisch Fabulon. Jetzt müssen wir es nur noch laut sagen.']])}
function spiegel(){
 if(f().offen){return go('zeltM')}
 if(!f().wort)return F('Ein großer Zauberspiegel. Fest und kalt. Ohne das Zauberwort geht da nichts.');
 f().offen=1;render();sfx('magic');flash('#b89cff');
 talk([['','Du stellst dich vor den Spiegel und rufst laut:'],['','„RÜBENMUS!“'],['','Das Glas beginnt zu wabern und zu glitzern …'],['fabulon','Es funktioniert! Schnell, holt Mümmel!'],()=>go('zeltM')])}
function oleTalk(){
 if(f().rad)return talk([['ole','Läuft wie geschmiert! Komisch nur, dass auf der Sicherung alles spiegelverkehrt steht.']]);
 if(f().strom){f().oleGriff=1;return talk([['ole','Strom ist da! Jetzt fehlt nur noch der Griff vom Starthebel. Den hat gestern ein Lausbub abgebrochen.'],['ole','Ohne Griff kann ich das Rad nicht starten. Und einen neuen gibt’s erst nächste Woche. Wie immer.']])}
 talk([['ole','Moin! Das Riesenrad? Steht still. Die Sicherung ist durchgebrannt, und Ersatz kommt erst nächste Woche.'],['ole','Ohne Strom dreht sich hier gar nix.']])}
function sicherungEin(){const o=f();if(o.strom)return;drop('sicherung');o.strom=1;render();sfx('step');
 const L=[['ole','Eine Sicherung! Wo hast du die denn her? Die ist ja spiegelverkehrt beschriftet … Egal, passt!'],['','Klack! Die Lichter am Riesenrad gehen an.']];
 if(o.griff)return talk(L.concat(radLos()));
 o.oleGriff=1;talk(L.concat([['ole','Strom ist da! Aber starten kann ich trotzdem nicht. Der Griff vom Starthebel ist abgebrochen – ein Lausbub hat gestern dran rumgerissen.'],['funzel','Ein Griff … Auf der Spiegelseite stand doch auch so ein Hebel!']]))}
function griffEin(){const o=f();if(o.griff)return;drop('hebelgriff');o.griff=1;render();sfx('step');
 const L=[['','Der Spiegel-Griff passt genau auf den Stummel. Klick!'],['ole','Na, so was! Mein Griff – nur dass „AN“ und „AUS“ spiegelverkehrt draufstehen.']];
 if(o.strom)return talk(L.concat(radLos()));
 talk(L.concat([['ole','Aber ohne Sicherung kein Strom. Und ohne Strom dreht sich hier gar nix.']]))}
function radLos(){const o=f();o.rad=1;return [()=>{render();sfx('step')},['','Ole legt den Hebel um. Das Riesenrad brummt los und dreht sich langsam im Kreis.'],['funzel','Wenn sich das Rad hier dreht … dreht sich das Spiegelrad drüben vielleicht mit!']]}
function finale(){if(!FZ.gate())return;drop('muemmel');f().ende=1;render();save();sfx('end');
 talk([['fabulon','MÜMMEL! Mein lieber, kleiner Mümmel!'],['muemmel','*schnupper* *glücklich*'],['fabulon','Ihr habt ihn gerettet! Meine Damen und Herren – die Vorstellung findet DOCH statt!'],['','Fabulon zaubert Mümmel aus dem Hut, lässt Tauben flattern und Sterne regnen. Der ganze Jahrmarkt jubelt.'],['fabulon','Und mein Ehrengast ist eine kleine, sprechende Laterne!'],['funzel','Ich? Oh … *leuchtet rot* Danke schön! Gut gemacht, Partner!'],()=>showEnd('Ihr habt Mümmel in {min} aus der Spiegelwelt geholt – mit einer Karotte, einem Handspiegel und viel Köpfchen.')])}
function hint(){const o=f();
 if(!o.fab)return 'Im Zauberzelt rechts ist irgendwas los. Lass uns nachsehen.';
 if(!o.offen){
  if(!o.wort){
   if(!o.handspiegel){
    if(!o.muenze){if(!o.zauberstab)return 'Fabulon hat gesagt, wir dürfen uns an seinem Tisch bedienen. Der Zauberstab ist schön lang …';return 'Unter der Riesenrad-Treppe glitzert eine Münze. Mit dem Zauberstab kommst du ran.'}
    return 'Mit dem Taler kannst du bei Lotte ein Los kaufen.'}
   return 'Halte den Handspiegel an die Schrift am Zauberspiegel.'}
  return 'Jetzt kennst du das Zauberwort. Tipp auf den Zauberspiegel!'}
 if(!o.v_jm)return 'Geh durch den Spiegel und schau dich auf dem Spiegel-Jahrmarkt um.';
 if(!o.muemmel){
  if(!o.rad){if(!o.strom){if(!o.sicherung)return 'Auf der Spiegelseite steckt im Sicherungskasten eine heile Sicherung.';return 'Bring die Spiegel-Sicherung zu Ole am echten Riesenrad.'}
   if(has('hebelgriff'))return 'Steck den Spiegel-Griff auf Oles Starthebel.';return 'Oles Starthebel hat keinen Griff mehr. Auf der Spiegelseite steht derselbe Hebel – noch mit Griff!'}
  if(!o.karotte)return 'Mümmel ist scheu. In Fabulons Zylinder steckt eine Karotte.';
  return 'Mümmels Gondel ist jetzt unten. Lock ihn mit der Karotte!'}
 return 'Bring Mümmel zurück zu Fabulon!'}

window.ART3={jahrmarkt,fabulon,fabHead,muemmel,lotteHead,oleHead,star,wheel};
FZ.add({n:3,funken:[['jahrmarkt',462,232],['losbude',712,262],['zelt',84,300],['zeltM',300,120],['jahrmarktM',610,80]],title:'Funzel und der Spiegeljahrmarkt',teaser:'Ein Zauberhase steckt im Spiegel fest.',start:'jahrmarkt',
 endTitle:'Hokus Pokus!',endSub:'Mümmel ist wieder da.',
 people:{
  fabulon:['Zauberer Fabulon','#b9a6ff','-48 -100 96 120',()=>fabHead(f().ende||has('muemmel'))],
  lotte:['Lotte von der Losbude','#7fd4c9','-46 -50 92 92',lotteHead],
  ole:['Ole','#8ab8ff','-40 -40 80 80',oleHead],
  muemmel:['Mümmel','#f6b8c8','-34 -56 68 80',()=>muemmel(true)]},
 items:{
  zauberstab:{n:'Zauberstab',ic:()=>`<g transform="rotate(-40 32 32)"><rect x="6" y="28" width="46" height="9" rx="3" ${k('dark')}/><rect x="46" y="28" width="12" height="9" ${k('white')}/></g>${star(50,14,7)}`},
  karotte:{n:'Karotte',ic:()=>`<path d="M14 52 L44 22 L52 30Z" ${k('carrot')}/>${ln('M24 40 l5 3 M32 32 l5 3',2)}<path d="M48 24 q2 -14 8 -16 q0 10 -6 16 q10 -6 12 0 q-6 4 -12 2" ${k('leaf')}/>`},
  muenze:{n:'Taler',ic:()=>`<circle cx="32" cy="32" r="20" ${k('brass')}/><circle cx="32" cy="32" r="14" fill="none" stroke="#2a2630" stroke-width="2"/>${txt(32,39,18,'T')}`},
  handspiegel:{n:'Handspiegel',ic:()=>`<rect x="28" y="38" width="8" height="22" rx="3" ${k('pink')}/><ellipse cx="32" cy="24" rx="16" ry="20" ${k('pink')}/><ellipse cx="32" cy="24" rx="11" ry="15" ${k('glass')}/><path d="M26 16 l5 -5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`},
  sicherung:{n:'Spiegel-Sicherung',ic:()=>`<circle cx="32" cy="32" r="22" fill="#ffe45a" opacity=".35"/><rect x="20" y="12" width="24" height="40" rx="6" ${k('yellow')}/><rect x="24" y="8" width="16" height="6" ${k('metal')}/><rect x="24" y="50" width="16" height="6" ${k('metal')}/>${ln('M28 22 l8 8 l-8 8',2.5)}`},
  hebelgriff:{n:'Spiegel-Hebelgriff',ic:()=>`<rect x="28" y="26" width="8" height="32" rx="2" ${k('metal2')}/><circle cx="32" cy="22" r="14" ${k('red')}/><path d="M25 16 q4 -5 9 -5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`},
  muemmel:{n:'Mümmel',ic:()=>`<g transform="translate(32 38) scale(.75)">${muemmel(true)}</g>`}},
 scenes,hint,
 intro:[['','Der große Jahrmarkt ist in Kleinbrunn!'],['funzel','Riesenrad, Losbude und ein echtes Zauberzelt! Partner, das wird ein Spaß!'],['funzel','Heute Abend tritt der berühmte Zauberer Fabulon auf. Aber … warum ist sein Zelt so still? Da stimmt doch was nicht.']]});
})();
