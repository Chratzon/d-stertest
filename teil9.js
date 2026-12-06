/* Teil 9 – Funzel und die Wettermaschine */
'use strict';
(()=>{
const {S,k,kn,ln,tl,thick,txt,OL,cloud,render,go,give,drop,has,talk,F,N,save,sfx,flash,showEnd,grafHead,mehHead}=FZ;
const f=()=>S.f;
const NAME={grau:'Grau',sonne:'Sonne',regen:'Regen',wind:'Wind',bogen:'Regenbogen'};
const ORDER=()=>f().upgrade?['sonne','regen','wind','bogen']:['sonne','regen','wind'];

/* ---------- Wetter-Ebenen ---------- */
function wetter(){const w=f().wetter||'grau';let s='<g pointer-events="none">';
 if(w==='grau')s+=`<rect width="800" height="450" fill="#7d8796" opacity=".28"/>`+[[120,50],[340,40],[560,60],[760,45]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(1.6)"><ellipse rx="46" ry="18" fill="#c2c8d1"/><circle cx="-14" cy="-10" r="18" fill="#c2c8d1"/><circle cx="14" cy="-14" r="22" fill="#c2c8d1"/></g>`).join('');
 if(w==='regen'||w==='bogen'){s+=`<rect width="800" height="450" fill="#38506e" opacity="${w==='regen'?.3:.08}"/>`;if(w==='regen')s+=[[100,40],[320,30],[540,50],[740,36]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(1.8)"><ellipse rx="46" ry="18" fill="#7e8a9c"/><circle cx="-14" cy="-10" r="18" fill="#7e8a9c"/><circle cx="14" cy="-14" r="22" fill="#7e8a9c"/></g>`).join('');
  let r='';for(let i=0;i<(w==='regen'?70:25);i++){const x=(i*61)%820,y=(i*37)%450;r+=`<path d="M${x} ${y} l-6 18" stroke="#cfe6ff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`}
  s+=`<g><animateTransform attributeName="transform" type="translate" values="0 -450;-150 0" dur=".9s" repeatCount="indefinite"/>${r}<g transform="translate(150 -450)">${r}</g></g>`}
 if(w==='wind'){let r='';for(let i=0;i<14;i++){const y=40+(i*29)%380,x=(i*137)%800;r+=`<path d="M${x} ${y} q40 -10 80 0 q30 8 50 -4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`}
  s+=`<g><animateTransform attributeName="transform" type="translate" values="-300 0;300 0" dur="1.6s" repeatCount="indefinite"/>${r}</g>`+[[100,120,'orange'],[300,200,'red'],[600,90,'yellow']].map(([x,y,c],i)=>`<path d="M${x} ${y} q6 -10 14 0 q-6 10 -14 0z" ${k(c)}><animateTransform attributeName="transform" type="translate" values="-200 20;600 -30" dur="${2+i*.5}s" repeatCount="indefinite"/></path>`).join('')}
 if(w==='sonne')s+=`<circle cx="420" cy="62" r="60" fill="#fff6b0" opacity=".35"/>`;
 if(w==='bogen'){const C=['#e23b3f','#f28a24','#ffd23f','#4caf50','#3a7bd5','#8e5bbf'];s+=C.map((c,i)=>`<path d="M60 360 A340 300 0 0 1 740 360" fill="none" stroke="${c}" stroke-width="14" opacity=".8" transform="translate(0 ${i*14}) scale(1 1)"/>`).join('')}
 return s+'</g>'}
function machine(o){let s=`<rect x="650" y="210" width="130" height="164" rx="10" ${k('metal')}/><rect x="664" y="224" width="102" height="54" rx="6" ${k('dark')}/>`;
 const w=o.wetter||'grau';s+=txt(715,257,14,NAME[w].toUpperCase(),'yellow');
 s+=[['sonne',674],['regen',704],['wind',734]].map(([x,cx])=>`<circle cx="${cx+6}" cy="300" r="10" ${k(w===x?'yellow':'metal2')}/>`).join('');
 s+=`<rect x="690" y="324" width="50" height="34" rx="6" ${k('brass')}/>${ln('M715 210 V150',4)}<circle cx="715" cy="146" r="6" ${k('brass')}/>`;
 if(o.hahnDran)s+=`<g transform="translate(715 140) scale(.5)">${hahnBlech()}</g>`;else s+=`<rect x="700" y="128" width="30" height="10" rx="3" fill="none" stroke="#2a2630" stroke-width="2" stroke-dasharray="4 3"/>`;
 return s}
const hahnBlech=()=>`${ln('M0 0 V-20',4)}<path d="M-40 -40 Q-50 -70 -30 -76 Q-26 -56 -16 -50 L20 -50 Q26 -70 34 -72 Q46 -66 40 -48 L52 -46 L40 -40Z" ${k('brass')}/><circle cx="34" cy="-64" r="2.5" fill="#2a2630"/>${ln('M-48 -20 H48 M0 -28 V-12',3)}`;
function kuerbis(big){return big?`<g transform="translate(392 436) scale(.75)"><ellipse cx="0" cy="-40" rx="78" ry="54" ${k('orange')}/>${ln('M-40 -88 Q-56 -40 -40 10 M0 -94 V14 M40 -88 Q56 -40 40 10',2.5)}<path d="M-6 -96 q4 -18 16 -20" fill="none" stroke="#2a2630" stroke-width="9" stroke-linecap="round"/><path d="M-6 -96 q4 -18 16 -20" fill="none" class="t-leaf" stroke-width="5" stroke-linecap="round"/></g>`:`<g transform="translate(392 430)"><ellipse cx="0" cy="-12" rx="18" ry="13" ${k('orange')}/>${ln('M0 -25 v-8',4)}</g>`}
function decke(nass){return `<rect x="36" y="300" width="8" height="120" ${k('wood2')}/><rect x="196" y="300" width="8" height="120" ${k('wood2')}/>${ln('M40 306 Q120 318 200 306',2)}<path d="M60 310 h120 v${nass?78:62} q-30 ${nass?8:-4} -60 0 q-30 ${nass?-8:4} -60 0z" ${k(nass?'brick2':'red')}/>${[0,1,2,3].map(i=>`<path d="M${70+i*28} 316 v${nass?66:52}" stroke="#fff" stroke-width="6" opacity=".55"/>`).join('')}${nass?[78,112,148,170].map((x,i)=>`<path d="M${x} ${398+i%2*6} q3 6 0 9 q-3 -3 0 -9z" ${k('water')}/>`).join(''):''}`}
function wiese(){const o=f();let s=`<rect width="800" height="450" ${kn('sky')}/>`+cloud(200,70,.9)+cloud(620,50,.7)+`<path d="M0 280 Q200 240 400 270 T800 260 V450 H0Z" ${kn('hill2')}/><rect y="360" width="800" height="90" ${kn('hill')}/>`;
 s+=`<rect x="540" y="140" width="34" height="240" ${k('trunk')}/><circle cx="557" cy="140" r="90" ${k('tree')}/><circle cx="490" cy="190" r="60" ${k('tree')}/><circle cx="630" cy="180" r="64" ${k('tree')}/>`;
 if(!o.drachen)s+=`<g transform="translate(560 150) rotate(20)"><path d="M0 -40 L28 0 L0 50 L-28 0Z" ${k('yellow')}/>${ln('M0 -40 V50 M-28 0 H28',2)}</g>${ln('M560 200 Q500 300 330 330',1.5)}`;
 else s+=`<g transform="translate(240 90) rotate(-10)"><path d="M0 -40 L28 0 L0 50 L-28 0Z" ${k('yellow')}/>${ln('M0 -40 V50 M-28 0 H28',2)}${[0,1,2].map(i=>`<path d="M0 ${50+i*16} l-8 8 l8 8" fill="none" class="t-red" stroke-width="4"/>`).join('')}<animateTransform attributeName="transform" type="translate" values="240 90;260 70;240 90" dur="3s" repeatCount="indefinite" additive="replace"/></g>${ln('M240 140 Q280 260 330 330',1.5)}`;
 s+=ART5.paul(330,420,o.drachen);
 return s}

const scenes={
 markt:{
  draw:()=>ART.markt({})+decke(!f().decke)+wetter(),
  onWetter:w=>{if(w==='sonne'&&!f().decke){f().decke=1;render();sfx('get');talk([['','Die Sonne knallt auf den Marktplatz. Die Tischdecke dampft … und ist im Nu trocken!'],['mehlig','Meine Festtischdecke! Trocken und warm. Danke, ihr zwei!']]);check()}},
  hs:()=>[
   {n:'Tischdecke',r:[50,300,140,100],act:()=>F(f().decke?'Trocken, sauber und bereit fürs Erntefest.':'Frau Mehligs Festtischdecke. Klatschnass vom Regen gestern.')},
   {n:'Bäckerei Mehlig',r:[160,212,58,115],go:'baeckerei'},
   {n:'Zum Turm',r:[694,90,106,214],act:()=>{go('turmspitze')},arrow:[760,276,'r']},
   {n:'Zum Mooshof',r:[220,380,100,70],go:'hof',arrow:[270,420,'d']},
   {n:'Zur Wiese',r:[690,350,110,100],go:'wiese',arrow:[760,410,'r']}]},
 baeckerei:{
  draw:()=>ART.baeckerei({ofenAn:true,happy:true,tray:true,kurbel:true}),
  hs:()=>[
   {n:'Frau Mehlig',r:[372,100,128,168],act:()=>talk(f().decke?[['mehlig','Die Tischdecke ist trocken! Jetzt kann das Erntefest kommen.']]:[['mehlig','Ach, Kindchen. Morgen ist Erntefest, und meine Festtischdecke ist klatschnass. Sie hängt draußen auf der Leine.'],['mehlig','Bei diesem grauen Wetter trocknet die nie!']])},
   {n:'Zum Marktplatz',r:[0,392,190,58],go:'markt',arrow:[40,420,'d']}]},
 hof:{
  draw:()=>{let s=ART2.hof({day:true,stall:true,eimer:true});s+=kuerbis(f().kuerbis);if(!f().hahn)s+=`<g transform="translate(560 420) scale(.6) rotate(-70)">${hahnBlech()}</g>`;return s+wetter()},
  onWetter:w=>{if(w==='regen'&&!f().kuerbis){f().kuerbis=1;render();sfx('get');talk([['','Es regnet und regnet. Der kleine Kürbis trinkt und trinkt – und wächst und wächst!'],['kasimir','Kikeri-WOW! Das ist der größte Kürbis, den Kleinbrunn je gesehen hat!']]);check()}},
  hs:()=>{const a=[
   {n:'Kasimir',r:[586,190,110,122],act:()=>talk(f().kuerbis?[['kasimir','Mit DEM Kürbis gewinnen wir jeden Preis!']]:[['kasimir','Kikeri-ach. Mein Kürbis für das Erntefest ist winzig. Es hat seit Wochen nicht geregnet.']]),no:()=>talk([['kasimir','Kikeri-nö.']])},
   {n:'Kürbis',r:f().kuerbis?[330,340,124,100]:[366,400,56,40],act:()=>F(f().kuerbis?'Riesig! Da passen drei Laternen rein.':'Ein winziger Kürbis. Der hat Durst.')},
   {n:'Zum Marktplatz',r:[0,300,80,150],go:'markt',arrow:[40,400,'l']}];
   if(!f().hahn)a.push({n:'Blech-Wetterhahn',r:[520,380,90,60],act:()=>{f().hahn=1;give('hahn');render();talk([['kasimir','Der Blech-Wetterhahn? Der ist gestern im Sturm vom Scheunendach gefallen. Nimm ihn ruhig mit.'],['kasimir','Der guckt mich sowieso immer so eitel an. Kikeri-pff!']])}});
   return a}},
 wiese:{
  draw:()=>wiese()+wetter(),
  onWetter:w=>{if(w==='wind'&&!f().drachen){f().drachen=1;render();sfx('get');talk([['','Ein kräftiger Windstoß fegt über die Wiese. Der Drachen ruckelt, zappelt – und reißt sich aus dem Baum los!'],['paul','Mein Drachen! Er fliegt! Höher, höher!']]);check()}},
  hs:()=>[
   {n:'Paul',r:[290,280,70,150],act:()=>talk(f().drachen?[['paul','Guck mal, wie hoch er fliegt! Morgen gewinn ich das Drachenrennen!']]:[['paul','Mein Drachen hängt im Baum fest. Und ohne Wind fliegt er sowieso nicht. Blödes graues Wetter.']]),no:()=>talk([['paul','Hä?']])},
   {n:f().drachen?'Drachen':'Drachen im Baum',r:f().drachen?[190,40,110,120]:[520,100,90,110],act:()=>F(f().drachen?'Pauls Drachen tanzt im Wind!':'Pauls Drachen hängt fest in der großen Eiche.')},
   {n:'Zum Marktplatz',r:[0,320,90,130],go:'markt',arrow:[40,410,'l']}]},
 turmspitze:{
  enter:()=>{if(!f().graf)grafTalk()},
  draw:()=>ART.turmspitze({ende:true,sparkle:f().ende})+machine(f()),
  hs:()=>[
   {n:'Graf Grauschleier',r:[478,52,150,376],act:grafTalk,use:{hahn:hahnRein},no:()=>talk([['graf','Hm? Damit kann meine Wettermaschine nichts anfangen.']])},
   {n:'Wettermaschine',r:[646,120,140,256],act:()=>F(f().hahnDran?'Die Wettermaschine summt zufrieden. Steuern kannst du sie mit der Fernbedienung.':'Die Wettermaschine. Oben auf der Antenne fehlt etwas.'),use:{hahn:hahnRein}},
   {n:'Treppe runter',r:[0,384,150,66],go:'markt',arrow:[40,420,'d']}]}
};
function hahnRein(){drop('hahn');f().hahnDran=1;f().fern=1;f().wetter='grau';render();sfx('magic');
 talk([['graf','Mein Wetterhahn! Jetzt weiß die Maschine wieder, woher der Wind weht.'],['','Die Wettermaschine brummt, blinkt und pfeift.'],['graf','Und hier ist die Fernbedienung. Damit kannst du überall in Kleinbrunn das Wetter umschalten: Sonne, Regen, Wind.'],['funzel','Unten ist ein neuer Knopf aufgetaucht. Wetter auf Knopfdruck – wie toll ist das denn!']])}
function grafTalk(){const o=f();
 if(o.ende)return talk([['graf','Ein Regenbogen zum Erntefest! Schöner geht es nicht.']]);
 const done=['decke','kuerbis','drachen'].filter(x=>o[x]).length;
 if(done===3&&!o.upgrade){o.upgrade=1;render();sfx('magic');return talk([['graf','Ihr habt das Wetter für alle hingekriegt? Tischdecke, Kürbis UND Drachen? Fantastisch!'],['graf','Dann verrate ich euch das Geheimnis meiner Maschine: Sie kann auch Sonne und Regen gleichzeitig!'],['graf','Ich hab die Fernbedienung erweitert. Schaltet auf „Regenbogen“ – als Krönung fürs Erntefest!']])}
 if(o.upgrade)return talk([['graf','Schaltet auf Regenbogen! Am schönsten sieht er vom Marktplatz aus.']]);
 if(o.fern)return talk([['graf',`Schon ${done} von 3 Wetterwünschen erfüllt! Frau Mehlig, Kasimir und Paul brauchen jeweils das richtige Wetter.`]]);
 if(o.graf)return talk([['graf','Ohne den Wetterhahn auf der Antenne weiß meine Maschine nicht, woher der Wind weht.']]);
 o.graf=1;talk([['graf','Willkommen! Schaut euch meine neueste Erfindung an: die Wettermaschine!'],['graf','Morgen ist Erntefest, und alle in Kleinbrunn wünschen sich anderes Wetter. Da dachte ich: Ich mach es einfach selbst!'],['graf','Leider fehlt oben auf der Antenne der Wetterhahn. Ohne ihn weiß die Maschine nicht, woher der Wind weht. Der Sturm hat ihn mir gestern geklaut …'],['funzel','Ein Wetterhahn? Kasimir auf dem Mooshof hat bestimmt einen gesehen.']])}
function check(){const o=f();if(['decke','kuerbis','drachen'].every(x=>o[x])&&!o.upgrade)setTimeout(()=>talk([['funzel','Alle drei Wetterwünsche erfüllt! Lass uns dem Grafen Bescheid sagen.']]),50)}
function wetterKlick(){const o=f();const L=ORDER();const i=L.indexOf(o.wetter);o.wetter=L[(i+1)%L.length];sfx('magic');render();
 if(o.wetter==='bogen')return finale();const sc=FZ.C.scenes[S.scene];if(sc.onWetter)sc.onWetter(o.wetter)}
function finale(){const o=f();if(!FZ.gate()){o.wetter='sonne';render();return}o.ende=1;S.scene='markt';render();save();sfx('end');
 talk([['','Die Sonne scheint, ein feiner Regen fällt – und über ganz Kleinbrunn spannt sich ein riesiger Regenbogen.'],['mehlig','Ohhh! Ein Regenbogen zum Erntefest!'],['paul','Mein Drachen fliegt mitten durch!'],['graf','Rot, Orange, Gelb, Grün, Blau, Lila – und keinmal geniest. Diese Brille ist Gold wert!'],['funzel','Das schönste Wetter von allen: Sonne, Regen und gute Laune gleichzeitig. Gut gemacht, Partner!'],()=>showEnd('Ihr habt in {min} das Wetter für ganz Kleinbrunn gemacht – und zum Schluss einen Regenbogen gezaubert.')])}
function hint(){const o=f();
 if(!o.graf)return 'Graf Grauschleier hat oben im Turm eine neue Erfindung.';
 if(!o.fern){if(!o.hahn)return 'Der Wetterhahn liegt auf dem Mooshof neben der Scheune.';return 'Bring den Wetterhahn zur Wettermaschine oben im Turm.'}
 if(!o.decke)return 'Frau Mehligs Tischdecke auf dem Marktplatz ist nass. Stell auf dem Marktplatz das Wetter auf Sonne!';
 if(!o.kuerbis)return 'Kasimirs Kürbis auf dem Mooshof hat Durst. Lass es dort regnen!';
 if(!o.drachen)return 'Pauls Drachen hängt auf der Wiese im Baum. Da hilft nur kräftiger Wind!';
 if(!o.upgrade)return 'Alle drei Wünsche erfüllt! Erzähl es dem Grafen.';
 return 'Schalte das Wetter auf Regenbogen!'}

FZ.add({n:9,funken:[['wiese',700,330],['hof',60,200],['markt',470,120],['turmspitze',120,140],['baeckerei',700,80]],title:'Funzel und die Wettermaschine',teaser:'Sonne, Regen oder Wind? Jeder will was anderes.',start:'markt',
 endTitle:'Ein Regenbogen!',endSub:'Das Erntefest kann kommen.',
 init:()=>{if(!S.f.wetter)S.f.wetter='grau';render()},
 extra:{show:()=>!!f().fern&&!f().ende,label:()=>'Wetter: '+NAME[f().wetter||'grau'],click:wetterKlick,icon:'<circle cx="8" cy="9" r="4" fill="currentColor"/><path d="M8 20h9a4 4 0 0 0 0-8 5 5 0 0 0-9.5 1.5A3.3 3.3 0 0 0 8 20Z" fill="none" stroke="currentColor" stroke-width="2"/>'},
 people:{graf:['Graf Grauschleier','#c9c3d4','-50 -92 100 140',()=>grafHead(true)],mehlig:['Frau Mehlig','#ff9cc2','-50 -72 100 100',()=>mehHead(true)],kasimir:['Kasimir','#f28a24','-16 -96 80 80',()=>ART.rooster(true)],paul:['Paul','#ff8a8d','-30 -150 60 60',()=>ART5.paul(0,0,true)]},
 items:{hahn:{n:'Blech-Wetterhahn',ic:()=>`<g transform="translate(30 56) scale(.62)">${hahnBlech()}</g>`}},
 scenes,hint,
 intro:[['','Kleinbrunn, einen Tag vor dem großen Erntefest. Der Himmel ist grau in grau.'],['funzel','So ein trübes Wetter! Und morgen ist Erntefest.'],['funzel','Der Graf hat uns eine Nachricht geschickt: Wir sollen sofort in den Turm kommen. Er hat was Neues erfunden!']]});
})();
