/* Teil 2 – Funzel und die lange Nacht */
'use strict';
(()=>{
const {S,k,kn,ln,tl,thick,txt,OL,stars,render,go,give,drop,has,talk,F,N,save,sfx,flash,fadeDark,showEnd,IC,linsHead,grafHead,mehHead,gans}=FZ;
const f=()=>S.f;
const dark=t=>F(t||'Zu dunkel. Da seh ich überhaupt nichts – wir brauchen mehr Licht.');

/* ---------- Figuren ---------- */
const berta=(sleep)=>`<g><ellipse cx="0" cy="0" rx="62" ry="28" ${k('white')}/><path d="M-30 -18 q14 -6 20 6 q-8 12 -22 6z M14 -10 q16 -8 24 4 q-6 14 -24 6z M-48 4 q10 -4 14 6 q-8 8 -16 0z" ${kn('cowSpot')}/>${ln('M-40 26 h16 M20 26 h16',5)}<ellipse cx="-58" cy="-24" rx="24" ry="19" ${k('white')}/><path d="M-70 -40 q-6 -10 -12 -8 M-48 -40 q6 -10 12 -8" fill="none" class="t-wood3" stroke-width="5" stroke-linecap="round"/><ellipse cx="-82" cy="-30" rx="10" ry="6" ${k('white')}/><ellipse cx="-62" cy="-12" rx="16" ry="11" ${k('cowNose')}/><circle cx="-67" cy="-12" r="2" fill="#2a2630"/><circle cx="-57" cy="-12" r="2" fill="#2a2630"/>${sleep?ln('M-66 -30 q4 3 8 0 M-50 -30 q4 3 8 0',2.4):'<circle cx="-62" cy="-30" r="3" fill="#2a2630"/><circle cx="-46" cy="-30" r="3" fill="#2a2630"/>'}</g>`;
const queen=()=>`<ellipse cx="0" cy="8" rx="20" ry="14" ${k('bee')}/>${ln('M-6 -4 v24 M6 -4 v24',5)}<ellipse cx="-8" cy="-8" rx="12" ry="8" fill="#e8f6ff" opacity=".85" ${OL}/><ellipse cx="8" cy="-8" rx="12" ry="8" fill="#e8f6ff" opacity=".85" ${OL}/><circle cx="-22" cy="2" r="11" ${k('bee')}/><circle cx="-25" cy="0" r="2.4" fill="#2a2630"/>${ln('M-26 -9 q-4 -10 -10 -10 M-20 -10 q0 -10 -4 -14',2)}<path d="M-30 -14 l3 -8 l4 5 l4 -6 l3 6 l4 -5 l2 8z" ${k('yellow')}/>`;
const bee=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="7" ry="5" ${k('bee')}/>${ln('M-2 -4 v8 M2 -4 v8',2)}<ellipse cx="0" cy="-6" rx="5" ry="3" fill="#e8f6ff" opacity=".8"/></g>`;
const hen=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse rx="14" ry="11" ${k('white')}/><path d="M-4 -12 q3 -6 6 0 q3 -6 6 0z" ${k('red')}/><path d="M12 -2 l7 2 l-7 2z" ${k('beak')}/>${ln('M2 -3 q3 2 6 0',2)}</g>`;
const mushroom=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="26" fill="#9fe7ff" opacity=".18"/><rect x="-5" y="-4" width="10" height="18" rx="4" ${k('white')}/><path d="M-16 -2 Q-16 -18 0 -18 Q16 -18 16 -2Z" ${k('mush')}/><circle cx="-5" cy="-9" r="2.5" fill="#fff"/><circle cx="6" cy="-12" r="2" fill="#fff"/></g>`;
const lantern=(x,y,lit)=>`<g transform="translate(${x} ${y})">${ln('M0 -18 V-6',2.5)}<path d="M-10 -6 h20 l-4 -6 h-12z" ${k('metal2')}/><rect x="-11" y="-6" width="22" height="26" rx="4" ${lit?k('winLit'):k('dark')}/>${lit?'<circle cx="0" cy="7" r="5" fill="#fff6c8"/>':''}<rect x="-8" y="20" width="16" height="5" rx="2" ${k('metal2')}/></g>`;

/* ---------- Szenen ---------- */
const lightsMarkt=()=>{const L=[[95,248,120],[59,166,50],[191,166,50],[189,240,60],[573,250,70],[735,135,30],[420,62,60],[400,330,70]];if(f().lampe)L.push([700,210,250]);return L};
function hof(o=f()){let s=o.day?`<rect width="800" height="450" ${kn('sky')}/><circle cx="650" cy="70" r="30" ${kn('sun')}/>`+FZ.cloud(300,60,.8):`<rect width="800" height="450" ${kn('nightSky')}/>${stars(45,11)}<circle cx="650" cy="70" r="26" ${kn('moon')}/><circle cx="661" cy="64" r="22" ${kn('nightSky')}/>`;
 s+=`<path d="M0 260 Q200 220 420 250 T800 230 V450 H0Z" ${kn('hill2')}/><rect y="360" width="800" height="90" ${kn('hill')}/><path d="M640 450 Q700 330 800 300 V330 Q730 360 700 450Z" ${kn('wood3')}/>`;
 s+=`<rect x="80" y="172" width="260" height="208" ${k('barn')}/><path d="M60 182 L210 92 L360 182Z" ${k('wood2')}/><rect x="190" y="120" width="40" height="40" ${k('dark')}/>${ln('M210 120 V160 M190 140 H230',3)}`;
 s+=`<rect x="146" y="236" width="128" height="144" ${k('dark')}/>`;
 if(o.stall)s+=`<rect x="150" y="320" width="120" height="60" ${kn('hay')}/>${ln('M160 330 l12 -10 M190 336 l10 -12 M230 330 l14 -8 M250 344 l10 -10',2)}`;
 s+=`<g transform="translate(222 346)">${berta(!o.stall)}</g>`;
 s+=`<rect x="100" y="236" width="40" height="144" ${k('barn')}/><rect x="280" y="236" width="40" height="144" ${k('barn')}/>${ln('M100 236 L140 380 M140 236 L100 380 M280 236 L320 380 M320 236 L280 380',3)}`;
 s+=`<rect x="80" y="172" width="260" height="10" ${k('white')}/>`;
 s+=`${ln('M300 196 V206',2.5)}`+lantern(300,224,o.stall);
 if(!o.eimer)s+=`<path d="M104 362 L110 398 H136 L142 362Z" ${k('metal')}/>${ln('M106 362 Q123 342 140 362',2.5)}`;
 s+=`<rect x="440" y="248" width="100" height="70" ${k('wood')}/><path d="M430 252 L490 214 L550 252Z" ${k('roofRed')}/><rect x="474" y="278" width="30" height="40" ${k('dark')}/>${ln('M450 318 V350 M530 318 V350',5)}${ln('M470 350 L500 318',4)}`;
 s+=hen(482,292)+(o.day?'':`<text class="zz" x="500" y="236" font-size="14">z z</text>`);
 if(o.heu!==undefined&&!o.heu)s+=`<ellipse cx="380" cy="388" rx="34" ry="20" ${k('hay')}/>${ln('M356 384 l10 -8 M376 380 l8 -10 M396 386 l10 -6',2)}`;
 if(o.sonnenblume===0)s+=`${thick('M420 384 V296','leaf',4)}<path d="M420 340 q-18 -4 -20 -14 q14 0 20 14z" ${k('leaf')}/>`+(o.sbOffen?Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<ellipse cx="${(420+Math.cos(a)*16).toFixed(1)}" cy="${(290+Math.sin(a)*16).toFixed(1)}" rx="9" ry="5" transform="rotate(${i*36} ${(420+Math.cos(a)*16).toFixed(1)} ${(290+Math.sin(a)*16).toFixed(1)})" ${k('yellow')}/>`}).join('')+`<circle cx="420" cy="290" r="10" ${k('trunk')}/>`:`<path d="M410 296 Q406 278 420 270 Q434 278 430 296Z" ${k('leaf')}/>${ln('M420 272 V294',1.5)}`);
 let fz='';for(let x=580;x<=800;x+=44)fz+=`<rect x="${x}" y="300" width="12" height="72" rx="2" ${k('wood3')}/>`;s+=`<rect x="570" y="314" width="230" height="10" ${k('wood3')}/><rect x="570" y="344" width="230" height="10" ${k('wood3')}/>`+fz;
 if(o.kasimir!==false&&!has('kasimir')&&!o.kasimirOben)s+=`<g transform="translate(630 300) scale(.85)">${ART.rooster(o.warm)}</g>`;
 return s}
