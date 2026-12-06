/* Teil 6 – Funzel und der Brunnengeist */
'use strict';
(()=>{
const {S,k,kn,ln,tl,thick,txt,OL,render,go,give,drop,has,talk,F,N,save,sfx,flash,showEnd,meter,linsHead,mehHead,IC}=FZ;
const f=()=>S.f;
const WATER=['see','grotte','wrack'];

/* ---------- Figuren ---------- */
const geist=(happy)=>`<path d="M0 -46 Q30 -6 30 14 A30 30 0 0 1 -30 14 Q-30 -6 0 -46Z" ${k('water')}/><path d="M-14 -4 Q-10 -20 -2 -26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><circle cx="-10" cy="8" r="3.4" fill="#2a2630"/><circle cx="10" cy="8" r="3.4" fill="#2a2630"/>${ln(happy?'M-9 18 Q0 26 9 18':'M-8 22 Q0 17 8 22',2.6)}${[[-16,-40,6],[0,-50,7],[16,-40,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#dff4ff" opacity=".9" ${OL} stroke-width="1.5"/>`).join('')}`;
const fish=(x,y,s=1,c='orange',fl=1)=>`<g transform="translate(${x} ${y}) scale(${s*fl} ${s})"><path d="M-24 0 L-38 -12 L-36 12Z" ${k(c)}/><ellipse rx="26" ry="16" ${k(c)}/><path d="M-4 -16 Q4 -26 12 -14" ${k(c)}/><circle cx="12" cy="-3" r="5" fill="#fff" ${OL} stroke-width="1.5"/><circle cx="13" cy="-3" r="2.4" fill="#2a2630"/>${ln('M18 6 q4 2 6 -1',2)}</g>`;
const crab=(x,y,happy)=>`<g transform="translate(${x} ${y})">${ln('M-26 6 l-16 10 M-24 12 l-14 14 M26 6 l16 10 M24 12 l14 14',4)}${thick('M-24 -6 Q-44 -26 -38 -40','red',4)}${thick('M24 -6 Q44 -26 38 -40','red',4)}<path d="M-46 -40 q8 -12 16 -2 l-8 4z M30 -42 q8 -10 16 2 l-8 -4z" ${k('red')}/><ellipse rx="30" ry="18" ${k('red')}/>${ln('M-8 -16 V-26 M8 -16 V-26',3)}<circle cx="-8" cy="-28" r="5" fill="#fff" ${OL} stroke-width="1.5"/><circle cx="8" cy="-28" r="5" fill="#fff" ${OL} stroke-width="1.5"/><circle cx="-8" cy="-28" r="2" fill="#2a2630"/><circle cx="8" cy="-28" r="2" fill="#2a2630"/>${ln(happy?'M-6 4 Q0 9 6 4':'M-6 7 Q0 3 6 7',2.2)}</g>`;
const shell=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-28 10 Q-34 -24 0 -30 Q30 -28 30 0 Q28 16 -28 10Z" ${k('pink')}/>${ln('M-20 6 Q-24 -16 0 -20 Q20 -18 18 0 Q12 8 -6 4 Q-12 -6 0 -8 Q8 -6 6 0',2.2)}</g>`;
const bubbles=(x,y,n=6)=>{let s='<g pointer-events="none">';for(let i=0;i<n;i++){s+=`<circle cx="${x+(i%3-1)*8}" cy="${y}" r="${3+i%3*2}" fill="#dff4ff" opacity=".7" stroke="#9fd3ff"><animateTransform attributeName="transform" type="translate" values="0 0;${(i%2?6:-6)} -${260+i*20}" dur="${2.4+i*.4}s" begin="-${(i*.5).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="${2.4+i*.4}s" begin="-${(i*.5).toFixed(1)}s" repeatCount="indefinite"/></circle>`}return s+'</g>'};
const weed=(x,y,h,c='green')=>`<path d="M${x} ${y} Q${x-14} ${y-h*.3} ${x} ${y-h*.6} Q${x+14} ${y-h*.85} ${x} ${y-h}" fill="none" stroke="#2a2630" stroke-width="10" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="-4 ${x} ${y};4 ${x} ${y};-4 ${x} ${y}" dur="4s" repeatCount="indefinite"/></path><path d="M${x} ${y} Q${x-14} ${y-h*.3} ${x} ${y-h*.6} Q${x+14} ${y-h*.85} ${x} ${y-h}" fill="none" class="t-${c}" stroke-width="6" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="-4 ${x} ${y};4 ${x} ${y};-4 ${x} ${y}" dur="4s" repeatCount="indefinite"/></path>`;
const waterBg=(top,bot)=>`<defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="800" height="450" fill="url(#wg)"/>`;
const rays=()=>`<g opacity=".12" fill="#fff">${[[80,140],[260,320],[480,540],[650,700]].map(([a,b])=>`<path d="M${a} 0 L${b} 0 L${b+80} 450 L${a+40} 450Z"/>`).join('')}</g>`;

