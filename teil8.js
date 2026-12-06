/* Teil 8 – Funzel und das Glockenspiel */
'use strict';
(()=>{
const {S,k,kn,ln,tl,thick,txt,OL,render,go,give,drop,has,talk,F,N,save,sfx,flash,showEnd,melody,playNotes,NOTE,mehHead,grafHead,gans}=FZ;
const f=()=>S.f;
const PART={A:[0,1,2],B:[3,3,2],C:[1,1,0]};
const WHO={A:'Frau Mehlig',B:'Kasimir',C:'Gertrud'};
const noteNames=a=>a.map(i=>NOTE[i].n).join(' ');
const dots=(a,x=10,y=32)=>a.map((n,i)=>`<circle cx="${x+i*16}" cy="${y}" r="7" fill="${NOTE[n].c}" ${OL} stroke-width="1.5"/>`).join('');
const note=(x,y,c)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="7" ry="5" transform="rotate(-20)" ${k(c)}/>${ln('M6 -2 V-26 l8 5',2.5)}</g>`;

function glockenspiel(o){let s=`<rect x="640" y="160" width="150" height="214" rx="10" ${k('wood2')}/><rect x="652" y="172" width="126" height="10" rx="4" ${k('brass')}/>`;
 NOTE.forEach((n,i)=>{const x=664+i*25;s+=ln(`M${x} 182 V200`,2);if(i===2&&!o.glocke)s+=`<rect x="${x-9}" y="200" width="18" height="22" rx="3" fill="none" stroke="#2a2630" stroke-width="2" stroke-dasharray="4 3"/>`;else s+=`<path d="M${x-10} 222 Q${x-10} 198 ${x} 198 Q${x+10} 198 ${x+10} 222Z" fill="${n.c}" ${OL}/><circle cx="${x}" cy="226" r="3" fill="#2a2630"/>`});
 s+=`<rect x="652" y="250" width="126" height="100" rx="8" ${k('wood')}/>`+txt(715,282,13,'KLEINBRUNNER','paper')+txt(715,300,13,'GLOCKENSPIEL','paper');
 return s}

const scenes={
 markt:{
  draw:()=>ART.markt({})+(f().zettel?'':`<rect x="248" y="240" width="40" height="30" rx="3" transform="rotate(8 268 255)" ${k('paper')}/>${note(262,262,'ink')}`)+(f().ende?[[120,90,'red'],[300,60,'blue'],[480,100,'green'],[620,70,'orange']].map(([x,y,c])=>`<g class="glit">${note(x,y,c)}</g>`).join(''):''),
  hs:()=>{const a=[
   {n:'Bäckerei Mehlig',r:[160,212,58,115],go:'baeckerei'},
   {n:'Zum Turm',r:[694,90,106,214],go:'turmtor',arrow:[760,276,'r']},
   {n:'Zum Mooshof',r:[0,330,60,120],go:'hof',arrow:[30,400,'l']}];
   if(!f().zettel)a.push({n:'Notenzettel',r:[236,226,64,56],act:()=>{f().zettel=1;give('zettel');render();talk([['','Ein zerrissener Notenzettel hat sich im Baum verfangen. Die Noten sind verwischt, aber oben steht:'],['','„Das Kleinbrunner Lied: Erst wird gebacken, dann wird gekräht, dann wird geschnattert.“'],['funzel','Gebacken, gekräht, geschnattert … Das klingt nach Frau Mehlig, Kasimir und Gertrud!']])}});
   return a}},
 baeckerei:{
  draw:()=>ART.baeckerei({ofenAn:true,happy:true,tray:true,kurbel:true})+(f().teilA?'':note(470,150,'pink')),
  hs:()=>[
   {n:'Frau Mehlig',r:[372,100,128,168],act:()=>lernen('A'),no:()=>talk([['mehlig','Lalala … was soll ich damit, Kind?']])},
   {n:'Zum Marktplatz',r:[0,392,190,58],go:'markt',arrow:[40,420,'d']}]},
 hof:{
  draw:()=>ART2.hof({day:true,stall:true,eimer:true}),
  hs:()=>[
   {n:'Kasimir',r:[586,190,110,122],act:()=>lernen('B'),no:()=>talk([['kasimir','Kikeri-nö!']])},
   {n:'Kuh Berta',r:[140,290,150,90],act:()=>talk([['berta','Muuh. Das Lied? Ich kenn nur das Muh-Lied. Das geht so: Muuuuh.']])},
   {n:'Hühnerstall',r:[428,212,124,140],act:()=>talk([['huhn','Gack! Kasimir übt schon den ganzen Morgen. Er ist sooo eitel.']])},
   {n:'Zum Marktplatz',r:[700,250,100,90],go:'markt',arrow:[760,280,'r']}]},
 turmtor:{
  draw:()=>ART.turmtor({torOffen:true,schild2:true,gansSchlaeft:false,key:false})+(f().glocke||has('glocke')?'':`<g transform="translate(560 392)"><ellipse rx="40" ry="12" ${k('hay')}/>${ln('M-34 -2 l10 -8 M-10 -4 l8 -10 M14 -4 l10 -8',2)}<path d="M-10 -6 Q-10 -30 0 -30 Q10 -30 10 -6Z" fill="${NOTE[2].c}" ${OL}/><circle cx="0" cy="-3" r="3" fill="#2a2630"/></g>`),
  hs:()=>[
   {n:'Gertrud',r:[612,262,142,146],act:()=>lernen('C'),no:()=>talk([['gans','Schnatt!'],['funzel','Sie sagt: „Ich will kein Zeug. Ich will MUSIK!“']])},
   {n:'Gertruds Nest',r:[510,360,100,50],act:()=>{if(f().glocke||has('glocke'))return F('Ein gemütliches Nest. Jetzt ohne Glocke.');talk([['funzel','In Gertruds Nest liegt eine gelbe Glocke! Die gehört doch ins Glockenspiel.'],['gans','SCHNATT! Meins!']])}},
   {n:'In den Turm',r:[382,170,156,214],act:()=>go('turmspitze')},
   {n:'Zum Marktplatz',r:[0,320,90,130],go:'markt',arrow:[40,410,'l']}]},
 turmspitze:{
  enter:()=>{if(!f().graf){grafTalk()}},
  draw:()=>{let s=ART.turmspitze({ende:true,sparkle:f().ende});return s+glockenspiel(f())},
  hs:()=>[
   {n:'Graf Grauschleier',r:[478,52,150,376],act:grafTalk,use:{glocke:()=>talk([['graf','Die gehört ins Glockenspiel, nicht zu mir!']])},no:()=>talk([['graf','Hm? Damit kann man doch keine Musik machen.']])},
   {n:'Glockenspiel',r:[636,156,158,222],act:spielen,use:{glocke:()=>{drop('glocke');f().glocke=1;render();sfx('get');talk([['','Klick! Die gelbe Glocke hängt wieder an ihrem Platz.'],['graf','Vollständig! Jetzt fehlt nur noch das Lied.']])}}},
   {n:'Fenster',c:[250,190,112],act:()=>F('Von hier oben hört man das Glockenspiel in ganz Kleinbrunn.')},
   {n:'Treppe runter',r:[0,384,150,66],go:'turmtor',arrow:[40,420,'d']}]}
};

function lernen(p){const o=f();const who={A:'mehlig',B:'kasimir',C:'gans'}[p];
 if(o['teil'+p]){if(p==='C'&&!o.glocke&&!has('glocke')){give('glocke');render();return talk([['gans','Schnatter!'],['funzel','Sie sagt: „Die Glocke kannst du haben. Hauptsache, ihr spielt das Lied heute Abend!“']])}
  return talk([[who,{A:'Lalala … du kannst es schon! Erst C, dann D, dann E.',B:'Kikeri-G-G-E! Du hast es drauf!',C:'Schnatt-schnatt-schnatt! D, D, C!'}[p]]])}
 const intro={A:[['mehlig','Das Kleinbrunner Lied? Natürlich kenn ich das! Beim Backen summ ich immer den Anfang.'],['mehlig','Hör gut zu, dann summ es nach: Lalala …']],
  B:[['kasimir','Kikeriki! Das Lied? Ich kenne den mittleren Teil. Ich krähe ihn jeden Morgen.'],['kasimir','Pass auf, Kikeri-KI-KI-KI!']],
  C:[['gans','SCHNATT! Schnatter-schnatt!'],['funzel','Sie sagt: „Das Ende vom Lied ist das schönste. Ich schnatter es dir vor. Wenn du es nachsingen kannst, kriegst du die gelbe Glocke.“']]}[p];
 talk(intro.concat([()=>melody({title:`${WHO[p]} summt vor`,hint:'Hör gut zu und tipp die Glocken in der gleichen Reihenfolge nach.',listen:PART[p],target:PART[p],ok:()=>gelernt(p)})]))}
function gelernt(p){const o=f();o['teil'+p]=1;give('lied'+p);render();
 const L={A:[['mehlig','Wunderbar! Genau so geht der Anfang.']],B:[['kasimir','Kikeriki! Perfekt gekräht!']],C:[['gans','SCHNATTER!!!'],['funzel','Sie ist begeistert! Und hier ist die gelbe Glocke.'],()=>{give('glocke');render()}]}[p];
 talk(L)}
function grafTalk(){const o=f();
 if(o.ende)return talk([['graf','Was für ein Abend! Das Lied klang nie schöner.']]);
 if(o.graf)return talk([['graf','Erst gebacken, dann gekräht, dann geschnattert – so geht das Kleinbrunner Lied. Und die gelbe Glocke brauchen wir auch!']]);
 o.graf=1;talk([['graf','Ah, Besuch! Heute Abend ist das große Glockenspiel-Fest. Jedes Jahr spiele ich das Kleinbrunner Lied vom Turm.'],['graf','Aber der Wind hat meinen Notenzettel weggeweht! Und ich hab das Lied leider vergessen.'],['graf','Und als wär das nicht genug, fehlt auch noch die gelbe Glocke. Irgendjemand hat sie mitgenommen.'],['funzel','Keine Sorge, Herr Graf. Irgendwer in Kleinbrunn kennt das Lied bestimmt noch.']])}
function spielen(){const o=f();
 if(o.ende)return F('Das Glockenspiel glänzt in der Abendsonne.');
 const known=['A','B','C'].filter(p=>o['teil'+p]);
 const desc=known.map(p=>`${WHO[p]}: ${noteNames(PART[p])}`).join(' · ');
 if(!o.glocke)return talk([['funzel','Die gelbe Glocke fehlt! Ohne sie fehlt der Ton E.']].concat(known.length?[]:[]).concat([()=>melody({title:'Glockenspiel',hint:'Die gelbe E-Glocke fehlt noch. Ausprobieren kannst du es trotzdem.',disabled:[2],target:null})]));
 if(known.length<3)return talk([['graf','Wir kennen erst '+(known.length?known.length+' von 3 Teilen':'keinen Teil')+' des Liedes. Fragt in Kleinbrunn herum!'],()=>melody({title:'Glockenspiel',hint:known.length?'Bisher bekannt – '+desc:'Probier ruhig ein bisschen.',target:null})]);
 if(!FZ.gate())return;melody({title:'Das Kleinbrunner Lied',hint:'Erst gebacken, dann gekräht, dann geschnattert! '+desc,target:[...PART.A,...PART.B,...PART.C],ok:finale})}
function finale(){const o=f();o.ende=1;render();save();flash('#ffe9a0');
 talk([['','Die Glocken klingen hell über ganz Kleinbrunn: C D E – G G E – D D C.'],()=>playNotes([...PART.A,...PART.B,...PART.C]),['graf','Bravo! BRAVO! Genau so klingt es!'],['','Unten auf dem Marktplatz singen alle mit: Frau Mehlig, Herr Linsner, Kasimir – und Gertrud schnattert die letzten drei Töne extra laut.'],['funzel','Das war das schönste Konzert, das ich je gehört hab. Gut gemacht, Partner!'],()=>showEnd('Ihr habt das Kleinbrunner Lied in {min} wiedergefunden und vom Turm gespielt.')])}
function hint(){const o=f();
 if(!o.graf)return 'Graf Grauschleier wohnt oben im Turm. Bei ihm hängt das Glockenspiel.';
 if(!o.zettel)return 'Im Baum auf dem Marktplatz hat sich ein Zettel verfangen.';
 if(!o.teilA)return 'Erst gebacken … Frau Mehlig kennt bestimmt den Anfang.';
 if(!o.teilB)return 'Dann gekräht … Kasimir auf dem Mooshof kennt den mittleren Teil. Der Mooshof liegt links vom Marktplatz.';
 if(!o.teilC)return 'Dann geschnattert … Gertrud am Turm kennt das Ende.';
 if(!o.glocke)return has('glocke')?'Häng die gelbe Glocke ins Glockenspiel oben im Turm.':'Frag Gertrud nach der gelben Glocke.';
 return 'Spiel das ganze Lied am Glockenspiel: '+['A','B','C'].map(p=>noteNames(PART[p])).join(' – ')}

FZ.add({n:8,funken:[['markt',600,110],['baeckerei',700,80],['hof',60,200],['turmtor',210,200],['turmspitze',120,140]],title:'Funzel und das Glockenspiel',teaser:'Das Kleinbrunner Lied ist verloren gegangen.',start:'markt',
 endTitle:'Ding-ding-dong!',endSub:'Das Kleinbrunner Lied erklingt wieder.',
 people:{mehlig:['Frau Mehlig','#ff9cc2','-50 -72 100 100',()=>mehHead(true)],graf:['Graf Grauschleier','#c9c3d4','-50 -92 100 140',()=>grafHead(true)],gans:['Gertrud','#f7c48a','4 -150 68 68',()=>gans(0,0,false,false)],
  kasimir:['Kasimir','#f28a24','-16 -96 80 80',()=>ART.rooster(true)],berta:['Kuh Berta','#e9e2d6','-110 -60 70 70',()=>ART2.berta(false)],huhn:['Die Hühner','#f5deb3','-24 -26 48 48',()=>ART2.hen(0,0)]},
 items:{
  zettel:{n:'Notenzettel',ic:()=>`<rect x="12" y="10" width="40" height="46" rx="3" transform="rotate(6 32 32)" ${k('paper')}/>${note(28,40,'ink')}${note(42,34,'ink')}`},
  liedA:{n:'Liedteil von Frau Mehlig',ic:()=>dots(PART.A,16,32)},
  liedB:{n:'Liedteil von Kasimir',ic:()=>dots(PART.B,16,32)},
  liedC:{n:'Liedteil von Gertrud',ic:()=>dots(PART.C,16,32)},
  glocke:{n:'Gelbe Glocke',ic:()=>`<path d="M14 50 Q14 14 32 14 Q50 14 50 50Z" fill="${NOTE[2].c}" ${OL}/><circle cx="32" cy="54" r="5" ${k('dark')}/><rect x="28" y="6" width="8" height="10" rx="3" ${k('brass')}/>`}},
 scenes,hint,
 intro:[['','Kleinbrunn, am Tag des großen Glockenspiel-Fests.'],['funzel','Heute Abend spielt der Graf das Kleinbrunner Lied vom Turm! Das ist jedes Jahr der Höhepunkt.'],['funzel','Lass uns gleich mal hochgehen und zuschauen, wie er übt.']]});
})();
