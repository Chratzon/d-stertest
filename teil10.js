/* Teil 10 – Funzels Überraschungsfest */
'use strict';
(()=>{
const {S,k,kn,ln,tl,thick,txt,OL,cloud,render,go,give,drop,has,talk,F,N,save,sfx,flash,showEnd,playNotes,funzelSVG,linsHead,mehHead,grafHead,gans}=FZ;
const f=()=>S.f;
const L=t=>talk([['linsner',t]]);
const GAESTE=['mehlig','graf','kasimir','fabulon','gertrud','paul'];
const DEKO=['torte','girlande','ballons','feuerwerk','lampions','geschenk'];

/* ---------- Karte ---------- */
function karte(){const o=f();let s=`<rect width="800" height="450" fill="#e9d8b4"/><rect x="14" y="14" width="772" height="422" rx="18" fill="#f3e6c8" stroke="#8a6a3c" stroke-width="4"/>`;
 s+=`<path d="M60 430 Q160 300 120 200 T220 40" fill="none" stroke="#7fb9e0" stroke-width="22" stroke-linecap="round"/>`;
 s+=`<path d="M200 330 L400 260 L600 300 M400 260 L420 140 L640 110 M400 260 L560 380 M200 330 L290 170" fill="none" stroke="#b08a56" stroke-width="7" stroke-dasharray="2 12" stroke-linecap="round"/>`;
 const P=[['werkstatt',200,330,'Werkstatt','wallBlue','roofBlue'],['markt',400,260,'Marktplatz','paper','red'],['baeckerei',600,300,'Bäckerei','wallPink','roofRed'],['turmtor',420,140,'Turm','stone','roofPurple'],['hof',640,110,'Mooshof','barn','wood2'],['jahrmarkt',560,380,'Festwiese','tent2','tent'],['wiese',290,170,'Wiese','tree','trunk']];
 P.forEach(([id,x,y,n,w,r])=>{s+=id==='wiese'?`<rect x="${x-4}" y="${y-30}" width="8" height="30" ${k(r)}/><circle cx="${x}" cy="${y-38}" r="20" ${k(w)}/><circle cx="${x-18}" cy="${y-22}" r="13" ${k(w)}/>`:id==='markt'?`<circle cx="${x}" cy="${y}" r="30" ${k('cobble')}/><circle cx="${x}" cy="${y}" r="12" ${k('water')}/>`:id==='turmtor'?`<rect x="${x-14}" y="${y-56}" width="28" height="60" ${k(w)}/><path d="M${x-20} ${y-54} L${x} ${y-86} L${x+20} ${y-54}Z" ${k(r)}/>`:id==='jahrmarkt'?`<path d="M${x-30} ${y+4} L${x} ${y-44} L${x+30} ${y+4}Z" ${k(r)}/><path d="M${x-12} ${y+4} L${x} ${y-44} L${x+12} ${y+4}Z" ${k(w)}/>`:`<rect x="${x-24}" y="${y-26}" width="48" height="32" ${k(w)}/><path d="M${x-30} ${y-24} L${x} ${y-50} L${x+30} ${y-24}Z" ${k(r)}/>`;
  s+=`<rect x="${x-54}" y="${y+12}" width="108" height="24" rx="12" fill="#fff8e6" stroke="#8a6a3c" stroke-width="2"/>`+txt(x,y+29,13,n,'ink',600);
  const g={baeckerei:'mehlig',turmtor:['graf','gertrud'],hof:'kasimir',jahrmarkt:'fabulon',wiese:'paul'}[id];
  if(g&&o.einl){const L_=[].concat(g);const done=L_.every(x=>o['inv_'+x]);s+=`<circle cx="${x+40}" cy="${y-30}" r="11" fill="${done?'#5fd16a':'#ffd46b'}" stroke="#2a2630" stroke-width="2"/>`+txt(x+40,y-25,12,done?'✓':'!','ink',700)}});
 s+=`<g transform="translate(720 70)"><circle r="34" fill="#fff8e6" stroke="#8a6a3c" stroke-width="3"/>${txt(0,-14,14,'N','ink')}<path d="M0 -6 L8 16 L0 10 L-8 16Z" fill="#c0563a"/></g>`;
 s+=`<g transform="translate(110 60)">${txt(0,0,22,'Kleinbrunn','ink',700)}</g>`;
 return s}

/* ---------- Festplatz ---------- */
function partyhat(x,y,s=1,c='pink'){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0 L0 -36 L14 0Z" ${k(c)}/>${ln('M-8 -10 L8 -16 M-4 -22 L6 -26',2)}<circle cy="-38" r="5" ${k('yellow')}/></g>`}
function festplatz(){const o=f();let s=ART.markt({});
 if(o.d_girlande){const C=['red','yellow','blue','green','pink','orange'];s+=ln('M30 200 Q400 300 770 200',2.5)+Array.from({length:14},(_,i)=>{const t=(i+.5)/14,x=30+740*t,y=200+4*100*t*(1-t);return `<circle cx="${x.toFixed(0)}" cy="${(y+8).toFixed(0)}" r="9" ${k(C[i%6])}/><circle cx="${x.toFixed(0)}" cy="${(y+8).toFixed(0)}" r="3" fill="#2a2630"/>`}).join('')}
 if(o.d_ballons)s+=[[340,170,'red'],[372,150,'yellow'],[408,160,'blue'],[440,176,'green'],[388,126,'pink']].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="22" ${k(c)}/>${ln(`M${x} ${y+22} Q${x+4} ${y+70} 400 250`,1.4)}`).join('');
 s+=`<rect x="510" y="356" width="200" height="14" rx="4" ${k('wood3')}/>${ln('M524 370 v44 M696 370 v44',6)}`;
 if(o.d_lampions)s+=lampions();
 if(o.d_geschenk)s+=geschenk(688,356);
 if(o.d_torte)s+=`<g transform="translate(610 356)"><rect x="-54" y="-30" width="108" height="30" rx="6" ${k('pink')}/><rect x="-40" y="-56" width="80" height="26" rx="6" ${k('white')}/><rect x="-26" y="-78" width="52" height="22" rx="6" ${k('pink')}/>${[-18,-6,6,18].map(x=>`<rect x="${x-2}" y="-96" width="4" height="18" ${k('yellow')}/><path class="flick k-fireYe" d="M${x} -96 q-4 -6 0 -12 q4 6 0 12z"/>`).join('')}</g>`;
 s+=`<rect x="80" y="380" width="70" height="40" rx="6" ${k('metal2')}/>`;
 if(o.d_feuerwerk)s+=[[92,'red'],[112,'blue'],[132,'yellow']].map(([x,c])=>`<rect x="${x-6}" y="330" width="12" height="50" rx="3" ${k(c)}/><path d="M${x-8} 332 L${x} 316 L${x+8} 332Z" ${k('white')}/>`).join('');
 if(o.ende){
  s+=[[150,80,'#e23b3f'],[400,60,'#ffd23f'],[650,90,'#3a7bd5'],[280,120,'#4caf50'],[540,40,'#ff9cc2']].map(([x,y,c],i)=>`<g transform="translate(${x} ${y})">${Array.from({length:12},(_,j)=>`<path d="M0 0 L${(Math.cos(j*Math.PI/6)*46).toFixed(1)} ${(Math.sin(j*Math.PI/6)*46).toFixed(1)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`).join('')}<animateTransform attributeName="transform" type="scale" values="0;1.2;1" dur="1.4s" begin="${i*.3}s" additive="sum" fill="freeze"/></g>`).join('');
  [[90,mehHead(true),.8,'dress'],[200,linsHead(true),.8,'linsCoat'],[300,grafHead(true),.62,'grafCoat'],[510,ART3.fabHead(true),.6,'robe']].forEach(([x,h,sc,c])=>{s+=`<path d="M${x-38} 450 Q${x-40} 330 ${x} 326 Q${x+40} 330 ${x+38} 450Z" ${k(c)}/><g transform="translate(${x} 300) scale(${sc})">${h}</g>`});
  s+=`<g transform="translate(690 420) scale(.55)">${ART.rooster(true)}</g>`+gans(560,450,false,false,.5)+`<g transform="translate(460 420) scale(.7)">${ART3.muemmel(true)}</g>`;
  s+=`<circle cx="400" cy="250" r="70" fill="#ffd46b" opacity=".3"/><g transform="translate(350 190) scale(1.7)">${funzelSVG({happy:true,dim:false})}</g>`+partyhat(401,206,1.2,'red');
 }
 return s}

const toMap={n:'Zur Karte',r:[0,0,80,80],go:'karte',arrow:[40,40,'u']};
function lampions(){const C=['red','yellow','orange','pink','blue'];return ln('M236 214 Q280 236 324 212',1.6)+ln('M244 254 Q284 270 318 250',1.6)+[[248,222],[270,230],[294,228],[316,218],[258,260],[284,266],[308,258]].map(([x,y],i)=>`${ln(`M${x} ${y} v6`,1.4)}<ellipse cx="${x}" cy="${y+15}" rx="9" ry="10" ${k(C[i%5])}/>${ln(`M${x-9} ${y+15} h18`,1.2)}<rect x="${x-4}" y="${y+4}" width="8" height="3" ${k('dark')}/>`).join('')}
function geschenk(x,y,sc=1){return `<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-18" y="-30" width="36" height="30" rx="3" ${k('blue')}/><rect x="-21" y="-36" width="42" height="9" rx="2" ${k('blue')}/><rect x="-3" y="-36" width="6" height="36" ${k('yellow')}/><path d="M0 -36 Q-16 -50 -12 -38 Q-10 -34 0 -36 Q16 -50 12 -38 Q10 -34 0 -36Z" ${k('yellow')}/></g>`}
const scenes={
 werkstatt:{
  draw:()=>ART.werkstatt({person:'linsner',sees:true})+`<rect x="40" y="150" width="120" height="180" rx="8" ${k('wood2')}/><rect x="50" y="160" width="100" height="160" rx="6" ${k('wood')}/><circle cx="138" cy="240" r="5" ${k('brass')}/>`+(f().ende?'':`<text class="zz" x="70" y="140">psst!</text>`),
  hs:()=>[
   {n:'Herr Linsner',r:[548,140,132,290],act:linsnerTalk,no:()=>L('Psst! Das ist schön, aber bring es lieber zum Festplatz.')},
   {n:'Schrank',r:[40,150,120,180],act:()=>talk([['','Aus dem Schrank klingt es gedämpft: „Herr Linsner? Ist das Polieren bald fertig? Hier drin ist es so dunkel!“'],['linsner','Gleich, Funzel, gleich! Psst …']])},
   toMap]},
 karte:{
  enter:()=>{if(!f().v_k){f().v_k=1;N('Eine Karte von Kleinbrunn. Tipp auf einen Ort, um hinzugehen. Ein gelbes Ausrufezeichen heißt: Hier wartet noch jemand auf eine Einladung.')}},
  draw:karte,
  hs:()=>[
   {n:'Werkstatt',c:[200,320,44],go:'werkstatt'},{n:'Marktplatz (Festplatz)',c:[400,258,44],go:'markt'},{n:'Bäckerei',c:[600,292,44],go:'baeckerei'},
   {n:'Turm',c:[420,110,48],go:'turmtor'},{n:'Mooshof',c:[640,98,44],go:'hof'},{n:'Festwiese',c:[560,370,44],go:'jahrmarkt'},{n:'Wiese',c:[290,160,44],go:'wiese'}]},
 markt:{
  draw:festplatz,
  hs:()=>{const o=f();return [
   {n:'Festtisch',r:[506,280,210,140],act:()=>L(o.d_torte?(o.d_geschenk?'Torte und Geschenk – perfekt!':'Die Torte steht! Neben der Torte ist noch Platz für ein Geschenk.'):'Hier kommt die Geburtstagstorte hin. Und ein Geschenk!'),use:{torte:()=>deko('torte','Die riesige Geburtstagstorte steht auf dem Festtisch. Mmmh!'),geschenk:()=>deko('geschenk','Das Geschenk mit der goldenen Schleife steht neben der Torte. Funzel wird Augen machen!'),schachtel:()=>L('Ohne Schleife? Das sieht doch nicht nach Geschenk aus!')}},
   {n:'Zwischen den Häusern',r:[220,150,360,90],act:()=>L(o.d_girlande?'Die Glitzergirlande sieht fantastisch aus!':'Hier zwischen den Häusern wäre Platz für eine Girlande.'),use:{girlande:()=>deko('girlande','Die Knopf-Girlande spannt sich quer über den Marktplatz und glitzert in der Sonne.')}},
   {n:'Brunnen',r:[312,230,176,162],act:()=>L(o.d_ballons?'Die Luftballons tanzen am Brunnen.':'Am Brunnen könnte man prima Luftballons festbinden.'),use:{ballons:()=>deko('ballons','Die Zauberballons binden sich von selbst am Brunnen fest. Typisch Fabulon!')}},
   {n:'Abschussrampe',r:[70,320,90,110],act:()=>L(o.d_feuerwerk?'Das Feuerwerk ist startklar.':'Eine Abschussrampe. Fürs Feuerwerk vom Grafen.'),use:{feuerwerk:()=>deko('feuerwerk','Drei dicke Raketen stehen startklar auf der Rampe.')}},
   {n:'Baum',r:[226,188,104,110],act:()=>L(o.d_lampions?'Die Lampions leuchten bunt im Baum.':'Der Baum hätte gern ein bisschen Festschmuck.'),use:{lampions:()=>deko('lampions','Paul hängt die Lampions in den Baum. Sie leuchten in allen Farben!')}},
   ].concat(o.ende?[]:[toMap])}},
 wiese:{
  draw:()=>ART9.wiese(),
  hs:()=>[{n:'Paul',r:[290,280,70,150],act:()=>gast('paul'),use:{einladung:()=>einladen('paul')}},
   {n:'Drachen',r:[190,40,110,120],act:()=>F('Pauls Drachen tanzt hoch über der Wiese.')},toMap]},
 baeckerei:{
  draw:()=>ART.baeckerei({ofenAn:true,happy:true,tray:true,kurbel:true}),
  hs:()=>[{n:'Frau Mehlig',r:[372,100,128,168],act:()=>gast('mehlig'),use:{einladung:()=>einladen('mehlig')}},toMap]},
 turmtor:{
  draw:()=>ART.turmtor({torOffen:true,schild2:true,gansSchlaeft:false,key:false}),
  hs:()=>[
   {n:'Gertrud',r:[612,262,142,146],act:()=>gast('gertrud'),use:{einladung:()=>einladen('gertrud')}},
   {n:'In den Turm',r:[382,170,156,214],go:'turmspitze'},
   toMap]},
 turmspitze:{
  draw:()=>ART.turmspitze({ende:true}),
  hs:()=>[
   {n:'Graf Grauschleier',r:[478,52,170,376],act:()=>gast('graf'),use:{einladung:()=>einladen('graf')}},
   {n:'Treppe runter',r:[0,384,150,66],go:'turmtor',arrow:[40,420,'d']}]},
 hof:{
  draw:()=>ART2.hof({day:true,stall:true,eimer:true}),
  hs:()=>[{n:'Kasimir',r:[586,190,110,122],act:()=>gast('kasimir'),use:{einladung:()=>einladen('kasimir')}},
   {n:'Kuh Berta',r:[140,290,150,90],act:()=>talk([['berta','Muuh! Eine Party? Ich bring die Milch für den Kakao.']])},toMap]},
 jahrmarkt:{
  draw:()=>ART3.jahrmarkt(false,{rad:true,muenze:true,muemmel:true})+ART3.fabulon(590,214,true).replace('translate(590 214)','translate(590 214) scale(.72)'),
  hs:()=>[{n:'Zauberer Fabulon',r:[540,180,110,200],act:fabulonTalk,use:{einladung:()=>einladen('fabulon'),schachtel:fabulonTalk}},toMap]}
};
const GEB={mehlig:['mehlig',[['mehlig','Eine Einladung? Für … Funzels Geburtstag? Hundertfünfundzwanzig Jahre?!'],['mehlig','Da back ich die größte Torte, die Kleinbrunn je gesehen hat! Moment …'],['','Frau Mehlig wirbelt durch die Backstube. Mehl staubt, der Ofen bullert – und schon steht eine dreistöckige Torte da.'],['mehlig','Bring sie zum Festplatz. Aber nicht naschen!']],'torte'],
 graf:['graf',[['graf','Ein Überraschungsfest für Funzel? Großartig!'],['graf','Ich steuere das Feuerwerk bei. Bunt natürlich – seit der rosaroten Brille liebe ich Farben!']],'feuerwerk'],
 kasimir:['kasimir',[['kasimir','Kikeriki! Ein Fest für Funzel? Die Laterne, die mich zum Turm gebracht hat?'],['kasimir','Ich und die Hühner singen ein Ständchen. Wir proben sofort! Gack-gack-kikeriki!']],null],
 fabulon:['fabulon',[['fabulon','Hokus Pokus! Eine Geburtstagsfeier für unsere kleine Laterne!'],['fabulon','Ich zaubere die Dekoration. Hier, Zauberluftballons – die binden sich von selbst fest!'],['muemmel','*hoppel* *freu*']],'ballons'],
 paul:['paul',[['paul','Eine Party für Funzel? Juhu! Darf ich mit meinem Drachen kommen?'],['paul','Ich hab noch Lampions vom Laternenumzug. Die kannst du zum Schmücken haben!']],'lampions'],
 gertrud:['gans',[['gans','SCHNATT!'],['','Gertrud betrachtet die Einladung, schnattert begeistert und watschelt zu ihrem Nest.'],['','Sie kommt mit einer langen Girlande zurück – aus lauter glitzernden, bunten Knöpfen.'],['linsner','(Aus der Ferne:) Meine Knöpfe! … Ach, für Funzel? Na gut.']],'girlande']};
function gast(g){const o=f();
 if(o['inv_'+g])return talk([[GEB[g][0],{mehlig:'Ich freu mich so auf das Fest!',graf:'Das Feuerwerk wird spektakulär!',kasimir:'Kikeri-proben, proben, proben!',fabulon:'Wir sehen uns auf dem Festplatz!',gertrud:'Schnatter!',paul:'Mein Drachen kommt auch!'}[g]]]);
 if(!has('einladung'))return talk([[GEB[g][0],'Hallo! Was gibt es denn?'],['','Du hast gerade keine Einladung dabei. Herr Linsner hat sie in der Werkstatt.']]);
 talk([['','Tipp unten auf die Einladungen und dann auf '+{mehlig:'Frau Mehlig',graf:'den Grafen',kasimir:'Kasimir',fabulon:'Fabulon',gertrud:'Gertrud',paul:'Paul'}[g]+'.']])}
function einladen(g){const o=f();if(o['inv_'+g])return gast(g);o['inv_'+g]=1;o.anz=(o.anz||6)-1;if(o.anz<=0)drop('einladung');
 const [who,lines,item]=GEB[g];render();sfx('get');talk(lines.concat(item?[()=>give(item)]:[]).concat(o.anz<=0?[['','Das war die letzte Einladung! Jetzt den Festplatz schmücken.']]:[]))}
function fabulonTalk(){const o=f();
 if(o.inv_fabulon&&has('schachtel')){drop('schachtel');give('geschenk');sfx('magic');render();return talk([['fabulon','Ein Geschenk ohne Schleife? Das geht ja gar nicht!'],['fabulon','Hokus Pokus, Schleifenfokus!'],['','Aus Fabulons Zylinder schlängelt sich ein goldenes Band und bindet sich ganz von selbst um die Schachtel.'],['muemmel','*hoppel* *staun*']])}
 if(!o.inv_fabulon&&has('schachtel')&&!has('einladung'))return talk([['fabulon','Hübsche Schachtel!']]);
 gast('fabulon')}
function deko(d,t){const o=f();o['d_'+d]=1;drop(d);render();sfx('get');talk([['',t]].concat(DEKO.every(x=>o['d_'+x])?[['','Der Festplatz ist fertig geschmückt! Zeit, Herrn Linsner Bescheid zu sagen.']]:[]))}
function linsnerTalk(){const o=f();
 if(o.ende)return L('Was für ein Fest!');
 if(!o.einl){o.einl=1;o.anz=6;give('einladung');give('schachtel');render();
  return talk([['linsner','Psst! Leise! Komm her …'],['linsner','Morgen hat Funzel Geburtstag. Hundertfünfundzwanzig Jahre! Und Funzel weiß nicht, dass wir es wissen.'],['linsner','Wir machen ein Überraschungsfest! Ich hab Funzel zum „Polieren“ in den Schrank gesetzt. Da hört er nichts.'],['linsner','Hier sind sechs Einladungen: für Frau Mehlig, den Grafen, Gertrud, Kasimir, Zauberer Fabulon und Paul.'],['linsner','Und hier ist mein Geschenk für Funzel: ein Docht aus Goldfaden. Leider hab ich keine Schleife. Vielleicht kann jemand eine herbeizaubern?'],['linsner','Verteil sie – und dann schmücken wir den Marktplatz. Oben rechts geht es zur Karte. Viel Glück!']])}
 const fehlt=GAESTE.filter(g=>!o['inv_'+g]).length,deko_=DEKO.filter(x=>!o['d_'+x]).length;
 if(fehlt||deko_)return L(fehlt?`Noch ${fehlt} Einladung${fehlt===1?'':'en'} zu verteilen!`:`Fast fertig! Noch ${deko_} Sache${deko_===1?'':'n'} für den Festplatz.`);
 finale()}
function finale(){if(!FZ.gate())return;const o=f();o.ende=1;
 talk([['linsner','Alles bereit? Großartig! Dann hol ich jetzt das Geburtstagskind.'],['linsner','Funzel, das Polieren ist fertig! Komm, wir machen einen kleinen Spaziergang zum Marktplatz.'],['','Aus dem Schrank: „Endlich! Ich dachte schon, ich muss da drin übernachten.“'],()=>{S.scene='markt';render();sfx('end');flash('#ffd46b')},['','„ÜBERRASCHUNG!!!“'],['','Frau Mehlig, der Graf, Fabulon und Mümmel, Kasimir, Gertrud und Paul – alle sind da. Feuerwerk knallt in allen Farben über dem Marktplatz.'],()=>playNotes([0,1,2,3,3,2,1,1,0]),['kasimir','Kikeri-Ständchen! Hoch soll sie leuchten, hoch soll sie leuchten …'],['funzel','Ihr … ihr habt das alles für mich gemacht? Ich … ich glühe ja richtig vor Freude!'],['mehlig','Hundertfünfundzwanzig Jahre, Funzel! Und keinen Tag älter als ein Fünkchen.'],['graf','Auf die hellste Laterne von Kleinbrunn!'],['funzel','Partner, das ist der schönste Tag in meinen ganzen hundertfünfundzwanzig Jahren. Danke für zehn wunderbare Abenteuer. Ich hab dich lieb!'],()=>showEnd('Ihr habt Funzels Überraschungsfest in {min} vorbereitet. Danke, dass ihr alle zehn Abenteuer in Kleinbrunn mit Funzel erlebt habt!')])}
function hint(){const o=f();
 if(!o.einl)return 'Komm mal her, ich muss dir was verraten! Sprich mit mir.';
 const fehlt=GAESTE.filter(g=>!o['inv_'+g]);
 if(fehlt.length){const n={mehlig:'Frau Mehlig in der Bäckerei',graf:'den Grafen am Turm',kasimir:'Kasimir auf dem Mooshof',fabulon:'Fabulon auf der Festwiese',gertrud:'Gertrud am Turm',paul:'Paul auf der Wiese'};return 'Noch einladen: '+fehlt.map(g=>n[g]).join(', ')+'. Über die Karte oben rechts kommst du überall hin.'}
 const d=DEKO.filter(x=>!o['d_'+x]);
 if(d.length){const n={torte:'die Torte auf den Festtisch',girlande:'die Girlande zwischen die Häuser',ballons:'die Ballons an den Brunnen',feuerwerk:'das Feuerwerk auf die Rampe',lampions:'die Lampions in den Baum',geschenk:'das Geschenk auf den Festtisch'};const h=d.filter(x=>has(x));if(h.length)return 'Auf dem Festplatz: '+h.map(x=>n[x]).join(', ')+'.';if(has('schachtel'))return 'Meinem Geschenk fehlt noch eine Schleife. Ein Zauberer könnte bestimmt eine herbeizaubern – zeig Fabulon die Schachtel.';return 'Noch nicht alles für den Festplatz beisammen.'}
 return 'Alles fertig! Komm zu mir in die Werkstatt, dann hole ich Funzel.'}

FZ.add({n:10,funken:[['baeckerei',700,80],['hof',60,200],['jahrmarkt',462,232],['turmspitze',120,140],['turmtor',210,200]],title:'Funzels Überraschungsfest',teaser:'Pssst! Funzel darf nichts merken.',start:'werkstatt',hintWho:'linsner',init:()=>{S.f.drachen=1},
 endTitle:'Alles Gute, Funzel!',endSub:'Hundertfünfundzwanzig Jahre und kein bisschen müde.',
 people:{linsner:['Herr Linsner','#9fd98b','-48 -46 96 96',()=>linsHead(true)],mehlig:['Frau Mehlig','#ff9cc2','-50 -72 100 100',()=>mehHead(true)],graf:['Graf Grauschleier','#c9c3d4','-50 -92 100 140',()=>grafHead(true)],gans:['Gertrud','#f7c48a','4 -150 68 68',()=>gans(0,0,false,false)],
  kasimir:['Kasimir','#f28a24','-16 -96 80 80',()=>ART.rooster(true)],berta:['Kuh Berta','#e9e2d6','-110 -60 70 70',()=>ART2.berta(false)],fabulon:['Zauberer Fabulon','#b9a6ff','-48 -100 96 120',()=>ART3.fabHead(true)],muemmel:['Mümmel','#f6b8c8','-34 -56 68 80',()=>ART3.muemmel(true)],paul:['Paul','#ff8a8d','-30 -150 60 60',()=>ART5.paul(0,0,true)]},
 items:{
  einladung:{n:'Einladungen',ic:()=>`<rect x="10" y="18" width="40" height="30" rx="3" transform="rotate(-8 30 33)" ${k('paper')}/><rect x="14" y="16" width="40" height="30" rx="3" ${k('paper')}/>${ln('M14 16 L34 34 L54 16',2)}<circle cx="34" cy="34" r="5" ${k('red')}/>`},
  torte:{n:'Geburtstagstorte',ic:()=>`<rect x="10" y="38" width="44" height="16" rx="4" ${k('pink')}/><rect x="16" y="24" width="32" height="14" rx="4" ${k('white')}/>${[24,32,40].map(x=>`<rect x="${x-1.5}" y="12" width="3" height="12" ${k('yellow')}/>`).join('')}`},
  feuerwerk:{n:'Feuerwerk',ic:()=>[[20,'red'],[32,'blue'],[44,'yellow']].map(([x,c])=>`<rect x="${x-5}" y="22" width="10" height="34" rx="3" ${k(c)}/><path d="M${x-6} 24 L${x} 10 L${x+6} 24Z" ${k('white')}/>`).join('')},
  girlande:{n:'Knopf-Girlande',ic:()=>`${ln('M6 20 Q32 46 58 20',2)}`+[[12,26,'red'],[22,34,'yellow'],[32,37,'blue'],[42,34,'green'],[52,26,'pink']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="6" ${k(c)}/>`).join('')},
  lampions:{n:'Lampions',ic:()=>ln('M6 14 Q32 24 58 14',1.6)+[[16,'red'],[32,'yellow'],[48,'blue']].map(([x,c])=>`<ellipse cx="${x}" cy="${36}" rx="10" ry="12" ${k(c)}/>${ln(`M${x} 18 v12 M${x-10} 36 h20`,1.3)}`).join('')},
  schachtel:{n:'Geschenkschachtel',ic:()=>`<rect x="14" y="24" width="36" height="30" rx="3" ${k('blue')}/><rect x="11" y="18" width="42" height="9" rx="2" ${k('blue')}/>`},
  geschenk:{n:'Geschenk',ic:()=>geschenk(32,56,1.05)},
  ballons:{n:'Zauberluftballons',ic:()=>[[22,24,'red'],[40,20,'blue'],[32,36,'yellow']].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="12" ${k(c)}/>${ln(`M${x} ${y+12} L32 60`,1.4)}`).join('')}},
 scenes,hint,
 intro:[['','Kleinbrunn, an einem ganz besonderen Morgen.'],['','Funzel ist heute nicht dabei. Herr Linsner hat ihn „zum Polieren“ in seinen Schrank gesetzt.'],['linsner','Psst! Hierher! Ich muss dir ein Geheimnis verraten.']]});
})();