function see(){const o=f();let s=waterBg('#3fa7d6','#164e7a')+rays();
 s+=`<path d="M0 380 Q200 350 400 376 T800 366 V450 H0Z" ${k('wood3')}/>`;
 s+=`<path d="M560 380 Q580 180 700 150 Q800 150 800 200 V450 H560Z" ${k('stone2')}/><path d="M630 380 Q640 270 700 260 Q750 266 756 380Z" fill="#0b1f33" ${OL}/>`;
 s+=`<ellipse cx="120" cy="390" rx="60" ry="26" ${k('stone')}/><ellipse cx="470" cy="396" rx="40" ry="16" ${k('stone')}/>`;
 s+=weed(60,400,120)+weed(90,400,90)+weed(500,396,110)+weed(530,396,80);
 if(!o.seegras)s+=weed(200,410,110)+weed(220,410,140)+weed(240,410,100)+weed(260,410,130);else if(!o.muschel)s+=shell(230,392,1.3);
 if(!o.muschel&&o.seegras)s+='';
 s+=`<circle cx="380" cy="414" r="16" ${k('stone3')}/>`+bubbles(380,404,6);
 s+=fish(150,170,.8,'yellow',1)+fish(190,200,.6,'yellow',1)+fish(440,120,.7,'pink',-1);
 s+=crab(o.kneifer?560:690,o.kneifer?400:372,o.kneifer);
 if(o.kneifer)s+=`<g transform="translate(560 384)">${shell(0,0,1.1)}</g>`;
 s+=`<rect x="330" y="0" width="140" height="18" fill="#bfe8ff" opacity=".6"/>`;
 return s}
function holen(){const o=f();o.flossi=1;give('quellstein');render();sfx('magic');talk([['','Flossi flitzt mit der Leuchtmuschel in die Felsspalte und kommt mit dem leuchtenden Stein im Maul zurück.'],['flossi','Ist das der, den ihr sucht?']])}
const starfish=(x,y,r=1)=>`<g transform="translate(${x} ${y}) rotate(${r*20})"><path d="M0 -18 L5 -6 L18 -6 L8 2 L12 16 L0 8 L-12 16 L-8 2 L-18 -6 L-5 -6Z" ${k('orange')}/><circle r="2" fill="#2a2630"/></g>`;
function wrack(){const o=f();let s=waterBg('#2f8fc4','#103e63')+rays();
 s+=`<path d="M0 380 Q200 360 400 384 T800 372 V450 H0Z" ${k('wood3')}/>`;
 s+=`<g transform="rotate(-8 240 300)"><path d="M80 300 Q100 380 240 384 Q380 380 400 300Z" ${k('wood2')}/>${ln('M100 330 Q240 352 380 330 M120 356 Q240 372 360 356',3)}<rect x="232" y="150" width="12" height="152" ${k('wood')}/><path d="M244 160 L330 220 L244 250Z" fill="#e9e2d6" opacity=".7" ${OL}/></g>`;
 s+=weed(60,400,100)+weed(620,396,120)+weed(640,396,90);
 s+=`<rect x="410" y="320" width="110" height="64" rx="6" ${k('wood')}/><path d="M406 324 Q465 284 524 324Z" ${k('wood2')}/><rect x="410" y="336" width="110" height="8" ${k('brass')}/><rect x="454" y="336" width="22" height="24" rx="3" ${k('brass')}/>${o.truhe?'':'<circle cx="465" cy="347" r="3" fill="#2a2630"/>'}`;
 s+=shell(130,396,.45)+shell(560,404,.4)+shell(300,330,.4)+shell(744,398,.45);
 s+=`<circle cx="680" cy="414" r="16" ${k('stone3')}/>`+bubbles(680,404,6);
 return s}
