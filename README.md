# Funzel und der Farbdieb

Ein kleines Point-and-Click-Abenteuer als PWA – läuft komplett im Browser, auch offline.

Über Nacht ist das Städtchen Kleinbrunn grau geworden. Zusammen mit der sprechenden Laterne **Funzel** findest du heraus, wer die Farben gestohlen hat, und holst sie zurück. Mit jedem gelösten Rätsel wird die Welt ein Stück bunter: erst Rot, dann Gelb, dann Blau – und wo zwei Grundfarben zurück sind, tauchen auch die Mischfarben wieder auf.

## Spielen

- Auf Dinge im Bild tippen: anschauen, reden, mitnehmen oder hingehen
- Gegenstand unten antippen, dann ins Bild tippen: benutzen
- Gegenstand antippen, dann einen zweiten: kombinieren
- **Tipp**: Funzel verrät, was als Nächstes zu tun ist
- **Zeigen**: blendet kurz alle klickbaren Stellen ein
- Der Spielstand wird automatisch im Browser gespeichert

Am schönsten im Querformat. Spieldauer etwa 15–30 Minuten.

## Technik

- Eine einzige `index.html` ohne Build-Schritt, alle Grafiken als SVG im Code
- Farbsystem: Jede Farbe ist an die Grundfarben r/y/b gebunden und wird grau dargestellt, bis alle ihre Grundfarben befreit sind
- `manifest.webmanifest` + `sw.js` für Installation und Offline-Betrieb
- Hosting z. B. über GitHub Pages (Branch `main`, Ordner `/`)
