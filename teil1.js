/* Teil 1 – Funzel und der Farbdieb */
'use strict';
(()=>{
const {S,k,kn,ln,tl,thick,txt,OL,fog,allCol,render,applyColors,go,give,drop,has,talk,F,N,save,sfx,flash,lock,showEnd,IC,mehHead,linsHead,grafHead,gans}=FZ;
const f=()=>S.f;

function release(ch,line){
 S.col[ch]=true;if(ch==='b'&&has('fetzen'))drop('fetzen');render();save();
 requestAnimationFrame(()=>requestAnimationFrame(()=>applyColors()));
 flash({r:'#e23b3f',y:'#ffd23f',b:'#3a7bd5'}[ch]);sfx('color');
 const L=[['',line],['funzel',{r:'ROT ist frei! Schau mal durchs Fenster – die Dächer, die Blumen, alles leuchtet!',y:'GELB ist frei! Und ich … ich strahle wieder! Juhuu!',b:'BLAU ist frei! Der Himmel ist zurück!'}[ch]]];
 const c=S.col,n=c.r+c.y+c.b;
 if(n===2)L.push(['funzel',c.r&&c.y?'Und wo Rot und Gelb zusammenkommen, wird es Orange. Sogar Braun ist wieder da!':c.y&&c.b?'Gelb und Blau zusammen ergibt Grün – die Bäume sind zurück!':'Rot und Blau zusammen ergibt Lila!']);
 if(n===3)L.push(['','Der Grauomat stottert, hustet … und bleibt mit einem letzten Pffft stehen.'],['funzel','Alle Farben sind frei! Und schau – die Nebelwand auf der Treppe löst sich auf!']);
 talk(L)}

const scenes={
 markt:{
  draw:()=>ART.markt({holz:!f().holz,glitter:!f().brilleGefischt,smoke:!allCol()})+(f().ast?'':thick('M246 270 L320 236','trunk',6)+thick('M300 246 L312 230','trunk',4)+`<ellipse cx="314" cy="226" rx="9" ry="5" ${k('leaf')}/>`)+fog(1),
  hs:()=>{const a=[
   {n:'Bäckerei Mehlig',r:[160,212,58,115],go:'baeckerei'},
   {n:'Schaufenster',r:[34,206,122,82],act:()=>F('Lauter Deko-Brezeln aus Holz. Frau Mehlig hat sie liebevoll angemalt – jetzt sind auch die grau.')},
   {n:'Taube',c:[200,100,20],act:()=>F('Eine Taube oben auf dem Dach. Sie guckt, als wüsste sie mehr als wir.')},
   {n:'Taube',c:[300,400,22],act:()=>F('Gurr. Die Taube pickt nach grauen Krümeln.')},
   {n:'Taube',c:[522,416,22],act:()=>F('Noch eine Taube. Sie hat sich gemütlich vor der Werkstatt niedergelassen.')},
   {n:'Brunnen',r:[312,230,176,162],act:()=>F(f().brilleGefischt?'Nur noch graues Wasser. Grau, aber immerhin nass.':'Da unten am Grund glitzert etwas! Viel zu tief zum Greifen – und das Wasser ist eiskalt.'),
    use:{angel:()=>{if(f().brilleGefischt)return F('Da unten ist nichts mehr.');f().brilleGefischt=1;drop('angel');give('brille');render();talk([['','Du lässt die Magnetangel langsam ins Wasser … Klonk! Da hängt etwas dran.'],['funzel','Eine Brille! Mit ganz dicken Gläsern. Ich wette, die gehört Herrn Linsner.']])},
     magnet:()=>F('Mit dem Magnet allein kommen wir nicht bis zum Grund. Wir bräuchten etwas, um ihn hinunterzulassen.'),
     schnur:()=>F('Eine Schnur ohne etwas dran fängt nur Wasser.'),
     magnetschnur:()=>F('Vom Rand aus baumelt der Magnet nur an der Brunnenwand herum. Das Glitzern liegt genau in der Mitte. Wir bräuchten eine lange Stange!'),
     rute:()=>F('Eine Angel ohne Haken? Da beißt höchstens ein grauer Wassertropfen an.'),
     ast:()=>F('Mit dem Ast kann ich im Wasser rühren, aber nichts herausholen.')}},
   {n:'Baum',r:[232,186,96,106],act:()=>{if(f().ast)return F('Ein grauer Baum. Im Frühling ist er bestimmt wunderschön grün.');f().ast=1;give('ast');render();F('In der Baumkrone hängt ein langer, abgebrochener Ast. Ein Ruck – und schon hab ich ihn!')}},
   {n:'Werkstatt Linsner',r:[608,226,58,99],go:'werkstatt'},
   {n:'Werkstatt-Schild',r:[542,160,126,46],act:()=>F('„Linsner – Brillen & Tüftelei“. Mit Zahnrädern verziert, wie sich das für einen Tüftler gehört.')},
   {n:'Zeitung',r:[64,350,70,28],act:()=>talk([['','„Kleinbrunner Bote“: GRAF GRAUSCHLEIER KAUFT ALTEN UHRTURM. Der Graf: „Farbe ist Lärm für die Augen!“'],['funzel','Hm. Und seit heute Nacht ist alles grau. Zufall? Glaub ich nicht.']])},
   {n:'Zum Turm',r:[694,90,106,214],go:'turmtor',arrow:[760,276,'r']}];
   if(!f().holz)a.push({n:'Holzstapel',r:[696,348,80,68],act:()=>{f().holz=1;give('holz');render();F('Ein paar trockene Holzscheite. Die nehmen wir mit – Herr Linsner hat sicher nichts dagegen.')}});
   return a}},
 baeckerei:{
  enter:()=>{if(!f().v_b){f().v_b=1;F('Hmm, sonst duftet es hier immer nach frischen Brezeln. Heute riecht es nach … nichts.')}},
  draw:()=>ART.baeckerei({ofenAn:f().ofenAn,kurbel:f().kurbel,happy:f().ofenAn,tray:f().ofenAn})+fog(0),
  hs:()=>[
   {n:'Ofen',r:[30,80,240,250],act:()=>F(f().ofenAn?'Wohlig warm. Ich fühl mich gleich ein bisschen heller.':'Ein großer Steinofen. Kalt wie ein Kühlschrank.'),use:{holz:ofenAn}},
   {n:'Frau Mehlig',r:[372,100,128,168],act:mehligTalk,use:{holz:ofenAn,brille:()=>talk([['mehlig','Das ist nicht meine Brille, Kind. Ich hab Augen wie ein Adler!']]),brezel:()=>talk([['mehlig','Die ist für dich, Schätzchen! Iss sie – oder mach jemandem eine Freude damit.']])},no:()=>talk([['mehlig','Was soll ich denn damit, Kind?']])},
   {n:'Teigmaschine',r:[628,136,160,256],act:()=>{if(!f().ofenAn)return talk([['mehlig','Finger weg von meiner Teigmaschine! Die brauch ich, sobald mein Ofen wieder brennt.']]);if(!f().kurbel){f().kurbel=1;give('kurbel');render();return F('Frau Mehlig hat es erlaubt: Die Kurbel kommt mit!')}F('Eine Teigmaschine ohne Kurbel. Sieht ein bisschen traurig aus.')}},
   {n:'Mehlsack',r:[192,356,90,76],act:()=>F('Ein Sack Mehl. Das Einzige hier, das schon immer grau-weiß war.')},
   {n:'Fenster',r:[300,44,124,92],act:()=>F(S.col.b?'Draußen ist der Himmel wieder blau. Herrlich!':'Draußen ist der Himmel so grau wie ein alter Kochtopf.')},
   {n:'Zum Marktplatz',r:[0,392,190,58],go:'markt',arrow:[40,420,'d']}]},
 werkstatt:{
  enter:()=>{if(!f().v_w){f().v_w=1;F('Die Werkstatt von Herrn Linsner. Hier riecht es nach Öl und Holzspänen.')}},
  draw:()=>ART.werkstatt({magnet:!f().magnet,schubOffen:f().schubOffen,schnur:!f().schnur,person:'linsner',sees:f().linsnerSieht})+fog(0),
  hs:()=>{const a=[
   {n:'Herr Linsner',r:[548,140,132,290],act:linsnerTalk,use:{brille:brilleZurueck,scherbe:scherbeZuLinsner,magnet:()=>talk([['linsner','Behalt den Magnet ruhig, ich brauch ihn gerade nicht.']]),schnur:()=>talk([['linsner','Behalt die Schnur ruhig.']]),angel:()=>talk([['linsner','Eine Magnetangel? Pfiffig! Damit holt man allerlei aus dem Wasser.']]),rosa:()=>talk([['linsner','Die ist nicht für mich, die ist für den Grafen! Ab mit dir.']])},no:()=>talk([['linsner','Ehrlich gesagt weiß ich nicht, was ich damit soll.']])},
   {n:'Schublade',r:[208,290,128,60],act:()=>{if(!f().schubOffen){f().schubOffen=1;render();sfx('step');return F('Quietsch! In der Schublade liegt eine lange Schnur.')}if(!f().schnur){f().schnur=1;give('schnur');render();return F('Die Schnur kommt mit.')}F('Leer – bis auf drei Schrauben und einen Keks-Krümel.')}},
   {n:'Wanduhr',r:[340,52,80,80],act:()=>F('Tick, tack. Selbst das Ticken klingt heute irgendwie grau.')},
   {n:'Standuhr',r:[452,36,52,170],act:()=>F('Eine alte Standuhr. Das Pendel schwingt brav hin und her.')},
   {n:'Lupe',r:[266,186,58,82],act:()=>F('Eine riesige Lupe. Damit sieht Herr Linsner sogar die Sommersprossen einer Ameise.')},
   {n:'Regal',r:[30,80,250,56],act:()=>F('Gläser voller Schrauben, Federn und Knöpfe.')},
   {n:'Zum Marktplatz',r:[0,380,160,70],go:'markt',arrow:[40,420,'l']}];
   if(!f().magnet)a.push({n:'Magnet',r:[128,68,48,58],act:()=>{f().magnet=1;give('magnet');render();F('Ein Hufeisenmagnet! Der zieht alles an, was aus Eisen ist.')}});
   return a}},
 turmtor:{
  enter:()=>{if(!f().v_t){f().v_t=1;talk([['funzel','Das ist der Turm von Graf Grauschleier. Aus den Rohren da oben quillt der graue Nebel!'],['funzel','Und davor … eine Wachgans. Na toll.']])}},
  draw:()=>ART.turmtor({torOffen:f().torOffen,gansSchlaeft:f().gansSchlaeft,key:!f().schluessel,smoke:!allCol()})+fog(1),
  hs:()=>[
   {n:'Wachgans Gertrud',r:[612,262,142,146],act:gansTalk,use:{brezel:gansFuettern},no:()=>talk([['gans','SCHNATT!'],['funzel','Sie sagt: „Das kann man nicht essen. Was soll der Quatsch?“']])},
   f().torOffen?{n:'In den Turm',r:[382,170,156,214],go:'maschinenraum'}:{n:'Turmtür',r:[382,170,156,214],act:()=>F('Abgeschlossen. Mit einem richtig dicken Vorhängeschloss.'),use:{schluessel:()=>{f().torOffen=1;drop('schluessel');render();sfx('color');N('Klick! Das Schloss springt auf, und die schwere Tür knarrt nach innen.')}}},
   {n:'Schild',r:[62,240,136,74],act:()=>F('„BETRETEN VERBOTEN! – Graf G.“ Klingt nicht gerade einladend.')},
   {n:'Zum Marktplatz',r:[0,320,90,130],go:'markt',arrow:[40,410,'l']}]},
 maschinenraum:{
  enter:()=>{if(!f().v_m){f().v_m=1;talk([['funzel','Wow … das muss der Grauomat sein!'],['funzel','Sieh doch, in den drei Glaskolben: Rot, Gelb und Blau! Er hat alle Farben von Kleinbrunn eingesaugt!'],['funzel','Wenn wir die Hähne darunter aufdrehen, kommen die Farben vielleicht zurück.']])}},
  draw:()=>{const c=S.col;let s=`<rect width="800" height="450" ${kn('stone2')}/>`;let b='';for(let y=30,r=0;y<380;y+=40,r++){b+=`M0 ${y} H800 `;for(let x=(r%2)*40;x<800;x+=80)b+=`M${x} ${y} V${y+40} `}s+=`<path d="${b}" class="t-stone3" stroke-width="2"/><rect y="380" width="800" height="70" ${kn('stone')}/>`;
   s+=`<rect x="380" y="-10" width="40" height="50" ${k('metal2')}/><path d="M360 40 L440 40 L420 70 L380 70Z" ${k('metal2')}/>`;
   s+=`<rect x="86" y="148" width="86" height="104" transform="rotate(-4 129 200)" ${k('paper')}/>${ln('M100 172 H156 M100 186 H150 M100 200 H158 M100 214 H140',2)}<circle cx="129" cy="152" r="5" ${k('red')}/>`;
   s+=`<rect x="210" y="150" width="380" height="220" rx="16" ${k('metal')}/>`+[230,570].map(x=>[170,350].map(y=>`<circle cx="${x}" cy="${y}" r="5" ${k('metal2')}/>`).join('')).join('');
   s+=`<rect x="330" y="316" width="140" height="34" rx="6" ${k('brass')}/>`+txt(400,339,16,allCol()?'AUSSER BETRIEB':'GRAUOMAT');
   [['r',290,'#e23b3f'],['y',400,'#ffd23f'],['b',510,'#3a7bd5']].forEach(([ch,x,col])=>{
    s+=`<rect x="${x-10}" y="130" width="20" height="26" ${k('metal2')}/><circle cx="${x}" cy="96" r="44" class="k-glass" fill-opacity=".45" ${OL} stroke-width="3"/>`;
    if(!c[ch])s+=`<circle cx="${x}" cy="96" r="37" fill="${col}"/><g><animateTransform attributeName="transform" type="rotate" from="0 ${x} 96" to="360 ${x} 96" dur="${4+(x%7)}s" repeatCount="indefinite"/><path d="M${x-20} 90 q20 -24 40 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/></g>`;
    else if(ch==='r')s+=ln(`M${x-14} 70 l10 16 l-8 10 l14 18`,2.5);
    s+=`<path d="M${x-22} 76 q6 -14 18 -18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><circle cx="${x}" cy="226" r="7" fill="${c[ch]?'#5fd16a':'#6a6670'}" ${OL} stroke-width="2"/>`});
   s+=`<g transform="translate(290 280) rotate(${c.r?45:0})">${thick('M-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0','rust',7)}${thick('M-26 0 H26 M0 -26 V26','rust',3.5)}<circle r="6" ${k('rust')}/></g>`;
   s+=`<rect x="392" y="272" width="16" height="16" ${k('metal2')}/>`;if(c.y)s+=`<rect x="400" y="276" width="34" height="8" ${k('metal')}/><rect x="428" y="252" width="11" height="30" rx="5" ${k('red')}/>`;
   const d=f().code||[0,0,0];s+=`<rect x="468" y="258" width="84" height="44" rx="8" ${k('dark')}/>`+d.map((v,i)=>`<rect x="${475+i*25}" y="265" width="20" height="30" rx="3" fill="#15131a"/><text x="${485+i*25}" y="288" text-anchor="middle" font-size="20" font-weight="600" font-family="Fredoka,sans-serif" fill="#cfe3ff">${v}</text>`).join('');
   for(let i=0;i<7;i++){const y=370-i*48,x=640+(i%2)*40;s+=`<path d="M${x} ${y} h120 v14 h-120z" ${k('stone')}/>`}
   s+=`<path d="M620 0 V380" stroke="#2a2630" stroke-width="3"/>`;
   if(!allCol())s+=`<g opacity=".9">${[[700,120,70],[730,230,80],[690,320,60]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#cfcfd8" opacity=".75"><animate attributeName="r" values="${r};${r+8};${r}" dur="${3+i}s" repeatCount="indefinite"/></circle>`).join('')}</g>`;
   if(c.r&&!f().scherbe)s+=`<path d="M286 426 L298 400 L314 422Z" ${k('red')}/><path d="M296 408 L292 418" stroke="#fff" stroke-width="2"/>`;
   return s},
  hs:()=>{const c=S.col;const a=[
   {n:'Glaskolben',r:[240,48,320,100],act:()=>F(allCol()?'Leer. Die Farben sind dahin zurück, wo sie hingehören.':'Wie die Farben da drin herumwirbeln … als wollten sie raus!')},
   {n:'Roter Hahn',r:[254,244,72,74],act:()=>F(c.r?'Der rote Hahn steht weit offen.':'Der rote Hahn ist total festgerostet. Der bewegt sich keinen Millimeter.'),use:{oel:()=>{if(c.r)return F('Der ist doch schon offen.');drop('oel');release('r','Ein Tropfen Öl hier, ein Tropfen da … Quiiietsch – der Hahn dreht sich! Rotes Licht schießt durch die Rohre nach draußen.')}}},
   {n:'Gelber Hahn',r:[372,244,74,58],act:()=>F(c.y?'Die Kurbel sitzt bombenfest. Der gelbe Hahn ist offen.':'Am gelben Hahn fehlt der Griff. Da ist nur ein viereckiger Stummel.'),use:{kurbel:()=>{drop('kurbel');release('y','Die Kurbel passt genau auf den Stummel! Kurbel, kurbel, kurbel … Gelbes Licht flutet hinaus.')}}},
   {n:'Blauer Hahn',r:[460,250,100,58],act:()=>{if(c.b)return F('Das Zahlenschloss ist offen, der blaue Hahn auch.');lock('Zahlenschloss am blauen Hahn','code',v=>{if(v==='352')return release('b','Klick – klack – KLACK! Das Zahlenschloss springt auf. Der blaue Hahn dreht sich, und blaues Licht rauscht hinaus.');render();save();sfx('bad');F(f().zettel?'Klack. Nichts passiert. Lass uns lieber noch mal nachzählen.':'Klack. Nichts passiert. Ohne den richtigen Code geht da nichts. Ob der Graf ihn irgendwo aufgeschrieben hat?')})}},
   {n:'Zettel',r:[80,138,100,126],act:()=>{f().zettel=1;talk([['','Ein Zettel in krakeliger Schrift:'],['','„Notiz an mich (weil ich ihn IMMER vergesse): Code für den blauen Hahn = Tauben auf dem Marktplatz · Brezeln im Bäckerfenster · …“'],['','Der Rest ist abgerissen.'],...(f().zettel2?[['funzel','Und das dritte Stück haben wir ja: Zahnräder am Linsner-Schild!']]:[['funzel','Mist, die dritte Zahl fehlt! Der graue Wind hat den Fetzen bestimmt durch ganz Kleinbrunn geweht.'],['funzel','Vielleicht hat ihn jemand gefunden. Fragen wir doch mal herum.']])])}},
   {n:'Treppe',r:[630,40,170,340],arrow:[720,60,'u'],act:()=>{if(allCol())return go('turmspitze');F('Auf der Treppe wabert eine dicke Nebelwand. Solange der Grauomat läuft, kommen wir da nicht durch.')}},
   {n:'Nach draußen',r:[0,384,150,66],go:'turmtor',arrow:[40,420,'l']}];
   if(c.r&&!f().scherbe)a.push({n:'Glasscherbe',r:[276,392,50,42],act:()=>{f().scherbe=1;give('scherbe');render();F('Ein Stück vom roten Glaskolben. Es funkelt wie ein Himbeerbonbon.')}});
   return a}},
 turmspitze:{
  enter:()=>{if(!f().grafGesehen){f().grafGesehen=1;save();sfx('bad');talk([['graf','HAAA … HAAAAA … HATSCHI!!!'],['graf','WER hat meinen Grauomat abgestellt?! Überall FARBEN! Das kitzelt so furchtbar in der Nase … HATSCHI!'],['funzel','Moment mal … Sie sind allergisch gegen Farben?'],['graf','Seit ich ein kleiner Junge bin! Ein Blick auf eine Tulpe, und ich niese drei Tage lang! HATSCHI!'],['graf','Sobald ich aufhöre zu niesen, schalte ich ihn wieder ein. Dann bleibt Kleinbrunn grau – FÜR IMMER! Hatschi!'],['funzel','Oje. Der Arme tut mir fast ein bisschen leid. Ob ihm jemand helfen kann, der sich mit Augen auskennt …?']])}},
  draw:()=>ART.turmspitze({ende:f().ende,sneeze:!f().ende,sparkle:f().ende}),
  hs:()=>[
   {n:'Graf Grauschleier',r:[478,52,170,376],act:()=>talk(f().ende?[['graf','Ich muss sofort eine Liste machen: Lieblingsfarbe, zweitliebste Lieblingsfarbe …']]:[['graf','HATSCHI! Geh mir aus den Augen – du bist viel zu BUNT!']]),use:{rosa:ende,scherbe:()=>talk([['graf','Rotes Glas?! HA… HAAATSCHI! Weg damit!']])},no:()=>talk([['graf','Hatschi! Was soll ich denn damit? HATSCHI!']])},
   {n:'Großer roter Knopf',r:[660,248,104,128],act:()=>F(f().ende?'Den drückt jetzt hoffentlich nie wieder jemand.':'NEUSTART. Den fassen wir besser nicht an!')},
   {n:'Fernrohr',r:[56,290,110,110],act:()=>F('Durchs Fernrohr sieht man Frau Mehligs Bäckerei. Sie winkt! Glaub ich.')},
   {n:'Fenster',c:[250,190,112],act:()=>F('Von hier oben sieht man ganz Kleinbrunn – kunterbunt!')},
   {n:'Treppe runter',r:[0,384,150,66],go:'maschinenraum',arrow:[40,420,'d']}]}
};

function mehligTalk(){
 if(!f().ofenAn){if(!f().mehligKennt){f().mehligKennt=1;return talk([['mehlig','Ach, Kindchen! Und eine kleine Laterne! Habt ihr das gesehen? Alles grau! Sogar mein Teig!'],['mehlig','Und als wär das nicht genug, ist mir heute Nacht das Feuer ausgegangen. Das Holz ist alle. Ohne Feuer keine Brezeln!'],['funzel','Hm … neben Herrn Linsners Werkstatt liegt doch ein Holzstapel.']])}
  return talk([['mehlig','Ohne Holz bleibt mein Ofen kalt, Schätzchen.']])}
 if(f().zettel&&!f().zettel2){f().zettel2=1;give('fetzen');render();return talk([['funzel','Frau Mehlig, ist Ihnen heute Nacht vielleicht ein Zettel zugeflogen?'],['mehlig','Ein Zettel? Ach, du meinst den Fetzen hier! Der klebte heute früh an meinem Schaufenster. Ich wollte schon den Ofen damit anzünden.'],['','Auf dem Fetzen steht in krakeliger Schrift: „… Zahnräder am Linsner-Schild. – G.G.“'],['funzel','Das ist das fehlende Stück! Jetzt haben wir alle drei Teile vom Code.']])}
 if(allCol())return talk([['mehlig','Schau dir meine Brezeln an – goldbraun, wie früher! Du bist ein Schatz!']]);
 if(!f().kurbel)return talk([['mehlig','Mein Ofen glüht wieder! Und nimm ruhig die alte Kurbel von meiner Teigmaschine mit, wenn du sie brauchst.']]);
 talk([['mehlig','Wenn jetzt nur noch die Farben zurückkämen … Eine graue Brezel ist einfach traurig.']])}
function ofenAn(){if(f().ofenAn)return F('Der Ofen brennt doch schon.');
 f().ofenAn=1;f().mehligKennt=1;drop('holz');render();
 talk([['mehlig','Holz! Du bist ein Schatz! Aber … womit zünde ich es an? Meine Streichhölzer sind ganz feucht vom Nebel.'],['funzel','Lass mich mal! Ich bin zwar eine kleine Laterne, aber ein Fünkchen hab ich immer übrig. Pffffff!'],['','Das Holz knistert, und im Ofen lodert ein Feuer – grau, aber herrlich warm.'],['','Frau Mehlig schiebt ein Blech in den Ofen. Kurz darauf duftet die ganze Bäckerei.'],['mehlig','Hier, die erste Brezel ist für dich! Und wenn du was brauchst: Die Kurbel von meiner Teigmaschine kannst du gern mitnehmen.'],()=>give('brezel')])}
function linsnerTalk(){
 if(!f().linsnerSieht)return talk([['linsner','Hallo? Wer ist da? Ich seh nur Nebel und Schatten …'],['linsner','Als heute Nacht der graue Wind durch die Gassen pfiff, hat er mir die Brille von der Nase geweht. Mitten in den Brunnen!'],['linsner','Ohne Brille bin ich blind wie ein Maulwurf im Keller. Nimm dir ruhig, was du an Werkzeug brauchst.']]);
 if(f().rosa)return talk([['linsner','Viel Glück mit dem Grafen! Und grüß ihn schön vom alten Linsner.']]);
 if(f().grafGesehen){if(has('scherbe'))return scherbeZuLinsner();return talk([['funzel','Herr Linsner, der Graf ist allergisch gegen Farben! Er niest und niest.'],['linsner','Allergisch gegen Farben? Hm, hm … Da hilft nur eins: eine rosarote Brille! Durch die sieht die Welt so sanft aus, da kitzelt nichts mehr.'],['linsner','Ein Gestell hab ich. Mir fehlt nur rotes Glas. Bring mir ein Stück, dann schleif ich dir eine.']])}
 if(allCol())return talk([['linsner','Die Farben sind zurück! Ich seh es ganz genau – dank Brille. Du warst das, oder?']]);
 talk([['linsner','Danke nochmal für die Brille! Jetzt seh ich alles wieder glasklar – leider glasklar grau.']])}
function brilleZurueck(){f().linsnerSieht=1;drop('brille');render();
 talk([['linsner','Ist das …? Meine Brille! Ach, wie herrlich, ich kann wieder sehen!'],['linsner','Na, sieh mal einer an: eine kleine Laterne mit Gesicht. Und ein Kind mit Mut.'],['linsner','Zum Dank schenk ich dir mein Ölkännchen. Ein Tropfen davon, und jedes eingerostete Ding dreht sich wieder.'],()=>give('oel')])}
function scherbeZuLinsner(){
 if(!f().grafGesehen)return talk([['linsner','Was für ein schönes rotes Glas! Behalt es gut – wer weiß, wofür man es noch braucht.']]);
 drop('scherbe');f().rosa=1;
 talk([['linsner','Rotes Glas! Genau das Richtige. Moment …'],['','Schleif, schleif – poliert, gedreht, eingesetzt – zack!'],['linsner','Bitte schön: eine rosarote Brille. Bring sie dem Grafen, mit besten Grüßen.'],()=>give('rosa')])}
function gansTalk(){
 if(!f().gansSchlaeft)return talk([['gans','SCHNATTER! SCHNATTER-SCHNATT!'],['funzel','Ich spreche fließend Gans. Sie sagt: „Hier kommt keiner rein! Befehl vom Grafen!“'],['gans','Schnatter … schnatt …'],['funzel','Und: „Der Graf füttert mich seit Wochen nur mit grauem Haferschleim. Für was Leckeres würde ich ALLES tun.“']]);
 if(!f().schluessel){f().schluessel=1;give('schluessel');render();return N('Ganz vorsichtig … geschafft! Der Schlüssel ist ab, und Gertrud schnarcht einfach weiter.')}
 F('Gertrud träumt von Brezeln. Sie lächelt im Schlaf.')}
function gansFuettern(){if(f().gansSchlaeft)return F('Lass sie schlafen.');
 drop('brezel');f().gansSchlaeft=1;render();
 talk([['gans','SCHNATTER?!'],['','Gertrud schnappt sich die Brezel und mampft sie in drei Happen weg.'],['funzel','Sie sagt: „Das Beste, was ich je gegessen habe!“ … Und jetzt ist sie pappsatt.'],['','Gertrud kuschelt sich ins Gras und schläft ein. Der Schlüssel an ihrem Band baumelt frei.']])}
function ende(){if(!FZ.gate())return;drop('rosa');f().ende=1;render();save();sfx('end');
 talk([['','Der Graf setzt sich die rosarote Brille auf die lange Nase.'],['graf','Was … was ist das? Alles ist so … sanft. Kein Kitzeln. Kein Niesen!'],['graf','Und die Farben … das Rot der Dächer, das Blau des Himmels … die sind ja WUNDERSCHÖN!'],['graf','All die Jahre hab ich mich vor der Farbe versteckt. Kleinbrunn, verzeih mir!'],['graf','Ich spendiere ein Fest! Mit Musik, Fahnen und bunten Brezeln für alle!'],['funzel','Manchmal braucht man eben nur den richtigen Blick auf die Dinge. Gut gemacht, Partner!'],()=>showEnd('Ihr habt alle Farben in {min} zurückgeholt – und ganz nebenbei einen Grafen von seinem Schnupfen befreit.')])}
function hint(){const c=S.col,F_=f();
 if(!F_.linsnerSieht){
  if(has('brille'))return 'Herr Linsner wartet sehnsüchtig auf seine Brille. Gib sie ihm!';
  if(!F_.brilleGefischt){
   if(has('angel'))return 'Mit der Magnetangel kommst du an das Glitzern im Brunnen. Wähl sie unten aus und tipp dann auf den Brunnen.';
   if(!F_.v_w)return 'Im Brunnen auf dem Marktplatz glitzert etwas. Lass uns mal in der Werkstatt von Herrn Linsner vorbeischauen.';
   const P={m:has('magnet'),s:has('schnur'),a:has('ast'),ms:has('magnetschnur'),r:has('rute')};
   if(P.ms&&P.a||P.r&&P.m)return 'Das passt zusammen! Wähl eins davon aus und tipp dann aufs andere – fertig ist die Angel.';
   if(P.m&&P.s||P.s&&P.a)return 'Die Schnur lässt sich mit etwas anderem verbinden. Wähl eins aus und tipp dann aufs andere.';
   if(!P.m&&!P.ms&&!P.r&&!F_.magnet)return 'Im Regal von Herrn Linsner liegt etwas, das Metall anzieht.';
   if(!P.s&&!P.ms&&!P.r&&!F_.schnur)return F_.schubOffen?'In der offenen Schublade liegt noch die Schnur.':'Schau mal in die Schublade der Werkbank.';
   if(!F_.ast)return 'Vom Brunnenrand aus kommen wir nicht bis in die Mitte. Wir brauchen eine Stange – im Baum am Marktplatz hängt ein langer Ast.';
   return 'Bau dir eine Angel: Ast, Schnur und Magnet gehören zusammen.';}}
 if(!F_.ofenAn)return has('holz')?'Bring das Holz zu Frau Mehlig in die Bäckerei.':(F_.mehligKennt?'Frau Mehligs Ofen braucht Holz. Neben der Werkstatt liegt ein Holzstapel.':'Schau doch mal in der Bäckerei vorbei. Frau Mehlig weiß immer, was los ist.');
 if(!F_.v_t)return 'Der Nebel kommt aus dem Turm. Rechts am Marktplatz geht ein Weg hinauf.';
 if(!F_.gansSchlaeft)return has('brezel')?'Die frische Brezel duftet herrlich. Gertrud würde sicher nicht Nein sagen.':'Gertrud lässt niemanden vorbei, aber sie hat Hunger auf was Leckeres. Frau Mehlig hat bestimmt was.';
 if(!F_.schluessel)return 'Gertrud schläft tief und fest. Jetzt kannst du ihr vorsichtig den Schlüssel abnehmen.';
 if(!F_.torOffen)return 'Probier den großen Schlüssel an der Turmtür.';
 if(!c.r)return 'Der rote Hahn ist festgerostet. Herr Linsners Ölkännchen wirkt da Wunder.';
 if(!c.y)return has('kurbel')?'Steck die Kurbel auf den Stummel am gelben Hahn.':'Am gelben Hahn fehlt der Griff. Frau Mehligs Teigmaschine hat eine Kurbel …';
 if(!c.b)return F_.zettel&&!F_.zettel2?'Auf dem Zettel fehlt das letzte Stück. Frau Mehlig hat heute früh etwas an ihrem Schaufenster gefunden …':F_.zettel?'Zähl auf dem Marktplatz nach: die Tauben (auch oben auf den Dächern!), die Brezeln im Schaufenster und die Zahnräder am Linsner-Schild.':'Das Zahlenschloss am blauen Hahn braucht einen Code. Vielleicht hat der vergessliche Graf ihn irgendwo notiert?';
 if(!F_.grafGesehen)return 'Die Nebelwand ist weg. Ab die Treppe hoch zum Grafen!';
 if(!F_.rosa){if(!has('scherbe'))return 'Unten im Maschinenraum liegt eine rote Glasscherbe. Die könnte noch nützlich sein.';return 'Herr Linsner ist Brillenmacher. Erzähl ihm vom niesenden Grafen und bring ihm das rote Glas.'}
 if(!F_.ende)return 'Bring dem Grafen die rosarote Brille!';
 return 'Wir haben es geschafft, Partner!'}

FZ.add({n:1,funken:[['markt',150,108],['werkstatt',740,300],['baeckerei',620,36],['turmtor',210,200],['maschinenraum',180,412]],title:'Funzel und der Farbdieb',teaser:'Kleinbrunn ist über Nacht grau geworden.',start:'markt',col:{r:false,y:false,b:false},
 endSub:'Kleinbrunn ist wieder bunt.',
 people:{mehlig:['Frau Mehlig','#ff9cc2','-50 -72 100 100',()=>mehHead(f().ofenAn)],linsner:['Herr Linsner','#9fd98b','-48 -46 96 96',()=>linsHead(f().linsnerSieht)],gans:['Gertrud','#f7c48a','4 -150 68 68',()=>gans(0,0,false,!f().schluessel)],graf:['Graf Grauschleier','#c9c3d4','-50 -92 100 140',()=>grafHead(f().ende)]},
 items:{holz:{n:'Holzscheite',ic:IC.holz},magnet:{n:'Magnet',ic:IC.magnet},schnur:{n:'Schnur',ic:IC.schnur},angel:{n:'Magnetangel',ic:()=>`${thick('M8 58 L52 10','trunk',4)}${ln('M52 10 Q56 30 50 38',1.6)}<g transform="translate(34 34) scale(.5)">${IC.magnet()}</g>`},magnetschnur:{n:'Magnet an Schnur',ic:IC.angel},ast:{n:'Langer Ast',ic:()=>thick('M8 56 L56 10','trunk',5)+thick('M36 30 L46 40','trunk',3)+`<ellipse cx="48" cy="42" rx="7" ry="4" ${k('leaf')}/>`},rute:{n:'Angelrute ohne Haken',ic:()=>thick('M8 58 L52 10','trunk',4)+ln('M52 10 Q58 34 50 50',1.6)},fetzen:{n:'Zettel-Fetzen',ic:()=>`<path d="M12 14 H50 L46 22 L52 30 L44 38 L50 50 H12Z" ${k('paper')}/>${ln('M18 24 H38 M18 32 H34 M18 40 H40',2)}`},brille:{n:'Linsners Brille',ic:IC.brille},oel:{n:'Ölkännchen',ic:IC.oel},brezel:{n:'Frische Brezel',ic:IC.brezel},kurbel:{n:'Kurbel',ic:IC.kurbel},schluessel:{n:'Großer Schlüssel',ic:IC.schluessel},scherbe:{n:'Rote Glasscherbe',ic:IC.scherbe},rosa:{n:'Rosarote Brille',ic:IC.rosa}},
 recipes:{'magnet+schnur':()=>{drop('magnet');drop('schnur');give('magnetschnur');F('Schnur an den Magnet geknotet. Jetzt fehlt nur noch eine lange Stange.')},
  'ast+schnur':()=>{drop('ast');drop('schnur');give('rute');F('Schnur an den Ast gebunden – eine Angelrute! Fehlt nur noch etwas, das anbeißt … oder anzieht.')},
  'ast+magnetschnur':()=>{drop('ast');drop('magnetschnur');give('angel');F('Ast, Schnur und Magnet – fertig ist die Magnetangel!')},
  'magnet+rute':()=>{drop('magnet');drop('rute');give('angel');F('Magnet an die Rute geknotet – fertig ist die Magnetangel!')}},
 scenes,hint,
 intro:[['','Kleinbrunn, an einem Morgen im Herbst.'],['funzel','Aufwachen, Partner! Schnell, schau dir das an!'],['funzel','Über Nacht ist ganz Kleinbrunn GRAU geworden. Die Dächer, die Blumen, der Himmel – sogar ich! Dabei bin ich eine Laterne. Ich sollte LEUCHTEN!'],['funzel','Siehst du den Turm da hinten rechts? Da quillt grauer Nebel raus. Wetten, das hat was damit zu tun?'],['funzel','Tipp einfach auf alles, was dir auffällt. Gegenstände wählst du unten aus und benutzt sie dann im Bild. Und wenn du nicht weiterweißt: Ich hab immer einen Tipp für dich.']]});
})();