function grotte(){const o=f();let s=waterBg('#123a5c','#081a2c');
 s+=`<path d="M0 0 H800 V60 Q600 110 400 70 Q200 30 0 90Z" ${k('stone3')}/><path d="M0 450 V360 Q200 330 420 360 T800 350 V450Z" ${k('stone3')}/><path d="M640 100 Q700 160 690 360 L800 360 V60Z" ${k('stone2')}/>`;
 [[120,110,'mush'],[180,96,'purple'],[520,90,'mush'],[740,380,'purple'],[80,370,'mush']].forEach(([x,y,c])=>{s+=`<circle cx="${x}" cy="${y}" r="26" fill="#9fe7ff" opacity=".15"/><path d="M${x} ${y-18} L${x+8} ${y} L${x} ${y+16} L${x-8} ${y}Z" ${k(c)}/>`});
 s+=`<path d="M668 180 L690 230 L676 300 L700 340" fill="none" stroke="#020a14" stroke-width="16" stroke-linecap="round"/>`;
 if(!o.quellstein)s+=`<circle cx="684" cy="262" r="9" fill="#7fe0ff"/><circle cx="684" cy="262" r="20" fill="#7fe0ff" opacity=".3" class="glit"/>`;
 s+=`<ellipse cx="320" cy="372" rx="56" ry="16" fill="#020a14" ${OL}/><path d="M280 366 Q320 356 360 366" fill="none" stroke="#3a5d7a" stroke-width="3"/>`;
 if(o.ende)s+=`<circle cx="320" cy="368" r="14" fill="#7fe0ff"/>`+bubbles(320,360,8);
 s+=starfish(560,190,1)+starfish(616,178,-1)+fish(o.flossi?600:480,o.flossi?250:220,1,'orange',o.flossi?1:-1);
 s+=`<circle cx="140" cy="400" r="14" ${k('stone3')}/>`+bubbles(140,390,5);
 return s}

