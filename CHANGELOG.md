# Changelog – Elite TV Systems

Was sich an den 6 Speisekarten-TVs von Eliteburger Bremen geändert hat, neueste Einträge oben.
Das Admin-Panel öffnet sich auf dem Handy unter derselben Adresse wie die TVs.

**Wie neue Versionen live gehen:** Das Deploy-Skript baut das Paket und spielt es auf dem Server aus, die TVs laden innerhalb einer Minute selbst neu. Danach kommt der Stand auch hierher.

---

## 27.12.2026 – „Heute nicht da“ entfernt, Überschriften im Admin sichtbar

- 🔖 Das Standardbild ohne Karte („Elite Systems / SPEISEKARTE“) zeigt jetzt darunter groß in Orange **„V2“**.
- 👀 Die Überschriften im Admin („Globale Effekte“, „Speisekarten & Videos“ samt Erklärtext) sind jetzt zu sehen. Bisher lag der farbige Hintergrund darüber, dort war nur eine leere Fläche.
- 🗑️ Der Abschnitt **„Heute nicht da“** (Gerichte antippen und rot durchstreichen) ist aus dem Admin raus. Die roten Striche auf den TVs sind damit auch weg, sonst wäre ein noch abgehaktes Gericht für immer durchgestrichen geblieben.

## 26.12.2026 – Notbild statt Schwarz, Karten besser geschützt

- 🖼️ **Notbild:** Lädt ein Video nicht, zeigt der TV jetzt das erste Bild des Videos, also die echte Speisekarte samt roten Strichen. Vorher war der TV schwarz oder zeigte nur „SPEISEKARTE“. Kommt gar kein Bild an, erscheint nach 10 s der Platzhalter statt Schwarz. Der TV versucht es von selbst weiter, auch bei Fotos.
- Der Wächter für hängende Videos lässt einem langsamen Start 60 s Zeit, statt ihn alle 10 s abzubrechen. Bleibt ein laufendes Video stehen, greift er weiter nach 10 s ein.
- 🛡️ **Karten geschützt:** Das Handy schickt nur noch die eine Änderung, nicht mehr den ganzen Stand. Ein Handy mit altem Stand kann damit keine neueren Karten mehr überschreiben, und schnelles Antippen verliert keine Striche.
- ↩️ „Zurücksetzen“ fragt vorher nach. Danach steht unter der Karte **„Vorherige Karte zurückholen“**, auch nach dem Hochladen einer neuen.
- Der Server legt vor jeder Änderung den alten Stand ab, einen je Wochentag. Videos und Bilder daraus werden nicht gelöscht.
- Eine belegte Datei auf dem Server kann weder die TVs noch das Speichern dauerhaft aufhalten. Das Handy meldet nach spätestens 15 s, wenn etwas nicht gespeichert wurde.
- ⚡ Die verdeckte Übersicht wird im Vollbild nicht mehr mitgezeichnet. Das braucht auf dem Testrechner nur noch rund ein Viertel der Grafikleistung. Beim Einschalten lädt der TV auch nicht mehr kurz alle Videos auf einmal.
- Pfeiltasten und OK auf der Fernbedienung verstellen im Vollbild nicht mehr unbemerkt den Bildschirm.
- **Wichtig:** Offene Admin-Seiten auf dem Handy einmal neu laden. Alte Seiten können nicht mehr speichern und zeigen „Diese Seite ist veraltet, bitte neu laden“.
- Diagnose: `view` meldet jetzt auch `notbild` und `platzhalter`.

## 10.12.2026 – Kein Schwarz mehr am Videoende

- 🎬 Am Ende jedes Videos springt der TV-Browser an den Anfang und startet dabei seinen Video-Decoder neu. Dabei war das Bild kurz schwarz. Jetzt liegt genau in diesem Moment das erste Bild des Videos über dem Video, bis wieder ein echtes Videobild läuft (höchstens 5 s).
- Das erste Bild ist eine eigene Bilddatei (`posterUrl` im Zustand), die das Handy beim Video-Upload automatisch mit erzeugt. Aus dem laufenden Video abfotografieren geht nicht: Die TV-Browser liefern dabei nur Schwarz. Für die Videos, die schon liefen, wurden die Bilder einmalig nachgereicht.
- Rückmeldung der TVs in der Diagnose: `coverLuma` (Helligkeit des gemerkten Bildes, -1 = keins, nahe 0 = der TV liefert nur Schwarz) und `coverShown` (wie oft das Standbild eingesprungen ist).

## 10.12.2026 – Kein 4K mehr beim Upload

- 🛡️ Videos werden beim Hochladen schon immer automatisch auf 1080p verkleinert. Schaffte ein Gerät das nicht, wurde bisher still das Original hochgeladen – so kam am 25.11. das 4K-Video auf TV 5. Jetzt geht das Original nur noch durch, wenn es höchstens 1920×1080 groß ist. Sonst erscheint eine Meldung, und auf den TVs ändert sich nichts.

## 10.12.2026 – Abstürze: TV 5 in 1080p, Absturz-Protokoll

- 🎞️ Das Video auf TV 5 lag in 4K (3840×2160) vor, alle anderen in 1080p. Die schwachen TV-Browser schaffen 4K kaum, das ist die wahrscheinlichste Ursache für die Abstürze. Es läuft jetzt in 1080p (8 statt 23 MB, optisch gleich). **Neue Videos bitte immer in 1920×1080 hochladen.**
- 📝 Neues **Absturz-Protokoll** auf dem Server: Jeder Neustart eines TVs wird mit Zeit, TV-Nummer und Grund vermerkt. Geplant sind nächtliches Neuladen, neue Version und „Neu laden“ im Admin; alles andere zählt als „ungeplant“ (Absturz, TV aus/an). „Neues Gerät“ heißt, der Browser hat dabei auch seinen Speicher verloren. Dazu steht die Ausfallzeit vor dem Neustart drin.

