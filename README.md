# HUK FUSION JAZZ

Künstlerseite für **HUK FUSION JAZZ** — die ruhige Schwesterseite von
[HUK FUSION EDM](https://huk-bem.github.io/huk53/): fünf Jazz-Stücke
(Piano Trio, Sax Ballad, Swing, Bossa) aus dem HUK53-Studio, jeweils als
30-Sekunden-Vorschau mit Weiterleitung zu Apple Music/Spotify danach.
Vollständig clientseitig (Vanilla HTML/CSS/JS), keine
Backend-Abhängigkeiten. Aufgebaut im selben Design-System wie HUK FUSION
EDM (gleiche Tokens, Nav-/Footer-Mechanik), mit warmem Gold/Amber-Akzent
statt Pink/Cyan.

Veröffentlicht via GitHub Pages: https://huk-bem.github.io/fusion_jazz/

## Struktur

```
index.html              Startseite (Hero, Tracks, Studio, Footer) — das ist
                         die frühere, ausgeblendete "jazz.html" von HUK53,
                         jetzt als eigenständige Seite
impressum.html          Impressum
datenschutz.html        Datenschutzerklärung
assets/css/style.css    Design-Tokens, Nav, Hero-Grundgerüst, Footer
assets/css/jazz.css     Homepage-Hero + Track-Grid (Gold/Amber-Look)
assets/css/legal.css    Zusatzstyles für Impressum/Datenschutz
assets/css/intro.css    Zusatzstyles für Intro-Modus (Settings-Bar, Sound-Button)
assets/js/main.js       Nav, Hero-Hintergrund-Animation, Stat-Counter, Jahr
assets/js/jazz.js       Track-Player (30-Sekunden-Vorschau je Stück)
assets/js/intro.js      Intro-Modus: Hintergrund-Motiv + Autoplay-Soundtrack
assets/audio/           MP3-Dateien (siehe README dort für Status pro Track)
```

## Tracks austauschen

Titel, Tag/Stil und BPM stehen im `JAZZ_TRACKS`-Array oben in
`assets/js/jazz.js`. Aktuell alle fünf ohne echte Audiodatei — der Player
spielt bis dahin automatisch eine kurze synthetisierte Vorschau-Loop:

- Blue Hour (`jazz-blue-hour.mp3`, Piano Trio)
- Midnight Sax (`jazz-midnight-sax.mp3`, Sax Ballad)
- Velvet Keys (`jazz-velvet-keys.mp3`, Piano Jazz)
- Smoky Room (`jazz-smoky-room.mp3`, Swing)
- Autumn Stroll (`jazz-autumn-stroll.mp3`, Bossa)

Echte MP3 unter dem jeweiligen Dateinamen in `assets/audio/` ablegen, um
den Track live zu schalten — kein Code ändern nötig. `appleUrl`/
`spotifyUrl` in `jazz.js` sind Platzhalter und sollten vor dem Livegang
durch die echten Streaming-Links ersetzt werden.

## Intro-Modus (Hintergrund-Motiv + Autoplay-Soundtrack)

Wie bei der Schwesterseite kann ein „Intro-Modus" aktiviert werden: die
animierte Hero-Hintergrundgrafik läuft dann zusammen mit einem
automatisch startenden, loopenden Soundtrack. Details in
`assets/js/intro.js` (ausführlich kommentiert):

- **Standardmäßig AN** für alle Besucher:innen (`INTRO_ENABLED_DEFAULT =
  true`). Umschalten: Konstante in `assets/js/intro.js` ändern und neu
  deployen.
- **Sound-Button, sofort sichtbar:** Sobald Intro-Modus aktiv ist,
  erscheint unten links ein 🔊/🔇-Button — direkt beim Laden.
- **Versteckter Vorschau-Schalter (nur für dich):** Tippe irgendwo auf
  der Seite (außerhalb eines Textfelds) das Wort **„fusionjazz"**, oder
  drücke **Strg+Umschalt+E** (Cmd+Shift+E auf dem Mac) — öffnet eine
  kleine, sonst unsichtbare Einstellungs-Leiste mit einem Ein/Aus-Schalter.
  Nur lokal in deinem Browser gespeichert (`localStorage`).
- **Soundtrack-Datei:** aktuell `jazz-blue-hour.mp3` (Platzhalter, noch
  nicht hinterlegt — bis dahin läuft nur das Hintergrund-Motiv ohne Ton).

## Impressum & Datenschutz

Adresse/Kontakt sind bereits ausgefüllt (gleiches Studio wie HUK FUSION
EDM). **Vor dem echten Livegang gegenprüfen:** Umsatzsteuer-ID (nur falls
vorhanden) und die Aussage zur Verbraucherstreitbeilegung in
`impressum.html` — Letzteres ist eine rechtsverbindliche Aussage, die nur
du treffen kannst.

## Lokal ansehen

Kein Build nötig — einfach `index.html` öffnen, oder z. B.:

```
npx serve .
```

## Deployment

Push auf `main` deployt automatisch via `.github/workflows/deploy-pages.yml`
auf GitHub Pages. Damit das funktioniert, muss in den Repo-Settings unter
**Pages** die Quelle einmalig auf „GitHub Actions" gestellt werden.