const scenes={
 markt:{
  draw:()=>ART.markt({dry:!f().ende})+(f().ende?`<g transform="translate(400 222) scale(.9)">${geist(true)}</g>`:''),
  hs:()=>[
   {n:'Brunnen',r:[312,230,176,162],act:geistTalk,use:f().ende?{}:{helm:tauchen}},
   {n:'Bäckerei Mehlig',r:[160,212,58,115],go:'baeckerei'},
   {n:'Werkstatt Linsner',r:[608,226,58,99],go:'werkstatt'}]},
 baeckerei:{
  draw:()=>ART.baeckerei({ofenAn:true,happy:true,tray:true,kurbel:true}),
  hs:()=>[
   {n:'Frau Mehlig',r:[372,100,128,168],act:mehligTalk,no:()=>talk([['mehlig','Was soll ich denn damit, Kind?']])},
   {n:'Regal mit Marmelade',r:[466,40,160,128],act:()=>F('Frau Mehligs berühmte Marmeladengläser. Jedes mit einem roten Gummiring.')},
   {n:'Zum Marktplatz',r:[0,392,190,58],go:'markt',arrow:[40,420,'d']}]},
 werkstatt:{
  draw:()=>ART.werkstatt({person:'linsner',sees:true})+(f().helm?'':`<g transform="translate(400 222)"><path d="M-30 30 v-24 a30 30 0 0 1 60 0 v24z" ${k('brass')}/><circle cy="4" r="18" ${k('glass')}/></g>`),
  hs:()=>[
   {n:'Herr Linsner',r:[548,140,132,290],act:linsnerTalk,use:{gummi:helmBauen},no:()=>talk([['linsner','Hm, hm. Für die Taucherglocke brauche ich einen Gummiring, sonst nichts.']])},
   {n:'Zum Marktplatz',r:[0,380,140,70],go:'markt',arrow:[40,420,'l']}].concat(f().helm?[]:[{n:'Taucherglocke',r:[364,186,74,72],act:()=>F('Eine kleine Taucherglocke aus Messing. Genau meine Größe!'),use:{gummi:()=>talk([['linsner','Gib mir den Gummiring, ich bau ihn ein.']])}}])},
 see:{
  enter:()=>{if(!f().v_s){f().v_s=1;talk([['','Blubb! Ihr taucht durch den Brunnenschacht hinab in einen unterirdischen See.'],['funzel','Wow, ist das schön hier unten! Aber pass auf die Luft auf – oben links steht, wie viel wir noch haben.'],['funzel','An den Blubberquellen können wir nachtanken.']])}},
  draw:see,
  hs:()=>{const o=f();const a=[
   {n:'Blubberquelle',r:[350,380,60,50],act:luftAuf},
   {n:'Fischschwarm',r:[110,140,130,80],act:()=>F('Ein Schwarm gelber Fische. Sie kichern, wenn ich leuchte.')},
   {n:o.kneifer?'Zur Grotte':'Grotteneingang',r:[628,250,130,130],act:()=>{if(o.kneifer)return go('grotte');talk([['kneifer','Zack-zack! Hier kommt keiner durch! Das ist MEIN Höhleneingang.'],['funzel','Warum denn so grantig?'],['kneifer','Weil mein Schneckenhaus zu klein ist! Es zwickt überall. Ohne neues Haus bin ich schlecht gelaunt. Zack!']])}},
   {n:'Krebs Kneifer',r:o.kneifer?[520,350,90,80]:[650,330,90,80],act:()=>talk(o.kneifer?[['kneifer','Endlich ein Haus mit Platz! Geht ruhig durch, ihr zwei.']]:[['kneifer','Zack! Erst ein neues Haus, dann reden wir.']]),use:{muschel:()=>{drop('muschel');o.kneifer=1;render();sfx('get');talk([['kneifer','Ist die für mich?! So viel Platz! Und so schön rosa!'],['','Kneifer krabbelt flink in die große Muschel und macht den Höhleneingang frei.'],['kneifer','Bitte schön, die Grotte gehört euch. Zack!']])}},no:()=>talk([['kneifer','Zack! Damit kann ich nicht wohnen!']])},
   {n:'Zum Wrack',r:[0,230,70,140],go:'wrack',arrow:[36,300,'l']},
   {n:'Nach oben',r:[330,0,140,40],arrow:[400,40,'u'],act:()=>{N('Ihr schwimmt zurück nach oben und schnappt frische Luft.');go('markt')}}];
   if(!o.seegras)a.push({n:'Dichtes Seegras',r:[180,270,100,150],act:()=>{o.seegras=1;render();F('Ich schieb das Seegras zur Seite … da liegt eine große rosa Muschel!')}});
   else if(!o.muschel)a.push({n:'Muschel',r:[190,360,80,50],act:()=>{o.muschel=1;give('muschel');render();F('Eine große, leere Muschel. Viel zu groß für eine Schnecke – aber vielleicht genau richtig für jemand anderen.')}});
   return a}},
 grotte:{
  enter:()=>{if(!f().v_g){f().v_g=1;talk([['funzel','Die Grotte des Brunnengeists! Da hinten in der Felsspalte leuchtet etwas.'],['flossi','Blubb. Hallo. Ich bin Flossi. Ich wohne hier.']])}},
  draw:grotte,
  hs:()=>{const o=f();return [
   {n:'Felsspalte',r:[650,180,70,160],act:()=>F(o.quellstein?'Leer. Flossi hat ganze Arbeit geleistet.':'Da drin steckt ein leuchtender Stein. Aber die Spalte ist viel zu schmal für uns.')},
   {n:'Flossi',r:o.flossi?[560,220,90,70]:[440,190,90,70],act:()=>talk(o.flossi?[['flossi','Blubb. Gern geschehen.']]:[['flossi','Blubb. Durch die Spalte? Pass ich locker durch. Aber …'],['flossi',[!o.satt?'… ich hab so einen Hunger, da kann ich keine Flosse rühren.':'',!o.hell?'… und da drin ist es stockdunkel! Ohne Licht trau ich mich nicht rein.':''].filter(Boolean).join(' ')]]),
    use:{brezel:()=>{drop('brezel');o.satt=1;render();sfx('get');talk([['','Flossi mampft die – leicht matschige – Brezel in einem Happs.'],['flossi','Blubb! Lecker!']].concat(o.hell?[()=>holen()]:[['flossi','Aber in die dunkle Spalte trau ich mich trotzdem nicht. Da braucht es Licht.']]))},
     leuchtmuschel:()=>{drop('leuchtmuschel');o.hell=1;render();sfx('get');talk([['','Flossi klemmt sich die Leuchtmuschel unter die Flosse. Jetzt hat er seine eigene Taschenlampe.'],['flossi','Blubb! Jetzt seh ich alles!']].concat(o.satt?[()=>holen()]:[['flossi','Nur … mit leerem Bauch schwimmt es sich so schlecht.']]))}},no:()=>talk([['flossi','Blubb. Kann man das essen?']])},
   {n:'Leere Quelle',r:[260,340,120,50],act:()=>F('Hier sprudelt normalerweise die Quelle. Jetzt ist da nur ein leeres Loch.'),use:{quellstein:finale}},
   {n:'Blubberquelle',r:[110,370,60,50],act:luftAuf},
   {n:'Zurück zum See',r:[0,180,70,160],go:'see',arrow:[36,260,'l']},
   {n:'Seesterne',r:[540,160,100,60],act:()=>F('Zwei Seesterne kleben an der Grottenwand. Sie winken. Glaube ich.')}]}},
 wrack:{
  enter:()=>{if(!f().v_w2){f().v_w2=1;talk([['funzel','Ein altes, versunkenes Fischerboot! Und darin steht eine Truhe.'],['funzel','Vielleicht ist da etwas Nützliches drin.']])}},
  draw:wrack,
  hs:()=>{const o=f();const a=[
   {n:'Truhe',r:[400,300,130,90],act:()=>{if(o.truhe)return F('Die Truhe ist offen und leer.');talk([['','Auf dem Truhendeckel ist etwas eingeritzt:'],['','„Fische im See · Muscheln im Wrack · Seesterne in der Grotte“'],()=>FZ.lock('Zahlenschloss der Truhe','truhe',v=>{if(v==='342'){o.truhe=1;give('leuchtmuschel');render();sfx('magic');return talk([['','Klack! Der Deckel springt auf. Darin liegt eine Muschel, die von innen leuchtet!'],['funzel','Eine Leuchtmuschel! Wie eine Unterwasser-Taschenlampe.']])}render();sfx('bad');F('Klack. Nichts. Lass uns nochmal genau zählen.')})])}},
   {n:'Bootsrumpf',r:[90,170,300,200],act:()=>F('Das alte Fischerboot von Kleinbrunn. Hier unten sieht es ganz friedlich aus.')},
   {n:'Blubberquelle',r:[650,380,60,50],act:luftAuf},
   {n:'Zurück zum See',r:[730,180,70,160],go:'see',arrow:[764,260,'r']}];
   return a}}
};
function luftAuf(){f().luft=100;sfx('get');F('Blubb-blubb! Luft wieder voll.')}
function tauchen(){f().luft=100;N('Du setzt den Taucherhelm auf, Funzel kuschelt sich in die Glocke – und ihr springt in den Brunnenschacht. Platsch!');go('see')}
function geistTalk(){const o=f();
 if(o.ende)return talk([['geist','Plätscher-plätscher! Danke, ihr zwei!']]);
 if(o.geist)return talk([['geist','Blubb … mein Quellstein liegt tief unten in der Grotte. Ihr müsst tauchen!']]);
 o.geist=1;talk([['funzel','Der Brunnen ist ja ganz trocken!'],['geist','Blubb … hallo? Hier unten!'],['funzel','Huch! Wer spricht da?'],['geist','Ich bin Plätscher, der Brunnengeist. Mein Quellstein ist in eine Felsspalte gerollt, ganz tief unten in meiner Grotte. Ohne ihn sprudelt kein Wasser.'],['geist','Ihr müsstet tauchen. Aber ohne Taucherhelm geht euch da unten schnell die Luft aus.']])}