function wald(o=f()){let s=`<rect width="800" height="450" ${kn('nightSky')}/>${stars(30,5)}`;
 s+=`<path d="M0 300 Q200 270 400 300 T800 290 V450 H0Z" ${kn('hill2')}/><rect y="380" width="800" height="70" ${kn('tree')}/>`;
 [[60,1.3],[200,1.1],[320,.9],[760,1.2]].forEach(([x,sc])=>{s+=`<g transform="translate(${x} 300) scale(${sc})"><rect x="-14" y="-200" width="28" height="240" ${k('trunk')}/><circle cx="0" cy="-200" r="70" ${k('tree')}/><circle cx="-50" cy="-160" r="44" ${k('tree')}/><circle cx="50" cy="-170" r="48" ${k('tree')}/></g>`});
 s+=`<path d="M540 400 Q560 200 560 80 L680 80 Q680 200 700 400Z" ${k('trunk')}/><circle cx="560" cy="60" r="70" ${k('tree')}/><circle cx="680" cy="50" r="76" ${k('tree')}/><circle cx="620" cy="30" r="70" ${k('tree')}/>`;
 s+=`<ellipse cx="620" cy="214" rx="44" ry="58" ${k('dark')}/>`;
 s+=`<path d="M592 250 Q592 182 620 178 Q648 182 648 250Z" ${k('hive')}/>${ln('M594 214 H646 M596 234 H644 M600 196 H640',2)}<ellipse cx="620" cy="242" rx="8" ry="5" fill="#2a2630"/>`;
 if(o.glocke===0)s+=[[262,0],[290,1],[314,0]].map(([x,j])=>`${thick(`M${x} 412 Q${x+4} 380 ${x+12} ${370-j*10}`,'leaf',3)}<path d="M${x+6} ${382-j*10} q6 -12 12 0 l2 8 h-16z" ${k('blue')}/><path d="M${x+12} ${364-j*10} q5 -10 10 0 l2 7 h-14z" ${k('blue')}/>`).join('');
 if(o.waldlicht)s+=bee(586,190,1)+bee(656,226,.9)+bee(600,264,.8)+`<g transform="translate(648 168)">${queen()}</g>`;
 s+=`<rect x="414" y="180" width="10" height="230" ${k('wood2')}/><rect x="414" y="180" width="52" height="8" ${k('wood2')}/>`+lantern(458,206,o.waldlicht);
 s+=`<path d="M380 300 H460 L472 312 L460 324 H380Z" ${k('wood3')}/>`+txt(424,317,11,'MOOSHOF');
 s+=mushroom(150,402,1)+mushroom(184,410,.7)+mushroom(640,412,1)+mushroom(672,404,.75);
 return s}

