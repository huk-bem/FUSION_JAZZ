# Audio-Dateien

Referenziert in `assets/js/jazz.js` → `JAZZ_TRACKS[].audioSrc`. Alle drei
aktuell live:

- ✅ `jazz-changing-moods.mp3` — „Changing Moods" (Jazz Fusion)
- ✅ `jazz-end-of-summer.mp3` — „End of Summer" (Ballad)
- ✅ `jazz-sunday-feeling.mp3` — „Sunday Feeling" (Easy Jazz)

`jazz-end-of-summer.mp3` läuft außerdem als Intro-Soundtrack (siehe
`assets/js/intro.js` / `window.FUSIONJAZZ_INTRO_TRACK` in `index.html`).

Fehlt eine Datei (z. B. bei einem neu ergänzten Track), spielt der Player
automatisch eine kurze synthetisierte Vorschau-Loop im angegebenen BPM,
bis eine echte MP3 mit dem passenden Dateinamen hier abgelegt wird.

`tag`/`bpm` in `jazz.js` sind aktuell grobe redaktionelle Schätzwerte
(BPM wirkt sich nur auf die — hier ungenutzte — Demo-Loop-Fallback-Tempo
aus, nicht auf die echte Wiedergabe) — bei Bedarf einfach anpassen.

Empfehlung: MP3, 128–192 kbps, möglichst < 8 MB pro Track (schnelle
Ladezeit). Die aktuell hinterlegten Dateien liegen bei 64 kbps und teils
über 6 MB — für bessere Ladezeiten gerne durch komprimiertere Versionen
ersetzen (gleicher Dateiname reicht).