function linsnerTalk(){const o=f();
 if(o.helm)return talk([['linsner','Viel Spaß beim Tauchen! Und kommt rechtzeitig hoch zum Luftholen.']]);
 if(!o.geist)return talk([['linsner','Der Brunnen ist trocken? Seltsam. Frag doch mal am Brunnen selbst nach. Man munkelt, da wohnt jemand.']]);
 o.linsner=1;talk([['linsner','Tauchen? Da hab ich was: eine Taucherglocke. Hab ich mal für eine Laterne gebaut … rein zufällig genau deine Größe, Funzel.'],['linsner','Nur die Dichtung ist kaputt. Ein Gummiring würde reichen, dann ist sie wieder wasserdicht.']])}
function mehligTalk(){const o=f();
 if(o.gummi)return talk([['mehlig','Viel Glück beim Tauchen! Und nicht die Brezel nass werden lassen … ach, egal.']]);
 if(!o.linsner)return talk([['mehlig','Der Brunnen ist trocken? Ohne Wasser kann ich keinen Teig machen! Hoffentlich findet jemand heraus, was da los ist.']]);
 o.gummi=1;give('gummi');give('brezel');
 talk([['funzel','Frau Mehlig, haben Sie vielleicht einen Gummiring?'],['mehlig','Einen Gummiring? Hier, von meinen Marmeladengläsern hab ich hunderte.'],['mehlig','Und nimm eine Brezel mit. Wer taucht, kriegt Hunger.']])}