const scenes={
 markt:{lights:lightsMarkt,darkness:()=>.84,
  draw:()=>ART.markt({night:true,lamp:{lit:f().lampe,docht:f().docht},hofSign:true,blume:f().blume}),
  hs:()=>[
   {n:'Bäckerei Mehlig',r:[160,212,58,115],go:'baeckerei'},
   {n:'Werkstatt Linsner',r:[608,226,58,99],go:'werkstatt'},
   {n:'Blumenkasten',r:[34,270,122,32],act:()=>{if(f().blume)return F('Die anderen Blumen lassen wir lieber stehen.');f().blume=1;give('blume');render();F('Eine rote Blume aus Frau Mehligs Blumenkasten. Die vermisst sie bestimmt nicht.')}},
   {n:'Brunnen',r:[312,230,176,162],act:()=>F('Der Brunnen plätschert leise vor sich hin. Wenigstens einer, der wach ist.')},
   {n:'Mond',c:[420,62,34],act:()=>F('Der Mond guckt schon ganz müde. Eigentlich hätte er längst Feierabend.')},
   {n:'Straßenlaterne',r:[680,166,42,182],act:()=>F(f().lampe?'Die Laterne leuchtet hell. Gute Arbeit!':f().docht?'Ein neuer Docht ist drin. Jetzt fehlt nur noch eine Flamme da oben.':'Die Straßenlaterne ist aus. Und ihr Docht ist ganz abgebrannt.'),
    use:{schnur:()=>{if(f().docht)return F('Da ist schon ein neuer Docht drin.');f().docht=1;drop('schnur');render();F('Die Schnur wird zum neuen Docht. Jetzt brauchen wir nur noch eine Flamme da oben.')},
     stab:()=>{if(f().lampe)return F('Die brennt doch schon.');if(!f().docht)return talk([['','Funzel balanciert auf der Spitze des Stabs bis zur Laterne hinauf.'],['funzel','Da ist ja gar kein Docht drin! Ohne Docht brennt nix.']]);f().lampe=1;render();sfx('color');talk([['','Funzel balanciert auf der Spitze des Stabs hinauf und pustet ein Fünkchen in die Laterne.'],['funzel','Es werde Licht! Und schau – dahinten steht ein Wegweiser zum Mooshof.']])}}},
   {n:f().lampe?'Zum Mooshof':'Dunkler Weg',r:[690,350,110,100],act:()=>f().lampe?go('hof'):dark('Da hinten ist es stockfinster. Ohne Licht laufen wir glatt in den Brunnen.'),arrow:f().lampe?[760,410,'r']:null},
   {n:f().lampe?'Zum Turm':'Dunkler Weg',r:[724,90,76,200],act:()=>f().lampe?go('turmtor'):dark(),arrow:f().lampe?[770,250,'r']:null}].map(h=>{if(!h.arrow)delete h.arrow;return h})},
 baeckerei:{
  enter:()=>{if(!f().v_b){f().v_b=1;mehligTalk()}},
  draw:()=>ART.baeckerei({ofenAn:true,kurbel:true,happy:true,night:true,tray:true,becher:f().warm&&!f().warmWeg}),
  hs:()=>[
   {n:'Frau Mehlig',r:[372,100,128,168],act:mehligTalk,use:{honigmilch:erwaermen,milch:()=>talk([['mehlig','Milch allein? Für einen heiseren Hahn braucht es Honig dazu, Schätzchen!']]),honig:()=>talk([['mehlig','Honig allein klebt nur im Schnabel. Misch ihn mit Milch!']])},no:()=>talk([['mehlig','Was soll ich denn damit, Kind?']])},
   {n:'Ofen',r:[30,80,240,250],act:()=>F('Der Ofen bullert. Frau Mehlig backt schon fürs Frühstück – falls die Sonne je aufgeht.'),use:{honigmilch:erwaermen}},
   {n:'Fenster',r:[300,44,124,92],act:()=>F('Draußen: Mond und Sterne. Dabei sollte jetzt längst die Sonne scheinen.')},
   {n:'Zum Marktplatz',r:[0,392,190,58],go:'markt',arrow:[40,420,'d']}]},
 werkstatt:{
  enter:()=>{if(!f().v_w){f().v_w=1;linsnerTalk()}},
  draw:()=>ART.werkstatt({person:'linsner',sees:true,cap:true,kerze:true,stab:!f().stab,schubOffen:f().schubOffen,schnur:!f().schnur}),
  lights:()=>[[447,215,330],[610,200,180],[294,214,150]],darkness:()=>.55,
  hs:()=>{const a=[
   {n:'Herr Linsner',r:[548,140,132,290],act:linsnerTalk,no:()=>talk([['linsner','Gähn … Ich bin noch nicht ganz wach. Was soll ich damit?']])},
   {n:'Schublade',r:[208,290,128,60],act:()=>{if(!f().schubOffen){f().schubOffen=1;render();sfx('step');return F('In der Schublade liegt wieder eine lange Schnur. Herr Linsner hat wohl Nachschub besorgt.')}if(!f().schnur){f().schnur=1;give('schnur');render();return F('Die Schnur nehmen wir mit.')}F('Leer – bis auf drei Schrauben und einen Keks-Krümel.')}},
   {n:'Kerze',r:[430,196,34,70],act:()=>F('Eine Kerze. Gemütlich, aber für die Straßenlaterne viel zu kurz.')},
   {n:'Zum Marktplatz',r:[0,380,160,70],go:'markt',arrow:[40,420,'l']}];
   if(!f().stab)a.push({n:'Laternenstab',r:[704,20,44,330],act:()=>{if(!f().linsnerOk)return F('Ein langer Stab mit Haken. Sollten wir nicht erst Herrn Linsner fragen?');f().stab=1;give('stab');render();talk([['','Funzel klettert flink auf die Spitze des Laternenstabs.'],['funzel','Hui, ist das hoch hier oben! Jetzt komm ich an jede Laterne ran.']])}});
   return a}},
 hof:{lights:()=>{const L=[[650,70,90],[630,280,140],[490,300,70]];if(f().stall)L.push([300,240,250]);return L},darkness:()=>.84,
  enter:()=>{if(!f().v_h){f().v_h=1;talk([['funzel','Der Mooshof. Da hinten auf dem Zaun sitzt Kasimir, der Hahn!'],['funzel','Und hörst du? Kein Kikeriki. Nur ein ganz leises Krächzen.']])}},
  draw:hof,
  hs:()=>{const a=[
   {n:'Stalllaterne',r:[280,196,42,60],act:()=>F(f().stall?'Die Stalllaterne leuchtet. Jetzt sieht man den ganzen Stall.':'Eine Stalllaterne. Aus. Viel zu hoch für meine kurzen Beinchen.'),use:{stab:()=>{if(f().stall)return F('Die brennt doch schon.');f().stall=1;render();sfx('color');talk([['','Funzel hüpft vom Stab zur Stalllaterne – pff! – und schon leuchtet der ganze Stall.'],['berta','Muuuh? Wer hat denn das Licht angemacht?']])}}},
   {n:'Kuh Berta',r:[140,290,150,90],act:()=>{if(!f().stall)return talk([['berta','Muuuh? Wer ist da? Ich seh die Hand vor dem Huf nicht.']]);if(!f().satt)return talk([['berta','Muuuh. Milch? Erst Frühstück! Mein Magen knurrt lauter als Kasimir kräht.'],['berta','Da hinten neben der Scheune liegt doch Heu …']]);talk([['berta','Muuuh. Milch? Gern. Aber nicht ins Stroh, bitte – hast du was zum Auffangen?']])},use:{heu:()=>{drop('heu');f().satt=1;render();talk([['','Berta mampft das Heu. Mampf, mampf, mampf.'],['berta','Muuuh! Herrlich. Jetzt hab ich wieder Milch für dich.']])},eimer:()=>{if(!f().stall)return talk([['berta','Im Dunkeln? Da trifft man den Eimer nie. Muuh.']]);if(!f().satt)return talk([['berta','Muuuh! Mit leerem Bauch gibt es keine Milch. Erst Frühstück, bitte!']]);drop('eimer');f().milch=1;give('milch');talk([['','Ritsch, ratsch – Berta gibt einen halben Eimer frische Milch.'],['berta','Bitte schön. Und grüß Kasimir, der arme Kerl.']])}},no:()=>talk([['berta','Muuh? Das kann man ja nicht mal fressen.']])},
   {n:'Heuhaufen',r:[344,368,72,42],act:()=>{if(!f().stall)return dark();if(f().heu)return F('Nur noch ein paar Halme. Den Rest hat Berta.');f().heu=1;give('heu');render();F('Ein dicker Arm voll duftendes Heu.')}},
   {n:'Sonnenblume',r:[400,262,42,122],act:()=>{const o=f();if(!o.stall)return dark();if(o.sonnenblume)return F('Da wächst bestimmt bald eine neue.');if(!o.sbOffen)return F('Eine Sonnenblume. Ihre Blüte ist fest zugeklappt – sie wartet auf die Sonne. Oder auf etwas, das so ähnlich leuchtet …');o.sonnenblume=1;give('sonnenblume');render();F('Die gelbe Sonnenblume kommt mit.')},
    use:{stab:()=>{const o=f();if(o.sbOffen||o.sonnenblume)return F('Die ist doch schon offen.');o.sbOffen=1;render();sfx('color');talk([['','Funzel schwebt auf dem Stab ganz nah an die Sonnenblume heran und strahlt, so hell sie kann.'],['funzel','Guten Morgen, Blümchen! Ich bin zwar nicht die Sonne, aber fast!'],['','Langsam, ganz langsam klappt die Sonnenblume ihre gelben Blätter auf.']])}}},
   {n:'Hühnerstall',r:[428,212,124,140],act:()=>talk([['huhn','Gaaack! Ruhe da draußen, es ist Nacht! … Oder Morgen? Gack, egal. Wir schlafen.']])},
   {n:'Zum Marktplatz',r:[0,300,80,150],go:'markt',arrow:[40,400,'l']},
   {n:'Zum Wald',r:[700,250,100,90],go:'wald',arrow:[760,280,'r']}];
   if(!f().eimer)a.push({n:'Eimer',r:[96,340,56,64],act:()=>{if(!f().stall)return dark();f().eimer=1;give('eimer');render();F('Ein leerer Milcheimer. Der kommt mit.')}});
   if(!has('kasimir')&&!f().kasimirOben)a.push({n:'Kasimir',r:[586,190,110,122],act:kasimirTalk,use:{warm:kasimirHeilen,honigmilch:()=>talk([['kasimir','Krrchz … kalte Milch? Brrr. Warm muss sie sein, sonst hilft sie nicht.']]),milch:()=>talk([['kasimir','Krrchz … Milch allein? Da fehlt was Süßes.']])},no:()=>talk([['kasimir','Krrrchz … nein danke.']])});
   return a}},
 wald:{lights:()=>{const L=[[165,400,100],[655,405,100],[80,40,60]];if(f().waldlicht)L.push([458,220,280]);return L},darkness:()=>.86,
  enter:()=>{if(!f().v_wa){f().v_wa=1;talk([['funzel','Huch, ist das finster hier im Wald. Nur die Leuchtpilze glimmen ein bisschen.'],['funzel','Da drüben am Wegweiser hängt eine Laterne.']])}},
  draw:wald,
  hs:()=>[
   {n:'Waldlaterne',r:[436,180,48,60],act:()=>F(f().waldlicht?'Die Waldlaterne leuchtet. Jetzt sieht man sogar den hohlen Baum da drüben.':'Eine Laterne am Wegweiser. Ganz schön weit oben.'),use:{stab:()=>{if(f().waldlicht)return F('Die leuchtet doch schon.');f().waldlicht=1;render();sfx('color');talk([['','Funzel zündet die Waldlaterne an. Licht fällt auf einen hohlen Baum – und darin summt es!'],['funzel','Ein Bienenstock! Und eine Biene mit Krönchen.']])}}},
   {n:'Bienenstock',r:[560,150,130,130],act:()=>{if(!f().waldlicht)return dark('Da drüben summt es ganz leise. Aber es ist viel zu dunkel.');if(f().honig)return talk([['biene','Bsss. Schlaf gut – oder wach gut. Was auch immer gerade dran ist.']]);talk([['biene','Bsss! Wer weckt uns mitten in der Nacht?'],['funzel','Eigentlich ist es schon Morgen, Frau Königin. Wir bräuchten ein bisschen Honig – für Kasimir, den Hahn.'],['biene','Honig gibt es nur für Freunde. Und Freunde bringen Blumen. Bsss.'],['biene','Drei Blumen, bitte: eine rote, eine gelbe und eine blaue. Wie die Farben von Kleinbrunn!']].concat(bluemchen()?[['biene',`${bluemchen()} von 3 hab ich schon. Bsss!`]]:[]))},use:{blume:()=>blumeGeben('blume','rote'),sonnenblume:()=>blumeGeben('sonnenblume','gelbe'),glockenblume:()=>blumeGeben('glockenblume','blaue')},no:()=>talk([['biene','Bsss! Damit können wir nichts anfangen.']])},
   {n:'Glockenblumen',r:[248,340,90,80],act:()=>{const o=f();if(!o.waldlicht)return dark('Da unten wächst irgendwas. Aber es ist viel zu dunkel.');if(o.glocke)return F('Die anderen Glockenblumen lassen wir stehen.');o.glocke=1;give('glockenblume');render();F('Eine blaue Glockenblume. Wenn man ganz genau hinhört, bimmelt sie.')}},
   {n:'Leuchtpilze',c:[165,400,40],act:()=>F('Leuchtpilze! Hübsch, aber leider nur ein ganz kleines Licht.')},
   {n:'Zum Mooshof',r:[0,300,100,150],go:'hof',arrow:[40,400,'l']}]},
 turmtor:{lights:()=>[[460,160,240],[150,70,60],[672,330,90]],darkness:()=>.8,
  draw:()=>ART.turmtor({night:true,torOffen:true,gansSchlaeft:true,key:false,schild2:true}),
  hs:()=>[
   {n:'Gertrud',r:[612,262,142,146],act:()=>F('Gertrud schläft tief und fest. Psst – nicht wecken.')},
   {n:'In den Turm',r:[382,170,156,214],act:()=>{N('Ihr steigt die lange Wendeltreppe hinauf …');go('turmspitze')}},
   {n:'Schild',r:[62,240,136,74],act:()=>F('„WILLKOMMEN! – Graf G.“ Seit Graf Grauschleier eine rosarote Brille trägt, ist er viel netter.')},
   {n:'Zum Marktplatz',r:[0,320,90,130],go:'markt',arrow:[40,410,'l']}]},
 turmspitze:{lights:()=>[[250,190,200],[560,170,170]],darkness:()=>f().sonne?0:.6,
  draw:()=>ART.turmspitze({ende:true,cap:true,night:!f().sonne,kasimir:f().kasimirOben,kraeht:f().kasimirOben}),
  hs:()=>[
   {n:'Graf Grauschleier',r:[478,52,170,376],act:grafTalk,use:{kasimir:finale},no:()=>talk([['graf','Gähn. Was soll ich denn damit um diese Uhrzeit?']])},
   {n:'Fenster',c:[250,190,112],act:()=>F(f().sonne?'Die Sonne ist da! Ganz Kleinbrunn blinzelt.':'Von hier oben sieht man ganz Kleinbrunn. Der höchste Punkt im Ort!'),use:{kasimir:finale}},
   {n:'Treppe runter',r:[0,384,150,66],go:'turmtor',arrow:[40,420,'d']}]}
};

