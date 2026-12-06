/* Teil 7 – Funzel im Mäuseland */
'use strict';
(()=>{
const {S,k,kn,ln,tl,thick,txt,OL,render,go,give,drop,has,talk,F,N,save,sfx,flash,showEnd,linsHead,gear}=FZ;
const f=()=>S.f;

/* ---------- Figuren ---------- */
const maus=(x,y,s=1,o={})=>`<g transform="translate(${x} ${y}) scale(${s})">${thick('M24 10 Q60 20 56 -10','pink',3)}<ellipse cx="0" cy="0" rx="28" ry="32" ${k(o.kleid||'stone')}/>${o.schuerze?`<path d="M-16 -10 Q0 -16 16 -10 L18 24 L-18 24Z" ${k('white')}/>`:''}<circle cx="-22" cy="-52" r="16" ${k('stone')}/><circle cx="-22" cy="-52" r="9" ${kn('ear')}/><circle cx="22" cy="-52" r="16" ${k('stone')}/><circle cx="22" cy="-52" r="9" ${kn('ear')}/><ellipse cx="0" cy="-36" rx="22" ry="20" ${k('stone')}/><circle cx="-8" cy="-40" r="3" fill="#2a2630"/><circle cx="8" cy="-40" r="3" fill="#2a2630"/><circle cx="0" cy="-28" r="4" ${k('pink')}/>${ln('M-6 -28 l-18 -4 M-6 -26 l-18 4 M6 -28 l18 -4 M6 -26 l18 4',1.3)}${ln(o.froh?'M-5 -21 Q0 -16 5 -21':'M-5 -18 Q0 -22 5 -18',1.8)}</g>`;
const kreisel=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="26" ry="9" ${k('blue')}/>${[-8,8].map(a=>`<circle cx="${a}" cy="-1" r="2.6" fill="#2a2630"/>`).join('')}${thick('M0 -30 V14','wood3',3)}</g>`;

const kater=(x,y,bell)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="70" ry="34" ${k('orange')}/>${ln('M-40 -20 q10 8 0 18 M-10 -28 q10 8 0 22 M20 -26 q10 8 0 20',3).replace(/#2a2630/g,'#b4561a')}<path d="M60 10 Q100 0 90 -30 Q84 -42 76 -30 Q84 -6 54 0Z" ${k('orange')}/><circle cx="-62" cy="-14" r="28" ${k('orange')}/><path d="M-84 -32 L-80 -58 L-66 -38Z M-56 -40 L-44 -60 L-40 -34Z" ${k('orange')}/>${ln('M-74 -16 q5 4 10 0 M-58 -16 q5 4 10 0',2.5)}<circle cx="-66" cy="-4" r="3" ${k('pink')}/>${ln('M-72 -2 l-16 -2 M-72 0 l-16 4 M-60 -2 l16 -2 M-60 0 l16 4',1.3)}${bell?`${thick('M-86 6 Q-62 22 -38 4','red',4)}<circle cx="-62" cy="22" r="8" ${k('yellow')}/>`:''}<text class="zz" x="-50" y="-60" font-size="18">z z</text></g>`;
function werkstattGross(){const o=f();let s=ART.werkstatt({person:'linsner',sees:true,schubOffen:o.schub,schnur:!o.schnur});s+=kater(150,420,o.glocke);
 if(!o.zahnstocher)s+=`<rect x="404" y="244" width="40" height="20" rx="4" ${k('red')}/>${ln('M410 242 L440 236',2)}`;
 s+=`<path d="M720 450 V420 a14 14 0 0 1 28 0 V450Z" fill="#1c1418" ${OL}/>`;
 if(o.ende)s+=maus(734,440,.3,{froh:true});
 return s}
function bank(){const o=f();let s=`<rect width="800" height="450" ${kn('floor')}/>`;
 let pl='';for(let y=120;y<450;y+=110)pl+=`M0 ${y} H800 `;s+=`<path d="${pl}" class="t-wood2" stroke-width="5"/><path d="M200 120 V230 M520 230 V340 M340 340 V450" class="t-wood2" stroke-width="5"/>`;
 s+=`<rect x="0" y="0" width="800" height="70" ${k('wood2')}/><rect x="0" y="62" width="800" height="12" ${k('wood')}/>`;
 s+=`<rect x="60" y="0" width="110" height="450" ${k('wood2')}/><path d="M80 0 V450 M140 0 V450" class="t-wood" stroke-width="3"/>`;
 s+=`<rect x="560" y="74" width="240" height="376" ${k('wood3')}/><rect x="560" y="330" width="240" height="40" ${k('wood')}/>`;
 s+=`<path d="M610 450 V340 a60 60 0 0 1 120 0 V450Z" fill="#1c1418" ${OL}/><rect x="626" y="352" width="88" height="98" rx="40" ${k('wood')}/><circle cx="700" cy="404" r="5" ${k('brass')}/>`;
 if(!o.radiert)s+=`<g transform="translate(600 330) rotate(-6)"><rect x="0" y="0" width="160" height="100" rx="14" ${k('pink')}/><rect x="96" y="0" width="64" height="100" rx="14" ${k('blue')}/></g>`;else s+=`<g transform="translate(450 370) rotate(-20)"><rect x="0" y="0" width="140" height="80" rx="14" ${k('pink')}/><rect x="84" y="0" width="56" height="80" rx="14" ${k('blue')}/></g>`;
 if(!o.nadel)s+=`${thick('M220 410 L480 330','metal',6)}<circle cx="480" cy="330" r="16" ${k('red')}/>`;
 if(!o.knopf)s+=`<g transform="translate(300 250)"><ellipse rx="70" ry="26" ${k('blue')}/><ellipse rx="54" ry="18" fill="none" stroke="#2a2630" stroke-width="2"/>${[[-14,-5],[14,-5],[-14,5],[14,5]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="6" ry="3" fill="#2a2630"/>`).join('')}</g>`;
 s+=`<g transform="translate(470 200)"><circle r="26" fill="#b8b4bf" opacity=".9"/><circle cx="22" cy="-10" r="18" fill="#c9c5cf"/><circle cx="-18" cy="8" r="16" fill="#c9c5cf"/></g>`;
 s+=`<path d="M380 430 l18 -14 l22 10 l-12 18z" ${k('brezel')}/>`;
 return s}
function mausloch(){const o=f();let s=`<rect width="800" height="450" ${kn('wood3')}/><path d="M0 0 H800 V60 Q400 120 0 60Z" ${kn('wood2')}/><rect y="370" width="800" height="80" ${kn('floor')}/>`;
 s+=`<rect x="80" y="110" width="140" height="10" ${k('wood2')}/><circle cx="110" cy="96" r="14" ${k('yellow')}/><rect x="140" y="82" width="22" height="28" rx="4" ${k('glass')}/><circle cx="190" cy="100" r="9" ${k('red')}/>`;
 s+=`<rect x="60" y="300" width="170" height="70" rx="6" ${k('red')}/><rect x="72" y="290" width="146" height="20" rx="6" ${k('white')}/>`+txt(145,345,16,'STREICHHÖLZER','white');
 s+=`<path d="M300 370 L310 300 Q340 286 370 300 L380 370Z" ${k('metal')}/>${[310,330,350,370].map(x=>`<circle cx="${x-6}" cy="${330}" r="3" fill="#6d6964"/>`).join('')}<ellipse cx="340" cy="300" rx="34" ry="8" ${k('metal2')}/>`;
 s+=`<path d="M420 370 L480 330 L540 370Z" ${k('yellow')}/><circle cx="470" cy="356" r="5" ${kn('hive')}/><circle cx="500" cy="362" r="4" ${kn('hive')}/>`;
 if(!o.zahnrad)s+=`<g transform="translate(660 250)">${o.kreisel?'':'<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite" additive="sum"/>'}${gear(0,0,70)}</g>`;
 s+=maus(520,370,.9,{kleid:'purple',schuerze:true,froh:!!o.zahnrad});
 if(o.kreisel){s+=kreisel(640,350,1.2)+maus(600,380,.5,{kleid:'green',froh:true})+maus(700,382,.5,{kleid:'orange',froh:true})}
 else s+=maus(640,330,.5,{kleid:'green',froh:true})+maus(700,250,.5,{kleid:'orange',froh:true});
 return s}

const scenes={
 werkstatt:{
  draw:werkstattGross,
  hs:()=>{const o=f();const a=[
   {n:'Herr Linsner',r:[548,140,132,290],act:linsnerTalk,use:{zahnrad:finale},no:()=>talk([['linsner','Hm? Ich brauch nur das kleine goldene Rädchen.']])},
   {n:'Wunderlupe',r:[264,184,62,84],act:()=>{if(!o.linsner)return F('Eine riesige Lupe. Die sieht irgendwie … magisch aus.');F(o.lupe?'Die Wunderlupe! Unten auf den Knopf „Schrumpfen“ tippen, dann werden wir winzig.':'Die Wunderlupe.')}},
   {n:'Mauseloch',r:[706,396,56,54],act:()=>F('Ein winziges Mauseloch in der Fußleiste. Da passt nicht mal mein Henkel durch.')},
   {n:'Kirchturmuhr (durchs Fenster)',r:[340,52,80,80],act:()=>F(o.ende?'Tick, tack – und die Kirchturmuhr läutet wieder!':'Die Wanduhr tickt. Aber die große Kirchturmuhr draußen steht still.')}];
   a.push({n:'Kater Moritz',r:[60,370,200,80],act:()=>F(o.glocke?'Moritz trägt jetzt ein Glöckchen. Bimmel, bimmel – die Mäuse hören ihn schon von Weitem.':'Kater Moritz, Herrn Linsners Werkstattkater. Er schläft tief und fest. Zum Glück!'),use:{glockenband:()=>{drop('glockenband');o.glocke=1;render();sfx('get');talk([['','Ganz vorsichtig legst du dem schlafenden Kater das Glöckchenband um. Moritz schnurrt nur kurz – und schläft weiter.'],['funzel','Jetzt hören die Mäuse ihn kommen. Mimi wird sich freuen!']])},gloeckchen:()=>F('Das Glöckchen allein hält nicht am Kater. Wir brauchen noch ein Band.')}});
   a.push({n:'Schublade',r:[208,290,128,60],act:()=>{if(!o.schub){o.schub=1;render();sfx('step');return F('In der Schublade liegt eine lange Schnur.')}if(!o.schnur){o.schnur=1;give('schnur');render();return F('Die Schnur nehmen wir mit.')}F('Nur noch Schrauben und Krümel.')}});
   if(!o.zahnstocher)a.push({n:'Brotdose',r:[396,226,56,44],act:()=>{o.zahnstocher=1;give('zahnstocher');render();talk([['linsner','Mein Zahnstocher? Nimm ihn ruhig. Ich hab heute eh nur Suppe gegessen.']])}});
   return a}},
 bank:{
  enter:()=>{if(!f().v_b){f().v_b=1;talk([['','Die Welt dreht sich, wird größer und größer – nein: Ihr werdet kleiner und kleiner!'],['funzel','Wow! Partner, wir sind winzig! Das Tischbein ist so dick wie ein Baumstamm.'],['funzel','Und da hinten ist das Mauseloch. Aber davor liegt ein riesiger Radiergummi.']])}},
  draw:bank,
  hs:()=>{const o=f();const a=[
   {n:'Radiergummi',r:o.radiert?[440,330,180,100]:[596,320,170,116],act:()=>F(o.radiert?'Weggestemmt! Der Weg ins Mauseloch ist frei.':'Ein Radiergummi, so groß wie ein Schrank. Viel zu schwer zum Schieben.'),use:{nadel:()=>{if(o.radiert)return;drop('nadel');o.radiert=1;render();sfx('step');talk([['','Du schiebst die riesige Stecknadel unter den Radiergummi und stemmst dich dagegen. Hau ruck!'],['','Der Radiergummi kippt zur Seite. Das Mauseloch ist frei!'],['funzel','Ein Hebel! Sehr schlau, Partner.']])}}},
   {n:'Staubflocke',r:[436,170,80,70],act:()=>F('Eine Staubflocke, groß wie ein Schaf. Hatschi! … Oh, Entschuldigung.')},
   {n:'Krümel',r:[370,404,60,40],act:()=>F('Ein Brezelkrümel von Frau Mehlig. Für Mäuse ein ganzes Abendessen.')},
   {n:'Tischbein',r:[60,74,110,300],act:()=>F('Das Tischbein von Herrn Linsners Werkbank. Von hier unten sieht es aus wie ein Turm.')}];
   if(!o.nadel)a.push({n:'Stecknadel',r:[220,316,276,110],act:()=>{o.nadel=1;give('nadel');render();F('Eine Stecknadel! Für uns ist die so lang wie ein Speer.')}});
   if(!o.knopf)a.push({n:'Knopf',r:[230,222,140,56],act:()=>{o.knopf=1;give('knopf');render();F('Ein Knopf, groß wie ein Wagenrad – aber ganz leicht.')}});
   if(o.radiert)a.push({n:'Ins Mauseloch',r:[616,330,108,120],go:'mausloch'});
   return a}},
 mausloch:{
  enter:()=>{if(!f().v_m){f().v_m=1;mimiTalk()}},
  draw:mausloch,
  hs:()=>{const o=f();const a=[
   {n:'Mama Mimi',r:[480,250,90,140],act:mimiTalk,use:{kreisel:kreiselGeben},no:()=>talk([['mimi','Piep? Wie nett, aber damit können meine Kleinen nicht spielen.']])},
   {n:'Mäusekinder',r:o.kreisel?[570,340,170,60]:[610,200,120,170],act:()=>talk(o.kreisel?[['kinder','Hui! Unser Kreisel dreht sich viel schneller als das olle Rad!']]:[['kinder','Piep-piep! Unser Karussell! Wir geben es nicht her!'],['kinder','Höchstens … für einen Kreisel! Wir wollten schon immer einen Kreisel!']]),use:{kreisel:kreiselGeben}},
   {n:'Streichholzschachtel-Bett',r:[60,286,170,86],act:()=>F('Ein Bett aus einer Streichholzschachtel. Wie gemütlich!')},
   {n:'Fingerhut-Tisch',r:[296,286,90,86],act:()=>F('Ein Fingerhut als Tisch. Darauf ein Käsekrümel-Kuchen.')},
   {n:'Zurück',r:[0,300,60,150],go:'bank',arrow:[30,400,'l']}];
   if(!o.zahnrad)a.push({n:'Goldenes Rädchen',r:[580,170,160,160],act:()=>F(o.kreisel?'Das Rädchen gehört jetzt uns!':'Da ist es: das goldene Rädchen aus der Kirchturmuhr! Die Mäusekinder fahren damit Karussell.')});
   return a}}
};
const sizeSwap={werkstatt:'bank',bank:'werkstatt'};
function sizeClick(){const z=sizeSwap[S.scene];if(!z)return;sfx('magic');flash(S.scene==='werkstatt'?'#c9b8ff':'#fff3c4');if(z==='werkstatt'&&f().v_b&&!f().v_w2){f().v_w2=1}go(z)}
function linsnerTalk(){const o=f();
 if(o.ende)return talk([['linsner','Hörst du? Ding-dong! Die Kirchturmuhr läuft wieder.']]);
 if(has('zahnrad'))return finale();
 if(o.linsner)return talk([['linsner','Schau durch die Wunderlupe – dann bist du klein genug fürs Mauseloch. Und pass auf dich auf!']]);
 o.linsner=1;o.lupe=1;renderX();
 talk([['linsner','Ach, wie ärgerlich! Die Kirchturmuhr steht still. Ich hab sie zum Ölen auseinandergenommen …'],['linsner','… und dabei ist mir das kleinste goldene Rädchen runtergefallen. Es ist direkt ins Mauseloch da unten gerollt!'],['funzel','Und Sie kommen da nicht ran?'],['linsner','Mit meinen dicken Fingern? Niemals. Aber … ich hab da etwas Neues gebaut. Die Wunderlupe.'],['linsner','Wer durchschaut, wird winzig – glaube ich. Ausprobiert hab ich sie noch nie. Wollt ihr?'],['funzel','Unten ist ein neuer Knopf aufgetaucht: „Schrumpfen“. Na dann … los geht’s!']])}
function renderX(){render()}
function mimiTalk(){const o=f();
 if(o.zahnrad)return talk([['mimi','Danke für alles! Besucht uns bald wieder – aber bitte in Mäusegröße.']]);
 if(o.mimi)return pruefen();
 o.mimi=1;if(!has('gloeckchen'))give('gloeckchen');render();
 talk([['mimi','Piep! Besuch! Und so ein kleiner – und eine Laterne, die spricht!'],['funzel','Hallo! Wir suchen ein goldenes Rädchen. Es gehört in die Kirchturmuhr.'],['mimi','Das goldene Rad? Das haben meine Kinder gestern gefunden. Es ist ihr neues Karussell.'],['mimi','Ich nehme es ihnen nur weg, wenn sie etwas anderes zum Spielen bekommen. Sonst gibt’s Geschrei.'],['mimi','Und noch etwas: Oben in der Werkstatt schleicht Kater Moritz herum. Wenn ihm jemand dieses Glöckchen umhängt, hören wir ihn kommen.'],['mimi','Hier, nimm es mit. Kreisel für die Kinder und Glöckchen für den Kater – dann gehört das Rädchen euch.']])}
function pruefen(){const o=f();
 if(o.kreisel&&o.glocke){o.zahnrad=1;give('zahnrad');render();sfx('get');return talk([['mimi','Die Kinder haben einen Kreisel, und Moritz bimmelt beim Schleichen. Wunderbar!'],['mimi','Hier, das goldene Rädchen. Danke euch beiden!'],['funzel','Jetzt aber zurück und wieder groß werden!']])}
 talk([['mimi',[!o.kreisel?'Meine Kinder brauchen noch etwas zum Spielen.':'',!o.glocke?'Und Kater Moritz läuft immer noch ohne Glöckchen herum!':''].filter(Boolean).join(' ')]])}
function kreiselGeben(){const o=f();drop('kreisel');o.kreisel=1;render();sfx('get');
 talk([['kinder','EIN KREISEL! Piep-piep-hurra!'],['','Die Mäusekinder lassen das goldene Rad stehen und drehen den Kreisel um die Wette.'],()=>pruefen()])}
function finale(){if(!FZ.gate())return;const o=f();drop('zahnrad');o.ende=1;render();sfx('end');
 talk([['linsner','Das goldene Rädchen! Ihr habt es! Und ihr seid wieder groß. Puh.'],['','Herr Linsner eilt hinüber zum Kirchturm. Ein paar Minuten später …'],['','DING – DONG – DING – DONG! Die Kirchturmuhr läutet über ganz Kleinbrunn.'],['linsner','Perfekt. Und mit den Mäusen hab ich jetzt einen Deal: Sie kriegen Krümel, ich krieg meine Rädchen zurück.'],['funzel','Klein sein war lustig. Aber groß ist auch schön. Gut gemacht, Partner!'],()=>showEnd('Ihr habt die Kirchturmuhr in {min} wieder zum Laufen gebracht – als winzige Abenteurer im Mäuseland.')])}
function hint(){const o=f();
 if(!o.linsner)return 'Herr Linsner sieht ganz verzweifelt aus. Frag ihn, was los ist.';
 if(!o.v_b)return 'Tipp unten auf „Schrumpfen“, dann werden wir winzig.';
 if(!o.radiert){if(!o.nadel&&!has('nadel'))return 'Die riesige Stecknadel taugt als Hebel.';return 'Benutze die Stecknadel am Radiergummi.'}
 if(!o.v_m)return 'Das Mauseloch ist frei. Hinein!';
 if(!o.zahnrad){if(!o.mimi)return 'Sprich mit Mama Mimi im Mauseloch.';if(!o.glocke){if(has('glockenband'))return 'Wachse wieder und häng Kater Moritz das Glöckchenband um.';if(!has('schnur')&&!o.schnur)return 'Für das Glöckchen brauchst du ein Band. In Herrn Linsners Schublade liegt eine Schnur – aber erst, wenn du wieder groß bist.';if(has('schnur'))return 'Knote das Glöckchen an die Schnur: Wähl eins aus und tipp aufs andere.'}if(!o.kreisel&&!has('kreisel')){if(!has('zahnstocher')&&!o.zahnstocher)return 'Die Mäusekinder wollen einen Kreisel. Ein Knopf und ein Zahnstocher aus Herrn Linsners Brotdose ergeben einen prima Kreisel!';if(!has('knopf')&&!o.knopf)return 'Unter der Werkbank liegt ein riesiger Knopf.';return 'Steck den Zahnstocher durch den Knopf: Wähl eins aus und tipp aufs andere.'}return 'Gib den Mäusekindern den Kreisel.'}
 if(!has('zahnrad'))return o.kreisel?'Geh zu Mimi, sie hat etwas für dich.':'Gib den Mäusekindern den Kreisel.';
 if(S.scene!=='werkstatt')return 'Zurück zum Tischbein und unten auf „Wachsen“ tippen.';
 return 'Gib Herrn Linsner das goldene Rädchen.'}

FZ.add({n:7,funken:[['bank',240,140],['bank',722,200],['mausloch',200,224],['werkstatt',742,300],['mausloch',400,120]],title:'Funzel im Mäuseland',teaser:'Ein winziges Rädchen, ein Mauseloch und eine Wunderlupe.',start:'werkstatt',
 endTitle:'Ding-dong!',endSub:'Die Kirchturmuhr läuft wieder.',
 extra:{show:()=>!!f().lupe&&!f().ende&&!!sizeSwap[S.scene],label:()=>S.scene==='bank'?'Wachsen':'Schrumpfen',click:sizeClick,icon:'<circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M14.5 14.5 L21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'},
 people:{kater:['Kater Moritz','#f28a24','-100 -70 70 70',()=>kater(0,0,!!f().glocke)],linsner:['Herr Linsner','#9fd98b','-48 -46 96 96',()=>linsHead(true)],mimi:['Mama Mimi','#d6b8ff','-44 -76 88 88',()=>maus(0,0,1,{kleid:'purple',schuerze:true,froh:true})],kinder:['Die Mäusekinder','#9fd98b','-44 -76 88 88',()=>maus(0,0,1,{kleid:'green',froh:true})]},
 items:{
  gloeckchen:{n:'Mäuseglöckchen',ic:()=>`<path d="M16 46 Q16 16 32 16 Q48 16 48 46Z" ${k('yellow')}/><circle cx="32" cy="50" r="5" ${k('dark')}/><circle cx="32" cy="12" r="4" ${k('brass')}/>`},
  schnur:{n:'Schnur',ic:FZ.IC.schnur},
  glockenband:{n:'Glöckchenband',ic:()=>`${thick('M6 20 Q32 46 58 20','red',4)}<path d="M22 50 Q22 34 32 34 Q42 34 42 50Z" ${k('yellow')}/><circle cx="32" cy="53" r="3" ${k('dark')}/>`},
  zahnstocher:{n:'Zahnstocher',ic:()=>thick('M10 54 L54 10','wood3',4)},
  nadel:{n:'Riesen-Stecknadel',ic:()=>`${thick('M8 56 L46 18','metal',4)}<circle cx="48" cy="16" r="9" ${k('red')}/>`},
  knopf:{n:'Riesenknopf',ic:()=>`<circle cx="32" cy="32" r="24" ${k('blue')}/><circle cx="32" cy="32" r="17" fill="none" stroke="#2a2630" stroke-width="2"/>${[[26,26],[38,26],[26,38],[38,38]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.5" fill="#2a2630"/>`).join('')}`},
  kreisel:{n:'Kreisel',ic:()=>kreisel(32,38,1)},
  zahnrad:{n:'Goldenes Rädchen',ic:()=>gear(32,32,17)}},
 recipes:{'gloeckchen+schnur':()=>{drop('gloeckchen');drop('schnur');give('glockenband');F('Das Glöckchen hängt jetzt an der Schnur. Ein Halsband für Kater Moritz!')},'knopf+zahnstocher':()=>{drop('knopf');drop('zahnstocher');give('kreisel');F('Zahnstocher durch den Knopf – fertig ist ein Kreisel! Für Mäuse ein Riesenspaß.')}},
 scenes,hint,
 intro:[['','Kleinbrunn, um Punkt zwölf Uhr mittags.'],['funzel','Komisch … sonst läutet um diese Zeit die Kirchturmuhr. Heute ist es ganz still.'],['funzel','Und Herr Linsner rauft sich die Haare. Lass uns fragen, was los ist.']]});
})();
