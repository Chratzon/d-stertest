/* Teil 5 – Funzel und der Wintermarkt */
'use strict';
(()=>{
const {S,k,kn,ln,tl,thick,txt,OL,cloud,render,go,give,drop,has,talk,F,N,save,sfx,flash,showEnd,linsHead,mehHead}=FZ;
const f=()=>S.f;

/* ---------- Bausteine ---------- */
function flakes(n=40){let s='<g pointer-events="none">';for(let i=0;i<n;i++){const x=(i*97)%800,d=6+(i%7),b=(i*1.3)%d;s+=`<circle cx="${x}" cy="-10" r="${1.5+(i%3)}" fill="#fff" opacity=".9"><animateTransform attributeName="transform" type="translate" values="0 0;${(i%2?14:-14)} 470" dur="${d}s" begin="-${b.toFixed(1)}s" repeatCount="indefinite"/></circle>`}return s+'</g>'}
const drift=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 12 Q-50 -26 -14 -30 Q10 -52 36 -26 Q62 -18 64 12Z" fill="#ffffff" ${OL}/><path d="M-36 4 Q-20 -14 0 -10" fill="none" stroke="#d6e6f5" stroke-width="5" stroke-linecap="round"/></g>`;
function xmasTree(o){let s=`<rect x="282" y="300" width="18" height="40" ${k('trunk')}/>`;
 [[330,80],[280,70],[230,58],[180,46],[136,34]].forEach(([y,w])=>{s+=`<path d="M${291-w} ${y} L291 ${y-70} L${291+w} ${y}Z" ${k('tree')}/><path d="M${291-w+8} ${y-4} Q291 ${y-18} ${291+w-8} ${y-4}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`});
 const B=[[240,296],[270,282],[310,290],[340,300],[250,250],[290,238],[330,248],[258,204],[300,196],[322,210],[272,160],[306,164],[290,124]];
 const lit=o.lit,C=['red','yellow','blue','green','pink','orange'];
 s+=ln('M226 300 Q290 270 356 304 M236 254 Q290 226 346 254 M246 208 Q290 186 334 212 M258 164 Q290 150 318 166',1.5);
 s+=B.map(([x,y],i)=>lit?`<circle cx="${x}" cy="${y}" r="10" fill="#fff3a0" opacity=".45"/><circle cx="${x}" cy="${y}" r="5" ${k(C[i%6])}/>`:`<circle cx="${x}" cy="${y}" r="5" ${k('stone2')}/>`).join('');
 if(o.stern)s+=`<path d="M291 46 L298 64 L318 66 L302 78 L308 98 L291 86 L274 98 L280 78 L264 66 L284 64Z" ${k('yellow')}/>${lit?'<circle cx="291" cy="74" r="34" fill="#fff3a0" opacity=".35"/>':''}`;
 return s}
const paul=(x,y,happy)=>`<g transform="translate(${x} ${y})">${ln('M-8 0 V-24 M8 0 V-24',7)}<path d="M-20 -24 L-16 -74 Q0 -82 16 -74 L20 -24Z" ${k('red')}/>${thick('M-16 -70 Q-30 -50 -26 -34','red',9)}${thick('M16 -70 Q30 -50 26 -34','red',9)}<rect x="-18" y="-80" width="36" height="10" rx="5" ${k('yellow')}/><rect x="6" y="-74" width="8" height="22" rx="3" ${k('yellow')}/><circle cy="-98" r="18" ${k('skin')}/><path d="M-19 -100 Q-18 -124 0 -124 Q18 -124 19 -100Z" ${k('blue')}/><circle cy="-128" r="7" ${k('white')}/><circle cx="-6" cy="-100" r="2.4" fill="#2a2630"/><circle cx="6" cy="-100" r="2.4" fill="#2a2630"/>${ln(happy?'M-6 -91 Q0 -86 6 -91':'M-6 -88 Q0 -92 6 -88',2)}<circle cx="-11" cy="-93" r="3.5" ${kn('cheek')}/><circle cx="11" cy="-93" r="3.5" ${kn('cheek')}/></g>`;
const snowman=(x,y,nase)=>`<g transform="translate(${x} ${y})"><circle cy="-28" r="34" fill="#fff" ${OL}/><circle cy="-86" r="26" fill="#fff" ${OL}/><circle cy="-130" r="20" fill="#fff" ${OL}/><rect x="-16" y="-170" width="32" height="24" rx="3" ${k('grafHat')}/><rect x="-24" y="-150" width="48" height="6" rx="3" ${k('grafHat')}/><circle cx="-7" cy="-136" r="2.6" fill="#2a2630"/><circle cx="7" cy="-136" r="2.6" fill="#2a2630"/>${nase?`<path d="M0 -130 L26 -126 L0 -122Z" ${k('carrot')}/>`:''}${ln('M-8 -120 Q0 -116 8 -120',2)}${[-96,-80,-64].map(y=>`<circle cy="${y}" r="3" fill="#2a2630"/>`).join('')}${thick('M-24 -92 L-56 -110','trunk',3)}${thick('M24 -92 L56 -112','trunk',3)}<path d="M-26 -108 Q0 -98 26 -108 L24 -100 Q0 -90 -24 -100Z" ${k('green')}/></g>`;

function marktW(){const o=f();let s=ART.markt({frozen:true});
 s+=`<rect y="300" width="800" height="150" fill="#f4f8fc"/><path d="M0 330 Q200 316 400 334 T800 326" fill="none" stroke="#d6e6f5" stroke-width="6"/>`;
 s+=`<path d="M10 140 L125 56 L240 140" fill="none" stroke="#2a2630" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 140 L125 56 L240 140" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=`<path d="M515 154 L605 74 L695 154" fill="none" stroke="#2a2630" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M515 154 L605 74 L695 154" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M705 98 L735 40 L765 98" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
 // Bäckerei & Werkstatt unten wieder sichtbar machen
 s+=`<rect x="25" y="290" width="200" height="35" ${k('wallPink')}/><rect x="166" y="218" width="46" height="107" ${k('door')}/><circle cx="203" cy="276" r="3.5" ${k('brass')}/><rect x="530" y="290" width="150" height="35" ${k('wallBlue')}/><rect x="614" y="232" width="46" height="93" ${k('doorGreen')}/><circle cx="622" cy="282" r="3.5" ${k('brass')}/>`;
 if(!o.tuerAuf)s+=`<rect x="608" y="226" width="58" height="102" rx="6" class="k-glass" fill-opacity=".85" ${OL}/><path d="M612 230 l6 18 l6 -18 l6 24 l6 -24 l6 14 l6 -14 l6 20 l6 -20" fill="#fff" stroke="#9cc8e8" stroke-width="1.5"/>`;
 s+=`<path d="M315 335 L319 378 Q400 397 481 378 L485 335Z" ${k('stone2')}/><ellipse cx="400" cy="335" rx="85" ry="18" fill="#dff1ff" ${OL}/><path d="M318 334 Q400 312 482 334" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
 s+=xmasTree({lit:o.licht,stern:o.sternOben});if(!o.birne)s+=`<circle cx="306" cy="164" r="7" fill="#2a2630"/><circle cx="306" cy="164" r="3" fill="#777"/>`;
 s+=`<rect x="680" y="300" width="36" height="46" rx="4" ${k('metal')}/><circle cx="698" cy="318" r="8" ${k('white')}/><circle cx="695" cy="318" r="1.6" fill="#2a2630"/><circle cx="701" cy="318" r="1.6" fill="#2a2630"/>`;
 if(o.strom)s+=`${thick('M300 336 Q500 380 690 320','dark',2)}<rect x="684" y="312" width="14" height="12" rx="3" ${k('dark')}/>`;
 if(!o.digA)s+=drift(110,428,1.1);
 if(!o.digB)s+=drift(560,430,1);
 if(o.digA&&!o.stecker)s+=`<rect x="100" y="412" width="18" height="14" rx="3" ${k('dark')}/>${thick('M118 418 Q160 430 200 410','dark',2)}`;
 s+=`<rect x="742" y="356" width="8" height="70" ${k('wood2')}/><path d="M700 360 H780 L792 372 L780 384 H700Z" ${k('wood3')}/>`+txt(744,377,10,'RODELHÜGEL');
 return s+flakes(36)}
function huegel(){const o=f();let s=`<rect width="800" height="450" fill="#cfe6f7"/>`+cloud(160,60,.9)+cloud(560,40,.7);
 s+=`<path d="M0 200 Q300 150 520 230 T800 260 V450 H0Z" fill="#f4f8fc" ${OL}/><path d="M0 330 Q260 280 480 360 T800 380 V450 H0Z" fill="#ffffff" ${OL}/>`;
 const fir=(x,y,sc)=>`<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-8" y="-6" width="16" height="26" ${k('trunk')}/>${[[0,60],[-40,48],[-80,36]].map(([dy,w])=>`<path d="M${-w} ${dy} L0 ${dy-60} L${w} ${dy}Z" ${k('tree')}/><path d="M${-w+8} ${dy-4} Q0 ${dy-16} ${w-8} ${dy-4}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
 s+=fir(80,240,.8)+fir(150,230,.6)+fir(740,250,.9);
 s+=fir(620,300,1.6);
 if(!o.sternFaellt)s+=`<g transform="translate(626 160) rotate(18)"><path d="M0 -20 L6 -6 L22 -4 L10 6 L14 22 L0 13 L-14 22 L-10 6 L-22 -4 L-6 -6Z" ${k('yellow')}/></g><circle class="glit" cx="626" cy="158" r="30" fill="#fff3a0" opacity=".5"/>`;
 if(o.sternFaellt&&!o.stern)s+=drift(560,420,1)+`<path class="glit" d="M560 386 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3z" fill="#ffd23f"/>`;
 s+=`<path d="M380 420 h90 q14 0 14 -10" fill="none" stroke="#2a2630" stroke-width="5"/><rect x="384" y="398" width="84" height="12" rx="4" ${k('red')}/>${ln('M394 410 v10 M456 410 v10',3)}`;
 s+=snowman(230,410,o.nase)+paul(320,420,o.nase);
 return s+flakes(24)}

const scenes={
 markt:{
  enter:()=>{if(!f().v_m){f().v_m=1}},
  draw:marktW,
  hs:()=>{const o=f();const a=[
   {n:'Bäckerei Mehlig',r:[160,212,58,115],go:'baeckerei'},
   o.tuerAuf?{n:'Werkstatt Linsner',r:[608,226,58,99],go:'werkstatt'}:{n:'Zugefrorene Tür',r:[604,222,66,108],act:()=>{o.eis=1;F('Die Werkstatttür ist komplett zugefroren! Da kommt keiner rein und keiner raus.')},use:{flasche:()=>{o.tuerAuf=1;drop('flasche');give('kalt');render();sfx('color');talk([['','Du drückst die heiße Wärmflasche gegen das Eis. Es zischt, tropft … und die Tür ist frei!'],['linsner','Na endlich! Ich dachte schon, ich muss hier überwintern.'],['funzel','Die Wärmflasche ist jetzt aber eiskalt.']])}}},
   {n:'Weihnachtsbaum',r:[220,40,140,300],act:()=>{if(o.licht)return F('Der schönste Baum, den Kleinbrunn je hatte!');if(o.sternOben&&o.strom&&o.birne)return finale();o.lueckeGesehen=1;F(['Ein riesiger Tannenbaum für den Wintermarkt.',o.sternOben?'Der Stern sitzt schon.':'Ganz oben fehlt der Stern.',o.strom?'Strom ist da.':'Die Lichterkette hat keinen Strom.',o.birne?'':'Und in der Lichterkette fehlt eine Birne – da ist ein leeres Loch!'].filter(Boolean).join(' '))},
    use:{stern:()=>{o.zuHoch=1;F('Viel zu hoch! Da komm ich nie im Leben hin. Wir brauchen was Langes.')},sternstab:sternRauf,birne:()=>{drop('birne');o.birne=1;render();sfx('get');if(tryFinale())return;talk([['','Du schraubst die Glühbirne in die leere Fassung. Passt!']])}}},
   {n:'Stromkasten',r:[674,294,48,56],act:()=>F(o.strom?'Der Stecker steckt. Strom ist da!':'Ein Stromkasten mit einer Steckdose. Fehlt nur noch was zum Einstecken.'),use:{stecker:steckerRein}},
   {n:'Brunnen',r:[312,300,176,92],act:()=>F('Der Brunnen ist zugefroren. Die Tauben schlittern drauf herum.')},
   {n:'Zum Rodelhügel',r:[696,350,104,100],go:'huegel',arrow:[760,410,'r']}];
   if(!o.digA)a.push({n:'Schneehaufen',r:[44,396,134,50],act:()=>dig('A'),use:{schaufel:()=>dig('A')}});
   else if(!o.stecker)a.push({n:'Stecker',r:[90,400,40,32],act:()=>{o.stecker=1;give('stecker');render();F('Der Stecker von der Lichterkette! Das Kabel führt direkt zum Weihnachtsbaum.')}});
   if(!o.digB)a.push({n:'Schneehaufen',r:[496,400,130,46],act:()=>dig('B'),use:{schaufel:()=>dig('B')}});
   return a}},
 baeckerei:{
  enter:()=>{if(!f().v_b){f().v_b=1;mehligTalk()}},
  draw:()=>ART.baeckerei({ofenAn:true,happy:true,tray:true,kurbel:true})+`<rect x="300" y="110" width="124" height="26" fill="#fff"/>`+flakes(0),
  hs:()=>[
   {n:'Frau Mehlig',r:[372,100,128,168],act:mehligTalk,no:()=>talk([['mehlig','Was soll ich denn damit, Kind?']])},
   {n:'Ofen',r:[30,80,240,250],act:()=>F('Hier duftet es nach Lebkuchen und Zimtsternen. Mmmh!')},
   {n:'Zum Marktplatz',r:[0,392,190,58],go:'markt',arrow:[40,420,'d']}]},
 werkstatt:{
  enter:()=>{if(!f().v_w){f().v_w=1;linsnerTalk()}},
  draw:()=>ART.werkstatt({person:'linsner',sees:true,stab:!f().stab})+(f().schaufel?'':`<g transform="translate(60 180)"><rect x="-4" y="0" width="8" height="150" ${k('wood2')}/><path d="M-24 150 h48 l-4 46 h-40z" ${k('red')}/><rect x="-14" y="-6" width="28" height="10" rx="4" ${k('dark')}/></g>`),
  hs:()=>{const a=[
   {n:'Herr Linsner',r:[548,140,132,290],act:linsnerTalk,no:()=>talk([['linsner','Hm, hm. Damit kann ich gerade nichts anfangen.']])},
   {n:'Zum Marktplatz',r:[0,380,140,70],go:'markt',arrow:[40,420,'l']}];
   if(!f().schaufel)a.push({n:'Schneeschaufel',r:[30,170,60,230],act:()=>{f().schaufel=1;give('schaufel');render();talk([['linsner','Die Schneeschaufel? Nimm sie mit. Bei dem Wetter brauchst du sie dringender als ich.']])}});
   if(!f().stab)a.push({n:'Laternenstab',r:[704,20,44,330],act:()=>{if(!f().zuHoch)return F('Der lange Laternenstab vom Nachtwächter. Den brauchen wir gerade nicht.');f().stab=1;give('stab');render();talk([['linsner','Der Laternenstab? Gute Idee, der ist lang genug für jeden Baum.']])}});
   return a}},
 huegel:{
  enter:()=>{if(!f().v_h){f().v_h=1;talk([['funzel','Der Rodelhügel! Und da oben in der großen Tanne … glitzert da was?'],['paul','Hallo! Ich bin Paul. Und das ist mein Schneemann. Leider hat er keine Nase.']])}},
  draw:huegel,
  hs:()=>{const o=f();const a=[
   {n:'Paul',r:[290,280,70,150],act:()=>talk(o.nase&&!o.handschuh?[['paul','Ich würd dir ja helfen. Aber ohne meinen Fäustling frieren mir die Finger ab. Ich hab ihn beim Schlittschuhlaufen auf dem Teich verloren.']]:o.nase?[['paul','Brauchst du Hilfe? Ich bin der beste Schneeballwerfer in ganz Kleinbrunn!']]:[['paul','Ein Schneemann ohne Nase ist kein richtiger Schneemann. Hast du vielleicht eine Karotte?']]),use:{karotte:nase,faeustling:handschuh},no:()=>talk([['paul','Das ist doch keine Nase!']])},
   {n:'Schneemann',r:[170,230,120,200],act:()=>F(o.nase?'Jetzt hat er eine Nase. Und er lächelt sogar ein bisschen breiter.':'Ein schöner Schneemann. Nur die Nase fehlt.'),use:{karotte:nase}},
   {n:'Große Tanne',r:[540,100,170,260],act:tanne},
   {n:'Schlitten',r:[376,390,110,40],act:()=>F('Pauls Schlitten. Später rodeln wir vielleicht eine Runde!')},
   {n:'Zum Marktplatz',r:[0,350,110,100],go:'markt',arrow:[40,410,'l']},
   {n:'Zum Teich',r:[700,330,100,120],go:'teich',arrow:[760,400,'r']}];
   if(o.sternFaellt&&!o.stern)a.push({n:'Schneewehe',r:[500,380,130,60],act:()=>{if(!has('schaufel'))return F('Der Stern steckt tief in der Schneewehe. Ohne Schaufel kommen wir nicht ran.');grabStern()},use:{schaufel:grabStern}});
   return a}},
 teich:{
  enter:()=>{if(!f().v_t){f().v_t=1;talk([['funzel','Der zugefrorene Teich! Und da dreht Gertrud ihre Runden. Wusstest du, dass Gänse Schlittschuh laufen?'],['gans','Schnatter-schnatt!']])}},
  draw:teich,
  hs:()=>{const o=f();const a=[
   {n:'Gertrud',r:[350,200,170,150],act:()=>{if(o.birne_get)return talk([['gans','Schnatt! *mampf*'],['funzel','Sie sagt: „Bester Tausch des Winters.“']]);o.gertrudWill=1;talk([['gans','SCHNATT!'],['funzel','Sie sagt: „Die glitzernde Birne in meinem Nest gehört MIR. Höchstens für einen Lebkuchen würd ich sie hergeben.“']])},use:{lebkuchen:()=>{drop('lebkuchen');o.birne_get=1;give('birne');render();sfx('get');talk([['gans','SCHNATTER!'],['','Gertrud schnappt sich den Lebkuchen und schubst dir mit dem Schnabel die Glühbirne zu.']])}},no:()=>talk([['gans','Schnatt.'],['funzel','Sie sagt: „Kann man nicht essen.“']])},
   {n:'Zum Rodelhügel',r:[0,330,100,120],go:'huegel',arrow:[40,400,'l']}];
   if(!o.birne_get)a.push({n:'Gertruds Nest',r:[630,350,110,70],act:()=>{o.gertrudWill=1;talk([['funzel','In Gertruds Nest glitzert eine Glühbirne! Genau so eine fehlt in der Lichterkette.'],['gans','SCHNATT! Meins!']])}});
   if(!o.faeustling)a.push({n:'Eingefrorener Fäustling',r:[190,330,110,70],act:()=>F('Ein roter Fäustling, festgefroren im Eis. Mit bloßen Händen kriegen wir den nie los.'),use:{kalt:()=>F('Die Wärmflasche ist eiskalt. Die muss erst wieder mit heißem Wasser gefüllt werden.'),flasche:()=>{drop('flasche');give('kalt');o.faeustling=1;give('faeustling');render();sfx('get');talk([['','Du legst die heiße Wärmflasche aufs Eis. Es knistert und taut – und der Fäustling ist frei!'],['funzel','Das muss Pauls Fäustling sein.']])}}});
   return a}}
};
function teich(){const o=f();let s=`<rect width="800" height="450" fill="#cfe6f7"/>`+cloud(600,60,.8);
 s+=`<path d="M0 230 Q200 200 400 220 T800 210 V450 H0Z" fill="#f4f8fc" ${OL}/>`;
 const fir=(x,y,sc)=>`<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-6" y="-4" width="12" height="20" ${k('trunk')}/>${[[0,44],[-30,34],[-58,24]].map(([dy,w])=>`<path d="M${-w} ${dy} L0 ${dy-44} L${w} ${dy}Z" ${k('tree')}/><path d="M${-w+6} ${dy-3} Q0 ${dy-12} ${w-6} ${dy-3}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`;
 s+=fir(80,200,.9)+fir(150,190,.7)+fir(690,190,1)+fir(760,205,.8);
 s+=`<ellipse cx="420" cy="350" rx="330" ry="80" fill="#d7efff" ${OL}/><path d="M200 340 q60 -20 120 0 M420 380 q80 -18 160 4 M300 372 q40 -8 70 2" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>`;
 if(!o.faeustling)s+=`<g transform="translate(245 362)"><path d="M-18 14 V-6 Q-18 -22 0 -22 Q16 -22 16 -6 V14Z" ${k('red')}/><path d="M16 -2 q12 -4 12 8 q0 8 -12 6" ${k('red')}/><rect x="-20" y="10" width="38" height="8" rx="3" ${k('white')}/></g><ellipse cx="245" cy="362" rx="48" ry="26" fill="#bfe4f7" opacity=".55"/>`;
 s+=`<path d="M100 420 l4 -60 M114 420 l-2 -70 M126 420 l6 -54 M690 420 l4 -56 M702 420 l-2 -66" fill="none" stroke="#8a6a3c" stroke-width="5" stroke-linecap="round"/>`;
 s+=`<g transform="translate(686 396)"><ellipse rx="50" ry="16" ${k('hay')}/>${ln('M-40 -4 l12 -10 M-14 -6 l8 -12 M16 -6 l12 -10',2)}${o.birne_get?'':`<g transform="translate(0 -14)"><circle r="12" fill="#fff3a0" opacity=".6" class="glit"/><path d="M-7 -2 a8 8 0 1 1 14 0 l-2 8 h-10z" ${k('yellow')}/><rect x="-4" y="6" width="8" height="6" ${k('metal2')}/></g>`}</g>`;
 s+=FZ.gans(450,330,false,false,.9)+`<path d="M380 344 q40 10 90 0" fill="none" stroke="#fff" stroke-width="3"/>`;
 return s+flakes(20)}
function handschuh(){const o=f();drop('faeustling');o.handschuh=1;render();sfx('get');
 talk([['paul','Mein Fäustling! Jetzt wird mir endlich warm.']].concat(o.sternGesehen&&!o.sternFaellt?[['funzel','Paul, siehst du den Stern da oben in der Tanne? Kannst du den runterwerfen?'],()=>tanneWurf()]:[['paul','Jetzt kann ich wieder Schneebälle werfen. Sag Bescheid, wenn du Hilfe brauchst!']]))}
function tryFinale(){const o=f();if(o.sternOben&&o.strom&&o.birne){finale();return true}return false}
function dig(w){const o=f();if(!has('schaufel'))return F('Ein dicker Schneehaufen. Mit bloßen Händen wird das nix – wir brauchen eine Schaufel.');
 o['dig'+w]=1;render();sfx('step');
 if(w==='A')return talk([['','Schipp, schipp, schipp! Unter dem Schnee kommt ein schwarzes Kabel zum Vorschein – und ein Stecker.']]);
 o.karotte=1;give('karotte');talk([['','Schipp, schipp! Im Schneehaufen steckt … eine Karotte?'],['funzel','Die hat wohl jemand für seinen Schneemann verloren.']])}
function nase(){const o=f();drop('karotte');o.nase=1;render();sfx('get');
 talk([['paul','Eine Nase! Jetzt ist er perfekt! Danke!'],['paul','Kann ich dir auch helfen? Ich bin der beste Schneeballwerfer in ganz Kleinbrunn!']].concat(o.sternGesehen&&o.handschuh?[['funzel','Paul, siehst du den Stern da oben in der Tanne? Kannst du den runterwerfen?'],()=>tanneWurf()]:[]))}
function tanne(){const o=f();if(o.sternFaellt)return F(o.stern?'Die Tanne ist wieder sternlos. Den Stern haben wir ja.':'Der Stern ist runtergefallen – irgendwo in die Schneewehe!');
 o.sternGesehen=1;if(o.nase&&o.handschuh)return talk([['funzel','Paul, kannst du den Stern da oben runterwerfen?'],()=>tanneWurf()]);if(o.nase)return talk([['funzel','Paul, kannst du den Stern da oben runterwerfen?'],['paul','Mit eiskalten Fingern? Nee. Ich hab meinen Fäustling auf dem Teich verloren. Ohne den geht nix.']]);
 talk([['funzel','Da oben in der Tanne hängt der Weihnachtsstern! Der Sturm hat ihn bis hierher geweht.'],['funzel','Viel zu hoch. Und Schneebälle werfen kann ich nicht – ich hab ja keine Arme.']])}
function tanneWurf(){const o=f();o.sternFaellt=1;render();sfx('step');talk([['paul','Na klar! Pass auf …'],['','Paul formt einen dicken Schneeball, zielt – und trifft! Der Stern purzelt aus der Tanne und plumpst in die Schneewehe.'],['paul','Volltreffer!']])}
function grabStern(){const o=f();o.stern=1;give('stern');render();talk([['','Schipp, schipp … da ist er! Der goldene Weihnachtsstern, unversehrt.'],['funzel','Jetzt muss er nur noch ganz oben auf den Baum.']])}
function sternRauf(){const o=f();drop('sternstab');o.sternOben=1;render();sfx('get');
 if(tryFinale())return;talk([['','Funzel balanciert den Stern auf dem Laternenstab bis ganz nach oben. Klick – er sitzt!'],['funzel',o.strom?'Aber in der Lichterkette fehlt noch eine Birne!':'Aber die Lichterkette ist noch dunkel. Die braucht Strom!']])}
function steckerRein(){const o=f();drop('stecker');o.strom=1;render();sfx('step');if(tryFinale())return;talk([['','Klick! Der Stecker sitzt in der Steckdose.'],['funzel',o.sternOben?'Strom ist da. Aber eine Birne fehlt noch.':'Strom ist da. Fehlt nur noch der Stern ganz oben auf dem Baum.']])}
function finale(){if(!FZ.gate())return;const o=f();o.licht=1;render();save();sfx('end');flash('#fff3a0');
 talk([['','Die Lichterkette flackert … und dann strahlt der ganze Baum in allen Farben!'],['mehlig','Ohhh! Der Wintermarkt ist eröffnet! Lebkuchen für alle!'],['linsner','Und Kinderpunsch! Und warme Maroni!'],['paul','Und Rodeln!'],['funzel','Und ein strahlender Stern – fast so hell wie ich. Frohe Weihnachten, Partner!'],()=>showEnd('Ihr habt den Wintermarkt in {min} gerettet – mit Schaufel, Wärmflasche, einem Lebkuchen für Gertrud und einem Meisterwurf von Paul.')])}
function mehligTalk(){const o=f();
 if(o.licht)return talk([['mehlig','Frohe Weihnachten, Kindchen!']]);
 if(has('kalt')){drop('kalt');give('flasche');return talk([['mehlig','Die Wärmflasche ist kalt? Gib her, ich füll sie dir mit heißem Wasser vom Herd.']])}
 if(o.gertrudWill&&!o.lebkuchen){o.lebkuchen=1;give('lebkuchen');return talk([['funzel','Frau Mehlig, Gertrud will ihre Glühbirne nur gegen einen Lebkuchen hergeben.'],['mehlig','Typisch Gertrud! Hier, ein Lebkuchenherz. Frisch aus dem Ofen.']])}
 if(o.eis&&!o.flasche){o.flasche=1;give('flasche');return talk([['mehlig','Die Werkstatttür ist zugefroren? Der arme Herr Linsner!'],['mehlig','Hier, nimm meine Wärmflasche. Frisch mit heißem Wasser gefüllt.']])}
 if(o.mehlig)return talk([['mehlig','Der Stern ist Richtung Rodelhügel geflogen. Und der Stecker liegt irgendwo im Schnee auf dem Marktplatz.']]);
 o.mehlig=1;
 talk([['mehlig','Ach, Kindchen, gut, dass du da bist! Heute Abend soll der Wintermarkt eröffnen.'],['mehlig','Aber der Schneesturm heute Nacht hat den goldenen Stern vom Weihnachtsbaum geweht. Ich hab ihn Richtung Rodelhügel fliegen sehen.'],['mehlig','Und der Stecker von der Lichterkette ist irgendwo unter dem Schnee verschwunden. Und eine Birne fehlt auch noch!'],['funzel','Ein Weihnachtsbaum ohne Stern und ohne Licht? Das geht ja gar nicht!']])}
function linsnerTalk(){const o=f();
 if(o.zuHoch&&!o.stab)return talk([['funzel','Herr Linsner, der Stern muss ganz oben auf den Baum, aber der ist viel zu hoch!'],['linsner','Dann nimm doch den Laternenstab da drüben. Der ist lang genug für jeden Baum.']]);
 if(o.linsner)return talk([['linsner','Brrr. Ich bleib lieber am Ofen. Viel Glück da draußen!']]);
 o.linsner=1;talk([['linsner','Danke fürs Befreien! Ich hab die ganze Nacht Tee getrunken und gehofft, dass jemand vorbeikommt.'],['linsner','Den Stern und den Stecker suchen? Dafür brauchst du meine Schneeschaufel. Sie lehnt da hinten an der Wand.']])}
function hint(){const o=f();
 if(!o.mehlig)return 'Frau Mehlig weiß bestimmt, was mit dem Weihnachtsbaum los ist.';
 if(!o.tuerAuf){if(!o.eis)return 'Herr Linsner hat bestimmt eine Schneeschaufel. Schau mal bei seiner Werkstatt vorbei.';if(!o.flasche)return 'Die Werkstatttür ist zugefroren. Frau Mehlig hat sicher etwas Warmes.';return 'Drück die heiße Wärmflasche an die zugefrorene Tür.'}
 if(!o.schaufel)return 'Die Schneeschaufel lehnt in Herrn Linsners Werkstatt an der Wand.';
 if(!o.digA||!o.stecker&&!o.strom)return 'Unter einem der Schneehaufen auf dem Marktplatz liegt der Stecker.';
 if(!o.strom)return 'Steck den Stecker in den Stromkasten.';
 if(!o.stern){if(!o.digB)return 'Im anderen Schneehaufen steckt auch noch etwas.';if(!o.v_h)return 'Der Stern ist Richtung Rodelhügel geflogen. Rechts unten geht es hin.';if(!o.nase)return 'Paul braucht eine Nase für seinen Schneemann. Die Karotte aus dem Schneehaufen passt perfekt.';if(!o.handschuh)return o.faeustling?'Gib Paul seinen Fäustling zurück.':has('flasche')?'Pauls Fäustling ist im Teich festgefroren. Die heiße Wärmflasche taut ihn los.':'Paul braucht seinen Fäustling vom Teich. Er ist festgefroren – die Wärmflasche müsste wieder heiß sein.';if(!o.sternFaellt)return 'Zeig Paul den Stern oben in der großen Tanne.';return 'Grab den Stern mit der Schaufel aus der Schneewehe.'}
 if(!o.handschuh&&!o.sternFaellt&&o.nase)return o.faeustling?'Gib Paul seinen Fäustling zurück.':has('flasche')?'Pauls Fäustling ist im Teich festgefroren. Die heiße Wärmflasche taut ihn los.':o.v_t?'Die Wärmflasche ist kalt. Frau Mehlig füllt sie wieder auf.':'Paul hat seinen Fäustling auf dem Teich verloren. Der Teich liegt rechts vom Rodelhügel.';
 if(!o.sternOben){if(!has('stab')&&!has('sternstab'))return o.zuHoch?'Herr Linsner hat einen langen Laternenstab.':'Bring den Stern zum Weihnachtsbaum.';if(has('stab'))return 'Steck den Stern auf den Laternenstab: Wähl eins aus und tipp aufs andere.';return 'Jetzt mit dem Stern am Stab zum Weihnachtsbaum!'}
 if(!o.birne){if(has('birne'))return 'Schraub die Glühbirne in die Lichterkette am Weihnachtsbaum.';if(has('lebkuchen'))return 'Tausch den Lebkuchen bei Gertrud gegen die Glühbirne.';if(o.gertrudWill)return 'Gertrud will einen Lebkuchen. Frau Mehlig backt welche.';return 'In der Lichterkette fehlt eine Birne. Gertrud auf dem Teich hat eine in ihrem Nest.'}
 return 'Fast geschafft!'}

window.ART5={paul,snowman,drift};
FZ.add({n:5,funken:[['markt',470,120],['huegel',100,330],['huegel',722,140],['baeckerei',700,80],['werkstatt',300,384]],title:'Funzel und der Wintermarkt',teaser:'Der Sturm hat den Weihnachtsstern weggeweht.',start:'markt',
 endTitle:'Frohe Weihnachten!',endSub:'Der Wintermarkt ist eröffnet.',
 people:{gans:['Gertrud','#f7c48a','4 -150 68 68',()=>FZ.gans(0,0,false,false)],paul:['Paul','#ff8a8d','-30 -150 60 60',()=>paul(0,0,f().nase)],linsner:['Herr Linsner','#9fd98b','-48 -46 96 96',()=>linsHead(true)],mehlig:['Frau Mehlig','#ff9cc2','-50 -72 100 100',()=>mehHead(true)]},
 items:{
  flasche:{n:'Wärmflasche',ic:()=>`<rect x="14" y="16" width="36" height="42" rx="12" ${k('red')}/><rect x="26" y="6" width="12" height="12" rx="3" ${k('dark')}/>${tl('M22 26 q10 6 20 0 M22 36 q10 6 20 0 M22 46 q10 6 20 0','pink',2.5)}`},
  kalt:{n:'Kalte Wärmflasche',ic:()=>`<rect x="14" y="16" width="36" height="42" rx="12" ${k('glass')}/><rect x="26" y="6" width="12" height="12" rx="3" ${k('dark')}/>${tl('M22 30 l4 6 l-4 6 M38 30 l4 6 l-4 6','white',2.5)}`},
  lebkuchen:{n:'Lebkuchenherz',ic:()=>`<path d="M32 56 L10 32 Q4 14 20 12 Q30 12 32 22 Q34 12 44 12 Q60 14 54 32Z" ${k('brezel')}/>${tl('M20 26 q12 10 24 0','white',3)}`},
  birne:{n:'Glühbirne',ic:()=>`<path d="M20 34 a14 14 0 1 1 24 0 l-4 10 h-16z" ${k('yellow')}/><rect x="24" y="44" width="16" height="12" rx="2" ${k('metal2')}/>`},
  faeustling:{n:'Pauls Fäustling',ic:()=>`<path d="M18 54 V26 Q18 8 34 8 Q48 8 48 26 V54Z" ${k('red')}/><path d="M48 30 q12 -4 12 10 q0 10 -12 8" ${k('red')}/><rect x="16" y="48" width="34" height="9" rx="3" ${k('white')}/>`},
  schaufel:{n:'Schneeschaufel',ic:()=>`<g transform="rotate(-30 32 32)">${thick('M32 4 V40','wood2',4)}<path d="M18 40 h28 l-3 18 h-22z" ${k('red')}/></g>`},
  stecker:{n:'Stecker der Lichterkette',ic:()=>`<rect x="20" y="18" width="24" height="22" rx="5" ${k('dark')}/>${ln('M26 18 V8 M38 18 V8',4)}${thick('M32 40 Q30 56 50 58','dark',3)}`},
  karotte:{n:'Karotte',ic:()=>`<path d="M14 52 L44 22 L52 30Z" ${k('carrot')}/>${ln('M24 40 l5 3 M32 32 l5 3',2)}<path d="M48 24 q2 -14 8 -16 q0 10 -6 16 q10 -6 12 0 q-6 4 -12 2" ${k('leaf')}/>`},
  stern:{n:'Weihnachtsstern',ic:()=>`<path d="M32 6 L39 24 L58 26 L44 38 L48 58 L32 47 L16 58 L20 38 L6 26 L25 24Z" ${k('yellow')}/>`},
  stab:{n:'Laternenstab',ic:()=>`${thick('M10 58 L48 14','wood2',5)}<path d="M44 10 h10 v8 h-10z" ${k('brass')}/>`},
  sternstab:{n:'Stern am Laternenstab',ic:()=>`${thick('M10 58 L40 22','wood2',5)}<path d="M44 4 L48 14 L58 15 L50 22 L53 32 L44 26 L35 32 L38 22 L30 15 L40 14Z" ${k('yellow')}/>`}},
 recipes:{'stab+stern':()=>{drop('stab');drop('stern');give('sternstab');F('Der Stern steckt jetzt oben auf dem Laternenstab. Bereit für ganz oben!')}},
 scenes,hint,
 intro:[['','Kleinbrunn im Dezember. Über Nacht hat es geschneit wie verrückt.'],['funzel','Partner, schau dir das an! Alles weiß! Heute Abend eröffnet der Wintermarkt.'],['funzel','Aber … warum ist der große Weihnachtsbaum so dunkel? Und wo ist der Stern? Lass uns Frau Mehlig fragen.']]});
})();