function mehligTalk(){
 if(f().warm)return talk([['mehlig','Lauf, Kind! Die Honigmilch wird sonst kalt.']]);
 if(f().heiser)return talk([['mehlig','Heiser, der Kasimir? Da hilft nur warme Honigmilch, das weiß jedes Kind!'],['mehlig','Milch gibt dir Berta im Stall, Honig haben die Bienen im Wald. Und warm machen kann ich sie dir hier im Ofen.']]);
 talk([['mehlig','Guten Morgen, ihr zwei! Ja, MORGEN – laut Kirchturmuhr ist es schon acht. Aber draußen ist es stockfinster!'],['mehlig','Ich weiß auch, warum: Kasimir, der Hahn vom Mooshof, hat nicht gekräht. Ohne sein Kikeriki bleibt in Kleinbrunn die Sonne im Bett. So war das schon immer.'],['mehlig','Der Mooshof liegt rechts hinter dem Marktplatz. Aber im Dunkeln findet ihr da nie hin – und die Straßenlaterne ist auch aus.'],['funzel','Ich bin zwar eine Laterne, aber so weit reicht mein kleines Licht nicht. Wer zündet denn sonst die Laternen an?'],['mehlig','Der Nachtwächter, mit seinem langen Laternenstab. Aber den hat er Herrn Linsner zum Reparieren gebracht.']])}