## 10.12.2026 – Heute nicht da, Effekte pro TV

- ❌ Neuer Bereich **„Heute nicht da“** ganz oben im Handy-Admin: Gericht antippen, dann ist es auf den TVs abgedunkelt und rot durchgestrichen. Nochmal antippen = wieder da, „Alles wieder da“ nimmt alle Striche weg.
  - 41 Gerichte: Burger (TV 6), Pommes, Fingerfood und Dips (TV 5), Getränke und Extras (TV 4)
  - Chili-Cheesepommes werden auch im Hinweis unter den Burgern gestrichen
  - TV 3 (große Menü-Anzeigen) und die wechselnden Bilder links bleiben bewusst ohne Striche
  - Die Speisekarten sind Videos, deshalb sind die Stellen ausgemessen (`src/sold-out-data.js`). Bekommt ein TV ein neues Video, zeigt er keine Striche mehr, bis die Stellen dort neu ausgemessen sind.
- 📺 Neue Karte **„Effekte pro TV“** im Handy-Admin: Schalter für TV 1–6. Aus = auf diesem TV keine GIFs, kein Schnee und keine Deko, die Speisekarte läuft normal weiter.

## 05.11.2026 – Weihnachten

- 🎄 Neuer Effekt **Weihnachten** auf allen 6 TVs (`src/christmas-engine.js`):
  - Christbaumkugeln hängen in den oberen Ecken, goldene Glocken oben, unten Tannenbaum, Schneemann oder Zuckerstange
  - 12 verschiedene Geschenke, verteilt über den unteren Rand, auf keinem TV ein Motiv doppelt
  - dauerhafter Schneefall, gleiche Flocken wie beim Schnee-Effekt
  - alles an Stellen ohne Text, an jedem TV einzeln geprüft (TV 3 auch bei der längsten Überschrift „Double Chili Cheeseburger Menü“)
- Die Deko besteht aus Standbildern (zusammen 164 KB), die sich nicht bewegen. So haben die TV-Prozessoren nur den Schnee und das Video zu tun.
- Quelle: Animationen von LottieFiles (Lottie Simple License, kommerziell nutzbar, ohne Namensnennung), als PNG gerendert in `src/assets/weihnachten/`.
- Neuer Schalter **„🎄 Weihnachten“** ganz oben im Handy-Admin, steht anfangs auf **aus**. Aus = wieder nur Goku & Co.

## 29.10.2026 – Halloween

- 🎃 Neuer Effekt **Halloween** auf allen 6 TVs (`src/halloween-engine.js`):
  - dauerhaft Spinnennetze in den oberen Ecken und glühende Pixel-Kürbisse, je TV an Stellen ohne Text
  - jede Minute ab Sekunde :00: zwei Spinnen krabbeln von TV 1 bis TV 6, ab :03 hüpft auf jedem TV ein großer Kürbis ins Bild, ab :12 seilt sich eine Spinne ab
  - nach ca. 23 s ist alles vorbei, Goku & Co. starten weiterhin bei :30
- Neuer Schalter **„🎃 Halloween“** ganz oben im Handy-Admin. Aus = wieder nur Goku & Co.
- Admin-Panel: Schalter werden bei langen Beschreibungen nicht mehr aus der Karte gedrückt.
- Hinweis: Die Kürbis-/Netz-Positionen sind auf die aktuellen Karten-Videos abgestimmt. Bei neuen Videos prüfen, ob Text verdeckt wird (`DECO` in `src/halloween-engine.js`).

## 26.10.2026 – Dauerbetrieb

- Alle Server-Abfragen der TVs haben ein Zeitlimit von 10 s, damit ein hängender Abruf nichts blockiert.
- Die TVs laden sich jede Nacht zwischen 0 und 1 Uhr einmal neu (nur wenn der Server erreichbar ist und die Seite schon 2 h läuft). Öffnungszeiten 12–23 Uhr bleiben unberührt.

## 25.10.2026 – Animationen und Videos

- Videos werden am Handy beim Hochladen automatisch umgewandelt (H.264, 1080p, 30 fps, ohne Ton), damit sie auf den TVs flüssig laufen.
- Videos werden direkt gestreamt (Wiedergabe aus dem Speicher wurde wieder entfernt, damit blieb das Bild auf TV 2–6 schwarz).
- Animationen im Wechsel alle 2 Minuten ab :30, nie zwei gleichzeitig:
  - **Goku** und **Ruffy** laufen von TV 1 bis TV 6
  - **SpongeBob** taucht klein unten rechts auf TV 6 auf
  - **Gon** erscheint unten in der Mitte von TV 4
- Handy-Admin: alle TVs auf einmal neu laden, PIN-Bildschirm „Elite Systems Login“ mit Logo.
- Mauszeiger und Übersicht-Knopf blenden sich im Vollbild aus, solange niemand die Fernbedienung benutzt.
- Standardbild der Speisekarte mit Titel „Elite Systems“ und Logo.
- Diverse Fehler aus einer Durchsicht behoben.

## 24.10.2026 – Eigener Server

- Firebase ersetzt durch einen eigenen kleinen Server (`server/server.mjs` für lokal).
- **Schneefall** auf allen TVs gleichzeitig (alle 5 Minuten 20 s, im Admin schaltbar).
- Eigenes Hosting mit automatischer Auslieferung neuer Versionen.
- Videos (MP4) können direkt vom Handy hochgeladen werden und laufen in Endlosschleife.

## 24.10.2026 – Ausgangsstand

- Ursprüngliche Version von zemerini01: Digital Signage für 6 TVs, Goku-Lauf über alle Bildschirme, Google-Drive-Videos.