function helmBauen(){const o=f();drop('gummi');o.helm=1;give('helm');render();sfx('get');
 talk([['linsner','Ein Einmachgummi! Perfekt.'],['','Herr Linsner zieht den Ring über den Rand der Taucherglocke. Schnapp!'],['linsner','So, dicht wie ein Marmeladenglas. Ab mit euch zum Brunnen!']])}
function finale(){if(!FZ.gate())return;const o=f();drop('quellstein');o.ende=1;render();sfx('end');flash('#7fe0ff');meter(null);
 talk([['','Du legst den Quellstein in das leere Loch. Er leuchtet auf – und plötzlich sprudelt und gurgelt es von allen Seiten!'],['flossi','Blubb! Festhalten!'],['','Eine riesige Wasserblase trägt euch nach oben, durch den Schacht, bis hinauf in den Brunnen.'],()=>{S.scene='markt';render()},['geist','Plätscher-plätscher! Mein Brunnen sprudelt wieder!'],['mehlig','Wasser! Endlich kann ich wieder Teig kneten!'],['funzel','Und ich bin ein bisschen nass. Aber glücklich. Gut gemacht, Partner!'],()=>showEnd('Ihr habt den Brunnen in {min} wieder zum Sprudeln gebracht – mit einem Einmachgummi, einer Muschel und einer matschigen Brezel.')])}
function hint(){const o=f();
 if(!o.geist)return 'Der Brunnen ist trocken. Tipp ihn mal an – vielleicht hört uns da jemand.';
 if(!o.helm){if(!o.linsner)return 'Zum Tauchen brauchen wir Ausrüstung. Herr Linsner hat bestimmt was.';if(!o.gummi)return 'Herr Linsner braucht einen Gummiring. Frau Mehlig hat Marmeladengläser …';return 'Gib Herrn Linsner den Gummiring.'}
 if(!o.v_s)return 'Setz den Taucherhelm am Brunnen ein.';
 if((f().luft||0)<30&&WATER.includes(S.scene))return 'Schnell, zur Blubberquelle – die Luft wird knapp!';
 if(!o.kneifer){if(!o.seegras)return 'Im dichten Seegras links versteckt sich etwas.';if(!o.muschel)return 'Nimm die große Muschel mit.';return 'Kneifer sucht ein größeres Haus. Gib ihm die Muschel.'}
 if(!o.flossi){if(!o.v_g)return 'Der Weg in die Grotte ist frei.';if(!o.satt&&!o.hell)return 'Flossi passt durch die Spalte, aber er hat Hunger und Angst im Dunkeln. Brezel und Licht helfen.';if(!o.hell)return o.truhe?'Gib Flossi die Leuchtmuschel.':o.v_w2?'Die Truhe im Wrack hat ein Zahlenschloss. Zähl die Fische im See, die Muscheln im Wrack und die Seesterne in der Grotte.':'Links im See liegt ein altes Wrack. Vielleicht findet sich dort Licht für Flossi.';return 'Flossi hat Hunger. Die Brezel von Frau Mehlig!'}
 return 'Leg den Quellstein in die leere Quelle.'}