function linsnerTalk(){
 if(f().linsnerOk)return talk([['linsner','Gähn … Viel Glück da draußen. Ich koch mir erstmal einen Kaffee.']]);
 f().linsnerOk=1;
 talk([['linsner','Na sowas, Besuch um diese Zeit? … Was, schon acht? Und immer noch dunkel? Na, so was.'],['linsner','Den Laternenstab vom Nachtwächter hab ich repariert, der lehnt da hinten an der Wand. Aber Streichhölzer hab ich keine mehr.'],['funzel','Hallo-ho? Ich bin eine LATERNE! Wenn du mich auf den Stab setzt, komm ich an jede Lampe ran.'],['linsner','Ha! Na dann – nimm ihn ruhig mit.']])}
function kasimirTalk(){f().heiser=1;
 if(f().warm&&has('warm'))return talk([['kasimir','Krrchz … riecht das nach … Honigmilch?']]);
 talk([['kasimir','Kikeri … krrrchz … *hust hust*'],['funzel','Kasimir? Was ist denn los mit dir?'],['kasimir','Gestern beim großen Fest hab ich die ganze Nacht mitgesungen. Und jetzt ist meine Stimme weg! Krrchz.'],['kasimir','Ohne mein Kikeriki weckt keiner die Sonne. Oh weh, oh weh!']])}
