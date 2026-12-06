/* Teil 4 – Funzels Funke */
'use strict';
(()=>{
const {S,k,kn,ln,tl,thick,txt,OL,cloud,tree,render,go,give,drop,has,talk,F,N,save,sfx,flash,showEnd,funzelSVG,linsHead,gans}=FZ;
const f=()=>S.f;

/* ---------- Figuren ---------- */
const josefHead=()=>`<circle r="27" ${k('skin')}/><ellipse cx="0" cy="-24" rx="46" ry="9" ${k('kluft')}/><path d="M-26 -26 Q-26 -54 0 -54 Q26 -54 26 -26Z" ${k('kluft')}/><circle cx="-9" cy="-2" r="3" fill="#2a2630"/><circle cx="9" cy="-2" r="3" fill="#2a2630"/><path d="M0 8 Q-12 4 -20 12 Q-10 18 0 13 Q10 18 20 12 Q12 4 0 8Z" ${k('hair')}/>${ln('M-6 20 q6 4 12 0',2.4)}<circle cx="-16" cy="6" r="4" ${kn('cheek')} opacity=".7"/><circle cx="16" cy="6" r="4" ${kn('cheek')} opacity=".7"/>`;
const josef=(x,y,hammer)=>`<g transform="translate(${x} ${y})"><path d="M-30 -110 L-46 0 L-6 0 L0 -60 L6 0 L46 0 L30 -110Z" ${k('kluft')}/>${ln('M-20 -90 v80 M20 -90 v80',1.5).replace(/#2a2630/g,'#55505c')}<path d="M-34 -200 Q0 -212 34 -200 L32 -110 L-32 -110Z" ${k('shirt')}/><path d="M-30 -196 L-8 -196 L-4 -110 L-32 -110Z M30 -196 L8 -196 L4 -110 L32 -110Z" ${k('kluft')}/>${[-176,-156,-136].map(y=>`<circle cx="-12" cy="${y}" r="3.5" ${k('brass')}/><circle cx="12" cy="${y}" r="3.5" ${k('brass')}/>`).join('')}${thick('M-32 -192 Q-56 -150 -44 -112','shirt',13)}${thick('M32 -192 Q56 -150 48 -112','shirt',13)}<circle cx="-44" cy="-106" r="9" ${k('skin')}/><circle cx="48" cy="-106" r="9" ${k('skin')}/>${hammer?`<g transform="translate(48 -106) rotate(20)"><rect x="-4" y="-40" width="8" height="44" rx="3" ${k('wood')}/><rect x="-14" y="-50" width="28" height="12" rx="3" ${k('metal2')}/></g>`:''}<rect x="-8" y="-214" width="16" height="16" ${k('skin')}/><g transform="translate(0 -236)">${josefHead()}</g></g>`;
const sheep=(x,y)=>`<g transform="translate(${x} ${y})">${ln('M-14 0 v14 M14 0 v14',5)}${[[-18,-10],[0,-18],[18,-10],[-8,0],[10,0]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="14" ${k('white')}/>`).join('')}<ellipse cx="-30" cy="-14" rx="10" ry="12" ${k('kluft')}/><circle cx="-33" cy="-16" r="2" fill="#fff"/></g>`;

/* ---------- Marktplatz damals ---------- */
function marktD(){const o=f();let s=`<rect width="800" height="450" ${kn('sky')}/>`+cloud(140,60,1)+cloud(560,46,.8)+`<path d="M0 262 Q120 205 260 240 T520 232 Q640 180 800 214 V450 H0Z" ${kn('hill2')}/>`;
 s+=`<rect x="712" y="96" width="46" height="142" ${k('stone')}/><path d="M705 100 L735 40 L765 100Z" ${k('roofPurple')}/><rect x="728" y="124" width="14" height="22" rx="7" ${k('dark')}/>`;
 s+=`<rect y="300" width="800" height="150" ${kn('hill')}/><path d="M300 450 Q380 360 420 330 Q470 360 560 450Z" ${kn('wood3')}/>`;
 // Fachwerk im Rohbau
 s+=thick('M28 325 V140 M122 325 V140 M220 325 V140 M28 140 H220 M28 196 H220 M28 325 H220 M28 140 L122 196 M220 140 L122 196 M28 196 L75 325 M220 196 L170 325','timber',6);
 s+=thick('M14 146 L125 62 L236 146 M125 62 V140 M70 104 H180','timber',6);
 s+=`<rect x="230" y="372" width="120" height="12" ${k('wood')}/><rect x="236" y="360" width="110" height="12" ${k('wood3')}/><rect x="244" y="348" width="96" height="12" ${k('wood')}/>`;
 s+=josef(372,426,o.hammer);
 // Bäumchen
 s+=`<rect x="300" y="282" width="6" height="40" ${k('trunk')}/><circle cx="303" cy="276" r="14" ${k('tree')}/>`;
 // Ziehbrunnen
 s+=`<rect x="458" y="236" width="10" height="110" ${k('wood2')}/><rect x="572" y="236" width="10" height="110" ${k('wood2')}/><path d="M446 244 L520 204 L594 244Z" ${k('roofRed')}/><rect x="462" y="262" width="116" height="10" rx="5" ${k('wood')}/>${thick('M578 267 h14 v16 h10','metal2',3)}`;
 s+=o.seil?`${thick(`M520 272 V${o.stein?290:300}`,'wood3',3)}<path d="M506 ${o.stein?290:300} h28 l-4 20 h-20z" ${k('wood')}/>${o.stein?'':''}`:`${thick('M520 272 V286','wood3',3)}${ln('M516 286 l-4 6 M524 286 l4 6',2)}`;
 s+=`<path d="M462 330 L466 382 Q520 396 574 382 L578 330Z" ${k('stone2')}/><ellipse cx="520" cy="330" rx="58" ry="14" ${k('stone')}/><ellipse cx="520" cy="331" rx="46" ry="9" ${k('dark')}/>`;
 if(!o.stein)s+=`<circle class="glit" cx="520" cy="332" r="5" fill="#ffe9a0"/>`;
 // Werkstatt (alt)
 s+=`<rect x="610" y="150" width="150" height="175" ${k('wallCream')}/><path d="M595 156 L685 76 L775 156Z" ${k('roofBlue')}/><rect x="610" y="150" width="150" height="8" ${k('timber')}/><rect x="610" y="150" width="8" height="175" ${k('timber')}/><rect x="752" y="150" width="8" height="175" ${k('timber')}/><rect x="610" y="210" width="150" height="8" ${k('timber')}/>`;
 s+=`<rect x="624" y="164" width="122" height="38" rx="5" ${k('paper')}/>`+txt(685,180,11,'A. LINSNER')+txt(685,195,10,'Uhrmacherin','ink',500);
 s+=`<rect x="626" y="228" width="54" height="46" ${k('glass')}/><circle cx="653" cy="251" r="14" ${k('white')}/>${ln('M653 251 V242 M653 251 L660 255',2)}<rect x="694" y="232" width="46" height="93" ${k('doorGreen')}/><circle cx="702" cy="282" r="3.5" ${k('brass')}/>`;
 s+=sheep(180,420)+sheep(110,400);
 return s}

const scenes={
 markt:{
  draw:()=>ART.markt({gertrud:f().zeiger?{zeiger:false}:{zeiger:true}}),
  hs:()=>[
   {n:'Werkstatt Linsner',r:[608,226,58,99],go:'werkstatt'},
   {n:'Gertrud',r:[612,362,112,88],act:()=>{if(f().zeiger)return talk([['gans','Schnatter-schnatt!'],['funzel','Sie sagt: „Knöpfe! So viele glitzernde Knöpfe!“ Sie ist sehr zufrieden.']]);talk([['gans','SCHNATT! Schnatter-schnatt!'],['funzel','Sie hat was Glitzerndes im Schnabel … einen goldenen Uhrzeiger!'],['funzel','Sie sagt: „Meins! Glitzert so schön! Hergeben? Höchstens gegen was, das NOCH mehr glitzert.“']])},
    use:{knopf:()=>{if(f().zeiger)return;drop('knopf');f().zeiger=1;give('zeiger');render();talk([['gans','SCHNATTER!!!'],['','Gertrud lässt den Zeiger fallen und stürzt sich begeistert auf das Glas voller bunter Knöpfe.'],['funzel','Ein fairer Tausch. Der Zeiger gehört uns!']])}},no:()=>talk([['gans','Schnatt.'],['funzel','Sie sagt: „Glitzert nicht genug.“']])},
   {n:'Bäckerei Mehlig',r:[160,212,58,115],act:()=>F('Frau Mehlig ist gerade auf dem Wochenmarkt. Die Bäckerei hat zu.')},
   {n:'Brunnen',r:[312,230,176,162],act:()=>F('Der Brunnen auf dem Marktplatz. Ob hier früher auch schon einer stand?')},
   {n:'Baum',r:[226,160,96,120],act:()=>F('Ein großer, alter Baum. Der steht hier bestimmt schon ewig.')}]},
 werkstatt:{
  enter:()=>{if(!f().v_w){f().v_w=1;linsnerTalk()}},
  draw:()=>ART.werkstatt({person:'linsner',sees:true,schubOffen:f().schubOffen,schnur:!f().schnur,hammer:!f().hammer,knopf:!f().knopf,uhr:has('uhr')||f().uhrHeil?null:'kaputt'}),
  hs:()=>{const a=[
   {n:'Herr Linsner',r:[548,140,132,290],act:linsnerTalk,no:()=>talk([['linsner','Hm, hm. Damit kann ich dir gerade nicht weiterhelfen.']])},
   {n:'Wanduhr',r:[340,52,80,80],act:()=>F('Tick, tack. Hundert Jahre sind ganz schön viele Ticks.')},
   {n:'Schublade',r:[208,290,128,60],act:()=>{const o=f();if(!o.schubOffen){o.schubOffen=1;render();sfx('step');return F('Quietsch! In der Schublade liegt ein Knäuel dicke Baumwollschnur.')}if(!o.schnur){o.schnur=1;give('schnur');render();return F('Die Schnur kommt mit.')}F('Leer – bis auf drei Schrauben und einen Keks-Krümel. Manche Dinge ändern sich nie.')}},
   {n:'Zum Marktplatz',r:[0,380,160,70],go:'markt',arrow:[40,420,'l']}];
   if(!f().hammer)a.push({n:'Alter Hammer',r:[684,64,102,72],act:()=>{if(!f().josef)return talk([['linsner','Finger weg, das ist ein Museumsstück! Den hat vor hundert Jahren ein Zimmermann hier liegen lassen und nie abgeholt.']]);hammerHolen()}});
   if(!f().knopf)a.push({n:'Knopfglas',r:[170,76,40,48],act:()=>{f().knopf=1;give('knopf');render();talk([['linsner','Das Knopfglas? Nimm ruhig, ich hab genug Knöpfe für drei Leben.']])}});
   if(!has('uhr')&&!f().uhrHeil&&f().linsner)a.push({n:'Zeituhr',r:[380,228,40,40],act:()=>{give('uhr');render();F('Amalies Zeituhr. Ohne Zeiger.')}});
   return a}},
 marktD:{mode:'past',
  enter:()=>{if(!f().v_md){f().v_md=1;talk([['','Die Zeituhr surrt, die Zeiger drehen sich rückwärts … immer schneller … hundert Jahre!'],['funzel','Wow! Das ist Kleinbrunn … vor hundert Jahren! Kein Pflaster, kein Brunnen, nur Wiese.'],['funzel','Und da baut jemand an einem Fachwerkhaus. Genau da, wo heute die Bäckerei steht!']])}},
  draw:marktD,
  hs:()=>{const a=[
   {n:'Zimmermann Josef',r:[316,168,112,262],act:josefTalk,use:{hammer:hammerZurueck},no:()=>talk([['josef','Danke, aber das brauch ich nicht. Was ich brauch, ist mein Hammer!']])},
   {n:'Fachwerk',r:[14,60,224,268],act:()=>talk([['josef','Das wird mal die erste Bäckerei von Kleinbrunn. Eichenholz, sauber verzapft – das hält hundert Jahre, mindestens!'],['funzel','Stimmt sogar. Ich hab es gesehen.']])},
   {n:'Ziehbrunnen',r:[444,200,152,196],act:()=>{const o=f();if(o.stein)return F('Der alte Ziehbrunnen. Später steht hier mal ein Springbrunnen.');if(o.seilDran)return F('Das Seil hängt dran, aber die Kurbel ist festgerostet. Die rührt sich keinen Millimeter.');talk(o.seil?[['funzel','Wir haben ja jetzt ein Seil!']]:[['','Ein alter Ziehbrunnen. Das Seil ist gerissen, und die Kurbel ist ganz rostig.'],['funzel','Und da unten im Schacht … leuchtet was! Ganz hell, wie ein kleiner Stern.']])},use:{seil:seilDran,oel:oelDran}},
   {n:'Bäumchen',r:[284,256,40,70],act:()=>F('Ein winziges Bäumchen. Wetten, das wird mal der große Baum am Marktplatz?')},
   {n:'Schafe',r:[70,370,140,70],act:()=>F('Mäh! Damals grasten hier noch Schafe. Mitten auf dem Marktplatz.')},
   {n:'Uhrmacherei',r:[690,228,54,99],go:'werkstattD'}];
   return a}},
 werkstattD:{mode:'past',
  enter:()=>{if(!f().amalie)amalieTalk()},
  draw:()=>ART.werkstatt({person:'amalie',laterne:f().funke?'lit':'blank',knopf:true}),
  hs:()=>[
   {n:'Amalie',r:[548,140,132,290],act:amalieTalk,use:{stein:finale,schnur:dochtGeben},no:()=>talk([['amalie','Hübsch! Aber für meine Laterne brauche ich etwas ganz Besonderes.']])},
   {n:'Laterne',r:[356,190,80,80],act:()=>talk(f().funke?[['funzel','Hallo, kleines Ich!']]:[['','Eine halbfertige Laterne. Ohne Licht und ohne Gesicht.'],['funzel','Die kommt mir irgendwie … bekannt vor.']]),use:{stein:finale,schnur:dochtGeben}},
   {n:'Zur Wiese',r:[0,380,160,70],go:'marktD',arrow:[40,420,'l']}]}
};
const zurueck={markt:'marktD',werkstatt:'werkstattD',marktD:'markt',werkstattD:'werkstatt'};
function zeitsprung(){const z=zurueck[S.scene];if(!z)return;sfx('magic');flash(S.scene.endsWith('D')?'#fff6c8':'#d9b07a');if(!f().v_sp){f().v_sp=1}go(z)}

function linsnerTalk(){
 if(f().funke)return talk([['linsner','Funzel! Du strahlst ja heller als je zuvor!']]);
 if(f().josef&&!f().hammer)return hammerHolen();
 if(f().linsner)return talk([['linsner','Wenn die Zeituhr wieder einen Zeiger hat, bringt sie dich zu Amalie. Viel Glück, ihr zwei!']]);
 f().linsner=1;
 talk([['linsner','Funzel! Du flackerst ja wie eine Kerze im Wind!'],['funzel','Mir ist so … flackerig. Und so müde. Das war noch nie so.'],['linsner','Das hab ich befürchtet. Du bist über hundert Jahre alt, mein Lieber. Meine Urgroßmutter Amalie hat dich gebaut – mit einem ganz besonderen Funken. Und der wird jetzt schwach.'],['linsner','Amalie war Uhrmacherin. Das hier ist ihre Zeituhr. Es heißt, damit konnte sie durch die Zeit reisen.'],['linsner','Aber der Zeiger fehlt. Gertrud hat ihn letzte Woche geklaut – die Gans sammelt alles, was glitzert.'],['funzel','Wenn wir die Uhr reparieren … könnten wir zu Amalie reisen! Sie weiß bestimmt, wie man meinen Funken rettet.'],['linsner','Nimm die Uhr mit. Und viel Glück.'],()=>{give('uhr');render()}])}
function hammerHolen(){f().hammer=1;give('hammer');render();
 talk([['funzel','Herr Linsner! Vor hundert Jahren haben wir einen Zimmermann getroffen. Josef. Er sucht seinen Hammer!'],['linsner','Josef? … Moment mal. Auf dem alten Hammer da ist ein J eingebrannt!'],['linsner','Dann gehört er ja ihm. Bringt ihn zurück – auch wenn er inzwischen ein bisschen rostig ist.']])}
function josefTalk(){
 if(f().seil)return talk([['josef','Mit meinem Hammer geht die Arbeit flott voran. Danke dir!']]);
 if(f().josef)return talk([['josef','Ohne Hammer kein Richtfest. Wenn du ihn findest, sag Bescheid!']]);
 f().josef=1;
 talk([['josef','Grüß Gott! Ich bin Josef, Zimmermann auf Wanderschaft. Ich richte hier die erste Bäckerei von Kleinbrunn auf.'],['josef','Aber mein guter Hammer ist weg! Gestern hab ich drüben beim Uhrmacher-Fräulein ein Regal angeschlagen – seitdem ist er verschwunden.'],['funzel','Partner … in Herrn Linsners Werkstatt hängt ein uralter Hammer an der Wand. Ob das etwa …?']])}
function hammerZurueck(){drop('hammer');f().seil=1;give('seil');render();
 talk([['josef','Mein Hammer! Aber … wieso ist der so alt und rostig? Als hätt er hundert Jahre irgendwo gehangen.'],['funzel','Ähm … lange Geschichte.'],['josef','Hauptsache, er haut! Hier, zum Dank: mein Seil. Das brauch ich jetzt nicht mehr.']])}
function seilDran(){const o=f();if(o.seilDran)return;drop('seil');o.seilDran=1;render();sfx('step');
 if(o.geoelt)return brunnen([['','Du knotest das Seil an die frisch geölte Kurbel.']]);
 talk([['','Du knotest das Seil an die Kurbel und willst den Eimer hinunterlassen …'],['','Knirsch! Die Kurbel ist festgerostet. Sie bewegt sich keinen Millimeter.'],['funzel','So ein Mist! Da bräuchten wir einen Tropfen Öl.']])}
function oelDran(){const o=f();if(o.geoelt)return;drop('oel');o.geoelt=1;render();sfx('step');
 if(o.seilDran)return brunnen([['','Ein Tropfen Uhrmacheröl hier, ein Tropfen da … Quiiietsch – die Kurbel dreht sich wieder!']]);
 talk([['','Ein Tropfen Uhrmacheröl hier, ein Tropfen da … Quiiietsch – die Kurbel dreht sich wieder!'],['funzel','Jetzt fehlt nur noch ein Seil.']])}
function brunnen(pre){const o=f();o.stein=1;give('stein');render();sfx('magic');
 talk(pre.concat([['','Du lässt den Eimer in den Schacht hinunter. Kurbel, kurbel …'],['','Als der Eimer wieder oben ist, liegt darin ein Stein, der leuchtet wie ein kleiner Stern.'],['funzel','Ein Sternenstein! Ich spür ganz genau, dass der was mit mir zu tun hat.']]))}
function amalieTalk(){
 if(f().funke)return talk([['amalie','Die beste Laterne, die ich je gebaut habe! Danke, ihr zwei.']]);
 if(f().amalie)return talk([['amalie',f().docht?'Jetzt fehlt nur noch der Sternenstein aus dem alten Ziehbrunnen. Mit meinem Öl dreht sich die Kurbel bestimmt wieder.':'Für meine Laterne fehlen mir noch zwei Dinge: ein Docht aus dicker Baumwollschnur und ein Sternenstein aus dem alten Ziehbrunnen.']]);
 f().amalie=1;
 talk([['amalie','Oh! Besuch? Herein, herein! … Na, so was: Die Laterne an deinem Gürtel sieht ja aus wie meine!'],['funzel','Ähm … reiner Zufall!'],['amalie','Ich baue eine ganz besondere Laterne. Eine, die denken und sprechen kann. Ein Freund für alle Kinder in Kleinbrunn.'],['amalie','Dafür brauche ich einen Sternenstein. Nur sein Funke ist stark genug, und er hält über hundert Jahre.'],['amalie','Einer soll tief unten im alten Ziehbrunnen liegen. Aber das Seil ist gerissen.'],['amalie','Und einen Docht bräuchte ich auch noch, aus dicker Baumwollschnur. Die ist hier in Kleinbrunn gerade nirgends zu kriegen.'],['funzel','Baumwollschnur? In Herrn Linsners Schublade liegt doch immer welche … nur eben hundert Jahre später.']])}
function dochtGeben(){const o=f();if(o.docht)return;drop('schnur');o.docht=1;give('oel');render();sfx('get');
 talk([['amalie','Baumwollschnur! Genau richtig für einen Docht. Wo hast du die nur her?'],['funzel','Aus … der Zukunft. Sozusagen.'],['amalie','Du bist mir ein Schelm! Zum Dank bekommst du mein Uhrmacheröl. Ein Tropfen, und jedes Zahnrad läuft wie neu.']])}
function finale(){if(!FZ.gate())return;drop('stein');f().funke=1;f().flacker=0;render();save();sfx('end');flash('#ffd46b');
 talk([['amalie','Ein Sternenstein! Ihr habt ihn gefunden! Dann wollen wir mal …'],['','Amalie setzt den Stein vorsichtig in die Laterne. Ein Funke springt über – und die Laterne leuchtet!'],['amalie','Jetzt fehlt nur noch ein Gesicht. Wie soll sie wohl aussehen?'],['funzel','Na, äh … vielleicht so ungefähr wie ich?'],['amalie','Perfekt! Fröhliche Augen und ein Lächeln.'],()=>{render()},['','Amalie malt der Laterne ein Gesicht. Die Laterne blinzelt – und sagt: „Hallo?“'],['funzel','Hallo, kleines Ich! … Partner, das ist so verrückt. Und schau mich an: Ich flackere nicht mehr! Ich fühl mich wie neu!'],['amalie','Willkommen auf der Welt, kleine Laterne. Wie soll ich dich nennen? Hm … Funzel!'],['','Die Zeituhr surrt. Hundert Jahre sausen vorbei – und ihr steht wieder in Herrn Linsners Werkstatt.'],()=>{S.scene='werkstatt';render()},['linsner','Funzel! Du strahlst ja heller als je zuvor!'],['funzel','Das hab ich einer klugen Uhrmacherin zu verdanken. Und meinem allerbesten Partner.'],()=>showEnd('Ihr habt in {min} Funzels Funken gerettet – mit einem Zimmermannshammer, einem Sternenstein und einer Zeituhr.')])}
function hint(){const o=f();
 if(!o.linsner)return 'Ich fühl mich so flackerig … Herr Linsner weiß bestimmt Rat.';
 if(!o.uhrHeil){
  if(!o.zeiger){if(!has('knopf')&&!o.knopf)return 'Gertrud tauscht nur gegen etwas, das noch mehr glitzert. In Herrn Linsners Regal steht ein Glas voller bunter Knöpfe.';return 'Gib Gertrud auf dem Marktplatz das Knopfglas.'}
  return 'Steck den Zeiger auf die Zeituhr: Wähl eins von beiden aus und tipp aufs andere.'}
 if(!o.v_md)return 'Die Zeituhr tickt wieder. Drück unten auf „Zeitsprung“, am besten auf dem Marktplatz.';
 if(!o.josef)return 'Sprich mit dem Zimmermann auf der Wiese von damals.';
 if(!o.seil){if(!o.hammer)return 'Josef sucht seinen Hammer. In der Gegenwart hängt bei Herrn Linsner ein uralter Hammer an der Wand. Erzähl ihm von Josef!';return 'Spring zurück in die Vergangenheit und gib Josef seinen Hammer.'}
 if(!o.amalie)return 'In der Uhrmacherei von damals arbeitet jemand an einer Laterne …';
 if(!o.stein){
  if(!o.docht){if(has('schnur'))return 'Gib Amalie die Baumwollschnur für den Docht.';if(!o.seilDran&&has('seil'))return 'Knote Josefs Seil an den Ziehbrunnen.';return o.schubOffen?'In Herrn Linsners Schublade (in der Gegenwart) liegt die Baumwollschnur.':'Amalie braucht Baumwollschnur. Schau in der Gegenwart mal in Herrn Linsners Schublade.'}
  if(!o.seilDran)return has('seil')?'Knote Josefs Seil an den Ziehbrunnen.':'Mit Josefs Seil kannst du den Eimer aus dem Ziehbrunnen holen.';
  return 'Die Kurbel am Ziehbrunnen ist eingerostet. Amalies Uhrmacheröl hilft!'}
 return 'Gib Amalie den Sternenstein!'}

window.ART4={josef,josefHead,sheep};
const amaliePic=()=>ART.amalieHead();
FZ.add({n:4,funken:[['markt',120,330],['werkstatt',742,300],['marktD',640,412],['marktD',80,120],['werkstattD',320,384]],title:'Funzels Funke',teaser:'Funzel flackert. Eine Reise hundert Jahre zurück.',start:'markt',
 endTitle:'Funzel strahlt!',endSub:'Hell wie am ersten Tag.',
 people:{
  linsner:['Herr Linsner','#9fd98b','-48 -46 96 96',()=>linsHead(true)],
  gans:['Gertrud','#f7c48a','4 -150 68 68',()=>gans(0,0,false,false)],
  josef:['Zimmermann Josef','#d6c7a8','-50 -66 100 100',josefHead],
  amalie:['Amalie, Uhrmacherin','#9fc4f0','-44 -54 88 88',amaliePic]},
 extra:{show:()=>!!f().uhrHeil&&!f().funke,label:()=>'Zeitsprung',click:zeitsprung,icon:'<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'},
 items:{
  uhr:{n:'Zeituhr ohne Zeiger',ic:()=>`<circle cx="32" cy="36" r="20" ${k('brass')}/><circle cx="32" cy="36" r="14" ${k('paper')}/><rect x="27" y="10" width="10" height="8" ${k('brass')}/><circle cx="32" cy="36" r="2" fill="#2a2630"/>`},
  zeituhr:{n:'Zeituhr',ic:()=>`<circle cx="32" cy="36" r="24" fill="#ffd46b" opacity=".3"/><circle cx="32" cy="36" r="20" ${k('brass')}/><circle cx="32" cy="36" r="14" ${k('paper')}/><rect x="27" y="10" width="10" height="8" ${k('brass')}/>${ln('M32 36 V26 M32 36 L40 40',2.5)}`},
  zeiger:{n:'Goldener Zeiger',ic:()=>`${thick('M14 50 L50 14','brass',5)}<path d="M50 14 l-12 2 l10 10z" ${k('brass')}/>`},
  knopf:{n:'Knopfglas',ic:()=>`<rect x="16" y="10" width="32" height="46" rx="6" class="k-glass" fill-opacity=".8" ${OL}/><rect x="14" y="6" width="36" height="8" rx="3" ${k('metal2')}/>`+[[24,30,'red'],[38,26,'yellow'],[28,44,'blue'],[40,42,'green'],[32,34,'pink']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5" ${k(c)}/>`).join('')},
  hammer:{n:'Alter Hammer',ic:()=>`<g transform="rotate(-35 32 32)"><rect x="28" y="20" width="8" height="40" rx="3" ${k('wood')}/><rect x="14" y="10" width="36" height="14" rx="3" ${k('metal2')}/>${ln('M20 14 l3 6 M40 14 l-2 7',1.5)}</g>`},
  seil:{n:'Josefs Seil',ic:()=>`${thick('M14 48 C4 30 30 14 40 26 C52 40 30 52 22 40 C14 28 40 18 52 30','wood3',4)}`},
  schnur:{n:'Baumwollschnur',ic:FZ.IC.schnur},oel:{n:'Uhrmacheröl',ic:FZ.IC.oel},
  stein:{n:'Sternenstein',ic:()=>`<circle cx="32" cy="32" r="26" fill="#fff3a0" opacity=".35"/><path d="M32 10 L38 26 L54 28 L42 40 L46 56 L32 48 L18 56 L22 40 L10 28 L26 26Z" ${k('yellow')}/><circle cx="32" cy="34" r="5" fill="#fff"/>`}},
 recipes:{'uhr+zeiger':()=>{drop('uhr');drop('zeiger');f().uhrHeil=1;give('zeituhr');sfx('magic');talk([['','Klick! Der goldene Zeiger rastet ein, und die Zeituhr beginnt leise zu ticken.'],['funzel','Sie geht wieder! Unten ist ein neuer Knopf aufgetaucht: Zeitsprung. Am besten probieren wir ihn auf dem Marktplatz aus.']])}},
 scenes,hint,
 intro:[()=>{S.f.flacker=1},['','Kleinbrunn, an einem ganz gewöhnlichen Nachmittag.'],['funzel','Partner … mir ist irgendwie so … flackerig.'],['funzel','Mein Licht geht immer wieder an und aus. Das war noch nie so. Ich krieg ein bisschen Angst.'],['funzel','Herr Linsner kennt sich mit Laternen aus. Lass uns zu ihm gehen.']]});
})();