FZ.add({n:6,funken:[['see',520,80],['see',300,330],['wrack',610,110],['werkstatt',742,292],['markt',560,118]],title:'Funzel und der Brunnengeist',teaser:'Der Brunnen ist trocken. Tief unten wartet ein Geheimnis.',start:'markt',
 endTitle:'Plätscher-plätscher!',endSub:'Der Brunnen sprudelt wieder.',
 tick:dt=>{if(!WATER.includes(S.scene)||S.f.ende){if(!S.f.ende)meter(null);return}
  if(!FZ.dlgOn){S.f.luft=Math.max(0,(S.f.luft==null?100:S.f.luft)-dt/700)}
  const l=S.f.luft;meter('Luft',l,l<25);
  if(l<=0&&!FZ.dlgOn){S.f.luft=100;meter(null);go('markt');talk([['funzel','Luft alle! Schnell nach oben!'],['','Funzel zieht dich mit letzter Kraft zurück an die Oberfläche. Puh. Einfach nochmal tauchen!']])}},
 people:{geist:['Plätscher, der Brunnengeist','#7fd3ff','-36 -58 72 92',()=>geist(!!f().ende)],kneifer:['Krebs Kneifer','#ff8a8d','-50 -50 100 90',()=>crab(0,0,!!f().kneifer)],flossi:['Flossi','#ffb366','-42 -30 84 60',()=>fish(0,0,1,'orange',1)],linsner:['Herr Linsner','#9fd98b','-48 -46 96 96',()=>linsHead(true)],mehlig:['Frau Mehlig','#ff9cc2','-50 -72 100 100',()=>mehHead(true)]},
 items:{
  gummi:{n:'Einmachgummi',ic:()=>`<ellipse cx="32" cy="32" rx="22" ry="16" fill="none" stroke="#2a2630" stroke-width="10"/><ellipse cx="32" cy="32" rx="22" ry="16" fill="none" class="t-red" stroke-width="6"/>`},
  brezel:{n:'Brezel',ic:IC.brezel},
  helm:{n:'Taucherhelm',ic:()=>`<path d="M10 52 v-20 a22 22 0 0 1 44 0 v20z" ${k('brass')}/><circle cx="32" cy="34" r="13" ${k('glass')}/><path d="M26 28 l5 -5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`},
  leuchtmuschel:{n:'Leuchtmuschel',ic:()=>`<circle cx="32" cy="36" r="26" fill="#9fe7ff" opacity=".35"/>${shell(32,38,1)}`},
  muschel:{n:'Große Muschel',ic:()=>shell(32,38,1.1)},
  quellstein:{n:'Quellstein',ic:()=>`<circle cx="32" cy="32" r="26" fill="#7fe0ff" opacity=".3"/><path d="M32 8 L50 26 L42 52 L22 52 L14 26Z" fill="#7fe0ff" ${OL}/><path d="M26 20 L22 34" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`}},
 scenes,hint,
 intro:[['','Ein heißer Sommertag in Kleinbrunn.'],['funzel','Puh, ist das warm! Ein Glück, dass wir den Brunnen haben … Moment mal.'],['funzel','Der Brunnen ist ja ganz trocken! Kein Tropfen Wasser. Da stimmt was nicht.']]});
})();