function erwaermen(){drop('honigmilch');f().warm=1;give('warm');render();talk([['mehlig','Honigmilch! Genau das Richtige. Einen Moment …'],['','Frau Mehlig stellt den Becher in den warmen Ofen. Kurz darauf dampft es herrlich.'],['mehlig','Bitte schön, schön warm. Und jetzt schnell zu Kasimir!']])}
function kasimirHeilen(){drop('warm');f().geheilt=1;render();sfx('crow');
 talk([['','Kasimir schlürft die warme Honigmilch. Schlürf … schlürf … ahhh.'],['kasimir','Kikeri-KI! Kikeri-KIII! Meine Stimme ist wieder da!'],['kasimir','Aber die Sonne hört mich nur, wenn ich vom höchsten Punkt in ganz Kleinbrunn krähe. Und im Dunkeln find ich den Weg dahin nicht.'],['funzel','Der höchste Punkt? Das ist der Turm vom Grafen! Komm mit, ich leuchte dir.'],()=>give('kasimir'),['','Kasimir hüpft dir auf den Arm.']])}
function grafTalk(){if(f().sonne)return talk([['graf','So ein schöner Morgen! Und alles in Rosarot. Herrlich!']]);
 if(has('kasimir'))return talk([['graf','Gähn … Ein Hahn? In meinem Turm? … Ach so, die Sonne! Natürlich, nur zu – das Fenster ist der höchste Punkt im ganzen Ort.']]);
 talk([['graf','Hmpf? Wer ist da? Es ist dunkel, also schlafe ich. Gute Nacht!'],['funzel','Herr Graf, die Sonne geht nicht auf! Kasimir hat nicht gekräht.'],['graf','Kasimir? Der Hahn vom Mooshof? Dann bringt ihn halt her. Hier oben hört ihn die Sonne bestimmt. Gähn.']])}
