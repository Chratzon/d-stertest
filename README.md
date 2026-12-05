# Funzel – Abenteuer in Kleinbrunn

Zehn kleine Point-and-Click-Abenteuer mit **Funzel**, einer sprechenden Laterne. Das Spiel läuft komplett im Browser, auch offline, und ist als PWA installierbar.

| Teil | Titel | Der Kniff |
|---|---|---|
| 1 | Funzel und der Farbdieb | Die Welt ist grau. Jedes Rätsel bringt eine Grundfarbe zurück, Mischfarben tauchen von selbst auf. |
| 2 | Funzel und die lange Nacht | Die Sonne geht nicht auf. Nur was beleuchtet ist, kann man sehen und benutzen. |
| 3 | Funzel und der Spiegeljahrmarkt | Durch einen Zauberspiegel geht es in eine gespiegelte Welt. Was man hier tut, spiegelt sich drüben. |
| 4 | Funzels Funke | Mit einer Zeituhr geht es hundert Jahre zurück, zur Uhrmacherin, die Funzel gebaut hat. |
| 5 | Funzel und der Wintermarkt | Schneehaufen freischaufeln, eine zugefrorene Tür auftauen, einen Stern retten. |
| 6 | Funzel und der Brunnengeist | Tauchen mit Luftanzeige. An Blubberquellen wird nachgetankt. |
| 7 | Funzel im Mäuseland | Mit der Wunderlupe schrumpfen und wachsen. Klein ist alles riesig. |
| 8 | Funzel und das Glockenspiel | Melodien anhören und auf bunten Glocken nachspielen. |
| 9 | Funzel und die Wettermaschine | Sonne, Regen und Wind per Knopfdruck umschalten. |
| 10 | Funzels Überraschungsfest | Funzel darf nichts merken. Einladungen über eine Karte verteilen, den Festplatz schmücken. |

Jeder Teil ist für sich spielbar und dauert etwa 15 bis 30 Minuten.

## Spielen

- Auf Dinge im Bild tippen: anschauen, reden, mitnehmen oder hingehen
- Gegenstand unten antippen, dann ins Bild tippen: benutzen
- Gegenstand antippen, dann einen zweiten: kombinieren
- **Tipp**: Funzel verrät, was als Nächstes zu tun ist
- **Zeigen**: blendet kurz alle klickbaren Stellen ein
- Der Spielstand wird pro Teil automatisch auf dem Gerät gespeichert
- Vor jedem Teil fragt das Spiel, wer spielt. Die Zeit läuft oben rechts mit, am Ende gibt es einen Eintrag in der Bestenliste (pro Teil, nur auf dem Gerät)

## Aufbau

- `index.html`: Oberfläche und Layout
- `engine.js`: Spiel-Engine (Farben, Dialoge, Inventar, Szenen, Speichern, Kapitelauswahl)
- `art.js`: wiederverwendbare Schauplätze von Kleinbrunn
- `teil1.js` bis `teil10.js`: die zehn Abenteuer
- `datenschutz.html`: Datenschutzerklärung (vor der Veröffentlichung Name und Kontakt eintragen)
- `fonts/`: Schrift Fredoka, lokal eingebunden (SIL Open Font License 1.1, siehe `fonts/OFL-Fredoka.txt`)
- `manifest.webmanifest` + `sw.js`: Installation und Offline-Betrieb

Kein Build-Schritt nötig. Hosting z. B. über GitHub Pages (Branch `main`, Ordner `/`).