function finale(){if(!FZ.gate())return;drop('kasimir');f().kasimirOben=1;render();save();
 talk([['','Der Graf öffnet das große runde Fenster. Kasimir flattert auf den Sims, plustert sich auf und holt tief Luft …'],()=>{sfx('crow');sfx('end')},['kasimir','KIKERIKIIIIIIII!'],()=>{fadeDark(3500);setTimeout(()=>{f().sonne=1;render();save()},3600)},['','Ganz langsam wird der Himmel hell. Erst rosa, dann orange – und dann blinzelt die Sonne über die Hügel.'],['graf','Ein Sonnenaufgang! Und durch meine rosarote Brille sieht er doppelt so schön aus.'],['kasimir','Kikeriki! Entschuldigung für die Verspätung, liebe Sonne!'],['funzel','Guten Morgen, Kleinbrunn! Endlich kann ich mal Pause machen. Gut gemacht, Partner!'],()=>{f().sonne=1;render();showEnd('Ihr habt in {min} die Sonne geweckt – mit warmer Honigmilch und einem sehr lauten Hahn.')}])}
const BL=['blume','sonnenblume','glockenblume'];
const bluemchen=()=>BL.filter(b=>f()['b_'+b]).length;
function blumeGeben(id,farbe){const o=f();if(!o.waldlicht)return dark();drop(id);o['b_'+id]=1;render();sfx('get');
 const n=bluemchen();if(n<3)return talk([['biene',`Oh, eine ${farbe} Blume! Wie aufmerksam. Bsss!`],['biene',`Das ist Nummer ${n}. Noch ${3-n} – dann gibt es Honig.`]]);
 o.honig=1;give('honig');render();talk([['biene',`Und jetzt auch noch die ${farbe}! Rot, Gelb und Blau – ein Strauß wie ein Regenbogen. Bsss!`],['','Die Bienen schwirren kurz in ihren Stock und bringen eine dicke Honigwabe.'],['biene','Hier, für den heiseren Hahn. Gute Besserung!']])}
function hint(){const o=f();
 if(!o.v_b)return 'Frau Mehligs Bäckerei ist hell erleuchtet. Vielleicht weiß sie, warum es nicht hell wird.';
 if(!o.lampe){
  if(!o.stab)return o.linsnerOk?'Nimm den Laternenstab mit, der in Herrn Linsners Werkstatt an der Wand lehnt.':'Der Laternenstab ist bei Herrn Linsner. Bei ihm brennt noch Licht.';
  if(!o.docht)return has('schnur')?'Die Schnur gibt einen prima neuen Docht für die Straßenlaterne.':'Die Straßenlaterne braucht einen neuen Docht. In Herrn Linsners Schublade lag doch immer eine Schnur …';
  return 'Mit dem Laternenstab kommst du an die Straßenlaterne heran.'}
 if(!o.v_h)return 'Die Laterne leuchtet. Rechts unten geht es zum Mooshof.';
 if(!o.heiser)return 'Sprich mal mit Kasimir auf dem Zaun.';
 if(!has('warm')&&!o.geheilt){
  if(!o.milch){if(!o.stall)return 'Im Stall ist es zu dunkel. Zünde die Stalllaterne mit dem Laternenstab an.';if(!o.satt)return has('heu')?'Gib Berta das Heu zum Frühstück.':'Berta hat Hunger. Neben der Scheune liegt ein Heuhaufen.';if(!o.eimer)return 'Neben dem Stalltor steht ein Eimer.';return 'Berta gibt Milch, wenn du ihr den Eimer hinhältst.'}
  if(!o.honig){if(!o.waldlicht)return 'Im Wald ist es zu dunkel. Zünde die Laterne am Wegweiser an.';const h=BL.filter(b=>has(b));if(h.length)return 'Schenk der Bienenkönigin die Blume'+(h.length>1?'n':'')+'.';
   if(!o.blume&&!o.b_blume)return 'Die Bienen wollen eine rote Blume. In Frau Mehligs Blumenkasten am Marktplatz blühen welche.';
   if(!o.sonnenblume&&!o.b_sonnenblume)return o.sbOffen?'Die Sonnenblume auf dem Mooshof ist offen. Pflück sie!':'Auf dem Mooshof wächst eine Sonnenblume. Sie öffnet sich nur, wenn etwas sie hell anstrahlt – wie wär es mit Funzel auf dem Laternenstab?';
   if(!o.glocke)return 'Fehlt noch eine blaue Blume. Im Wald, gleich neben dem Weg, wachsen Glockenblumen.';
   return 'Bring der Bienenkönigin die Blumen.'}
  if(has('milch')&&has('honig'))return 'Misch Milch und Honig: Wähl eins davon aus und tipp aufs andere.';
  if(has('honigmilch'))return 'Kalte Honigmilch hilft nicht. Frau Mehlig kann sie im Ofen warm machen.'}
 if(has('warm'))return 'Schnell, bring Kasimir die warme Honigmilch!';
 if(has('kasimir'))return 'Kasimir muss vom höchsten Punkt im Ort krähen: oben im Turm vom Grafen, am Fenster.';
 return 'Wir haben es fast geschafft!'}

window.ART2={hof,wald,berta,queen,hen,bee,lantern,mushroom};
const kasPic=()=>`<g transform="translate(0 0)">${ART.rooster(true)}</g>`;
FZ.add({n:2,funken:[['markt',560,118],['hof',60,200],['wald',300,140],['werkstatt',120,60],['turmtor',600,120]],title:'Funzel und die lange Nacht',teaser:'Die Sonne will einfach nicht aufgehen.',start:'markt',
 init:()=>{const o=S.f;if(o.heu===undefined){o.heu=0;o.sonnenblume=0;o.glocke=0}},
 endTitle:'Guten Morgen!',endSub:'Die Sonne scheint wieder über Kleinbrunn.',
 people:{
  kasimir:['Kasimir','#f28a24','-16 -96 80 80',kasPic],
  berta:['Kuh Berta','#e9e2d6','-110 -60 70 70',()=>berta(false)],
  biene:['Bienenkönigin','#ffcf33','-42 -32 56 56',queen],
  huhn:['Die Hühner','#f5deb3','-24 -26 48 48',()=>hen(0,0)],
  linsner:['Herr Linsner','#9fd98b','-48 -62 96 96',()=>linsHead(true,true)],
  graf:['Graf Grauschleier','#c9c3d4','-50 -70 100 110',()=>grafHead(true,true)]},
 items:{
  stab:{n:'Laternenstab mit Funzel',ic:()=>`${thick('M10 58 L46 14','wood2',5)}<g transform="translate(30 -2) scale(.55)">${FZ.funzelSVG({happy:true})}</g>`},
  schnur:{n:'Schnur',ic:IC.schnur},
  blume:{n:'Rote Blume',ic:()=>`${thick('M32 60 V30','leaf',3)}<path d="M32 46 q-14 -2 -16 -12 q12 0 16 12z" ${k('leaf')}/>${[[0,-12],[11,-4],[7,9],[-7,9],[-11,-4]].map(([x,y])=>`<circle cx="${32+x}" cy="${22+y}" r="8" ${k('red')}/>`).join('')}<circle cx="32" cy="22" r="5" ${k('yellow')}/>`},
  sonnenblume:{n:'Sonnenblume',ic:()=>`${thick('M32 62 V34','leaf',3)}`+Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,x=(32+Math.cos(a)*14).toFixed(1),y=(24+Math.sin(a)*14).toFixed(1);return `<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" transform="rotate(${i*36} ${x} ${y})" ${k('yellow')}/>`}).join('')+`<circle cx="32" cy="24" r="9" ${k('trunk')}/>`},
  glockenblume:{n:'Glockenblume',ic:()=>`${thick('M24 62 Q28 34 40 18','leaf',3)}<path d="M26 40 q7 -14 14 0 l2 9 h-18z" ${k('blue')}/><path d="M36 20 q6 -12 12 0 l2 8 h-16z" ${k('blue')}/>`},
  heu:{n:'Heu',ic:()=>`<ellipse cx="32" cy="42" rx="24" ry="14" ${k('hay')}/>${ln('M16 40 l10 -10 M30 38 l8 -12 M42 42 l10 -8',2)}`},
  eimer:{n:'Leerer Eimer',ic:()=>`<path d="M14 24 L20 58 H44 L50 24Z" ${k('metal')}/>${ln('M16 24 Q32 2 48 24',3)}<ellipse cx="32" cy="24" rx="18" ry="5" ${k('metal2')}/>`},
  milch:{n:'Eimer Milch',ic:()=>`<path d="M14 24 L20 58 H44 L50 24Z" ${k('metal')}/>${ln('M16 24 Q32 2 48 24',3)}<ellipse cx="32" cy="24" rx="18" ry="5" ${k('white')}/>`},
  honig:{n:'Honigwabe',ic:()=>[[24,22],[40,22],[16,36],[32,36],[48,36],[24,50],[40,50]].map(([x,y])=>`<path d="M${x} ${y-9} l8 4.5 v9 l-8 4.5 l-8 -4.5 v-9z" ${k('hive')}/>`).join('')},
  honigmilch:{n:'Kalte Honigmilch',ic:()=>`<rect x="16" y="20" width="28" height="36" rx="6" ${k('white')}/>${ln('M44 28 q10 0 10 10 q0 10 -10 10',3.5)}<ellipse cx="30" cy="22" rx="12" ry="3.5" ${k('hive')}/>`},
  warm:{n:'Warme Honigmilch',ic:()=>`<rect x="16" y="24" width="28" height="34" rx="6" ${k('white')}/>${ln('M44 32 q10 0 10 10 q0 10 -10 10',3.5)}<ellipse cx="30" cy="26" rx="12" ry="3.5" ${k('hive')}/>${tl('M24 18 q4 -6 0 -12 M34 18 q4 -6 0 -12','white',2.5)}`},
  kasimir:{n:'Kasimir',ic:()=>`<g transform="translate(26 54) scale(.55)">${ART.rooster(false)}</g>`}},
 recipes:{'honig+milch':()=>{drop('honig');drop('milch');give('honigmilch');F('Honig in die Milch, einmal umrühren – fertig ist die Honigmilch. Nur leider eiskalt.')}},
 scenes,hint,
 intro:[['','Kleinbrunn, ein paar Tage nach dem großen Farbenfest.'],['funzel','Psst, Partner! Aufwachen! Laut Kirchturmuhr ist es schon acht …'],['funzel','… aber draußen ist es stockfinster! Die Sonne ist einfach nicht aufgegangen.'],['funzel','Die Straßenlaternen sind aus, nur in der Bäckerei brennt Licht. Lass uns mal Frau Mehlig fragen.']]});
})();
