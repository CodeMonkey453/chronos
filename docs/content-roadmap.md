# Chronos Content-Roadmap & Qualitätssystem

> Stand: **Chronos 2.0 — Medien-Sprint (*Frühe Neuzeit*-Hörfolge `6:36` live, *19. Jahrhundert* gestartet, alle 3 Restquellen bereit)** (**9 von 9 Themen-Pfaden voll ausgebaut** mit Entscheidungsszenen, Alltagsfakten & Artefakt-Meilensteinen, **35 Lektionen**, **312 Fragen**, **11 Fragetypen**, **18 italienische Sprach-Häppchen**, **29 Völker**, **31 Museums-Artefakte**, 6 Epochen, **74 lokale Bildnachweise** via `CacheFirst`, 90 Vorlese-MP3s + 3 UI-SFX, 1 App-Erklärvideo `85 s`, **5 fertige NotebookLM-Pakete** *Antike* + *Römer* + *Mittelalter Audio & Video* + *Italien* + *Frühe Neuzeit Audio*).
> Verbindliche Inhaltsregeln: siehe `.agents/rules/history-content.md` (Quellenpflicht, Unsicherheiten explizit markieren, kein Jahr `0`, nichts erfinden).

---

## Verbindliche Produkt-Regel: Podcasts & Lernvideos (NotebookLM)

- **KEINE Einzellektions-Podcasts/Videos** und **KEINE 28-Minuten-Sammel-Epochen**!
- Insgesamt **~9–10 kompakte Themen-Pakete** passend zu den Themen-Pfaden:
  - **Standard:** **1 kompaktes Format** pro Paket (**ca. 5–7 Min., Deutsch**).
  - **In der deutschen NotebookLM-UI:** Audio kennt nur **`Kurz`** und **`Standard`**. Immer **`Kurz`** wählen (`max. 5–7 Min.`, pro Thema **1 Kernbefund + 1 Mythos/Unsicherheit**).
  - **Doppel-Paket (Podcast + 16:9-Erklärvideo)** nur für Kern-Themen: **Die Römer**, **Mittelalter**, **Frühe Neuzeit**, **Erster Weltkrieg** (+ Pilot **Antike im Überblick**).
- **UI-Regel:** Podcast- und Video-Player erscheinen **ausschließlich** auf Pfad-/Überblicks-Ebene — **niemals** auf einzelnen Lektionskarten oder Stationen. Alle `.mp3`-Podcasts, `.mp4`-Videos und Inhalts-/Poster-`.webp`s liegen strikt **außerhalb** des Workbox-Precaches (`CacheFirst`, `preload="none"`, Label *„KI-produziert auf Basis der Chronos-Quellen (kein historisches Originaldokument)“*).

### Themen-Paket-Liste (10 Pakete)

| # | Themen-Paket | Format | Laufzeit / Größen | Status |
| ---: | --- | --- | --- | --- |
| 1 | **Antike im Überblick** *(Pilot)* | Podcast + Video (16:9) | `6:07` (`2,81 MiB`) / `6:52` (`10,65 MiB`) | **Live eingebaut** |
| 2 | **Das Römische Reich** | Podcast + Video (16:9) | `7:22` (`3,37 MiB`) / `9:54` (`12,18 MiB`) | **Live eingebaut** |
| 3 | **Mittelalter** | Podcast + Video (16:9) | `6:49` (`3,1 MiB`) / `9:54` (`11,8 MiB`) | **Audio & Video live eingebaut** |
| 4 | **Italien — Kirchen, Kunst & Städte** | Podcast (`Kurz`) | `6:28` (`3,0 MiB`) | **Live eingebaut** |
| 5 | **Frühe Neuzeit** | Podcast (`Kurz`) + Video (16:9) | `6:36` (`3,0 MiB`) / Video in Arbeit | **Audio live eingebaut**, 16:9-Erklärvideo (`Retro-Druck`) gestartet (`notebook.google.com/notebook/5756a41e-fd17-476f-bb07-f3e031d9f9b4`) |
| 6 | **Ur- & Frühgeschichte** | Podcast (`Kurz`, nur Audio) | Ziel `Kurz` (5–7 Min.) | Quelle `docs/podcast-sources/ur-fruehgeschichte-paket.md` bereit *(noch nicht gestartet)* |
| 7 | **Ägypten & Mesopotamien** | Podcast | `Kurz` (5–7 Min.) | Offen *(über `antike-ueberblick` teils abgedeckt)* |
| 8 | **Griechenland & Hellenismus** | Podcast | `Kurz` (5–7 Min.) | Offen |
| 9 | **19. Jahrhundert** | Podcast (`Kurz`, nur Audio) | Ziel `Kurz` (5–7 Min.) | **Audio gestartet** (`notebook.google.com/notebook/469f77ac-d861-4eb4-8bfa-c416c85a8d23`) · App-Slot „in Vorbereitung“ |
| 10 | **Erster Weltkrieg & Weimar** / **Kalter Krieg & Raumfahrt** | je Podcast (`Kurz`) + ggf. Video zu 1914–1933 | Ziel `Kurz` (5–7 Min.) | Quellen `docs/podcast-sources/weltkrieg-weimar-paket.md` & `kalter-krieg-raumfahrt-paket.md` bereit *(noch nicht gestartet)* |

---

## 1. Ist-Stand: Alle 9 Themen-Pfade & 35 Lektionen (9/9 voll ausgebaut!)

| Pfad | Stationen | Besonderheiten |
| --- | ---: | --- |
| **Das Römische Reich** *(Voll ausgebaut)* | **6** | 6 Entscheidungsszenen + 6 Alltagsfakten + **Podcast `7:22` & Video `9:54` live** |
| **Altes Ägypten & Griechenland** *(Voll ausgebaut)* | **4** | Mesopotamien, Pyramiden, Athen, Alexander · **4 Entscheidungsszenen + 4 Alltagsfakten** |
| **Italien: Geschichte, Kirchen & Kunst** *(Voll ausgebaut)* | **12** | 3 Kapitel-Abschnitte (Rom, Kunst/Kirchen/1861, Sprache `it-IT`) · **12 Entscheidungsszenen + 12 Alltagsfakten** · Boss-Mix **12 Fragen** · **Podcast `6:28` live** |
| **Ur- & Frühgeschichte** *(Voll ausgebaut — Paket 1)* | **3** | Lascaux, Göbekli Tepe, Neolithische Rev. · **3 Entscheidungsszenen + 3 Alltagsfakten + 3 Artefakte** · Quelle `ur-fruehgeschichte-paket.md` bereit |
| **Mittelalter** *(Voll ausgebaut — Paket 1)* | **5** | Karl, Wikinger, Kathedralen, **Die Hanse**, Pest · **5 Entscheidungsszenen + 5 Alltagsfakten + 5 Artefakte** · **Podcast `6:49` & Video `9:54` live** · Boss-Mix **8 Fragen** |
| **Frühe Neuzeit** *(Voll ausgebaut — Paket 2)* | **4** | Gutenberg, Leonardo, Reformation, Kolumbus · **4 Entscheidungsszenen + 4 Alltagsfakten + 4 Artefakte** · **Podcast `6:36` live** · 16:9-Video läuft |
| **19. Jahrhundert** *(Voll ausgebaut — Paket 2)* | **4** | Frz. Revolution, Industrielle Rev., Wiener Kongress/1848, Kolonialismus · **4 Entscheidungsszenen + 4 Alltagsfakten + 4 Artefakte** · Audio läuft (`in_preparation`-Slot live) |
| **Erster Weltkrieg & Weimar** *(Voll ausgebaut — Paket 3)* | **2** | Erster Weltkrieg, Weimarer Republik · **2 Entscheidungsszenen + 2 Alltagsfakten + 2 Artefakte** (*Versailler Vertrag 1919*, *Weimar-Banknote 1923*) · Quelle `weltkrieg-weimar-paket.md` bereit |
| **Kalter Krieg & Raumfahrt** *(Voll ausgebaut — Paket 3)* | **2** | Berliner Mauer, Mondlandung 1969 · **2 Entscheidungsszenen + 2 Alltagsfakten + 2 Artefakte** (*Mauersegment Bernauer Straße*, *Apollo-11-Foto*) · Quelle `kalter-krieg-raumfahrt-paket.md` bereit |

*(Gesamt: **35 Lektionen / 312 Fragen / 29 Völker / 31 Artefakte / 74 Bildnachweise** — alle **9/9 Pfade** sofort ohne Sperrkette im vollen Duolingo-Schach-Modus spielbar; **90 bestehende MP3s + 3 SFX** unberührt; alle neuen Texte nutzen kostenlos Web Speech `de-DE` bzw. `it-IT`.)*

---

## 2. Ausbau-Plan (abgeschlossen) & Ausblick 1933–1945

| Paket | Ziel-Pfade | Status & Inhalte |
| --- | --- | --- |
| **Paket 1** *(Erledigt)* | *Ur- & Frühgeschichte* + *Mittelalter* | Entscheidungsszenen, Alltagsfakten & Artefakte für alle 8 Stationen + neue Lektion *Die Hanse* + *Bremer Kogge* & *Nordrose Chartres* + *Mittelalter*-Podcast (`6:49`) & -Video (`9:54`) |
| **Paket 2** *(Erledigt)* | *Frühe Neuzeit* + *19. Jahrhundert* | Entscheidungsszenen, Alltagsfakten & Artefakte für alle 8 Stationen + 2 neue Artefakte (*Reichsschneiderei 1848/49*, *Kongoakte 1885*) + *Italien*-Hörfolge (`6:28`) + `fruehe-neuzeit-paket.md` |
| **Paket 3** *(Erledigt)* | *Erster Weltkrieg & Weimar* + *Kalter Krieg & Raumfahrt* | Entscheidungsszenen, Alltagsfakten & Artefakte für alle 4 Stationen + 2 neue Artefakte (*Versailler Vertrag 1919*, *Mauersegment Bernauer Straße*) + `PATH_TAGS`-Regressionstest + `jahrhundert-19-paket.md` |

### Sensibler Ausblick: NS-Diktatur & Zweiter Weltkrieg (1933–1945)

Die beiden Pfade zum 20. Jahrhundert decken bewusst vorerst 1914–1933 und 1949–1990 ab. Die historische Lücke **1933–1945** (NS-Herrschaft, Entrechtung, Zweiter Weltkrieg, Holocaust/Shoah und Widerstand) soll erst in einem eigens dafür kuratierten Dokumentations-Modul geschlossen werden:
- **Strikt dokumentarisch & quellenbasiert:** Zeitzeugenberichte, Primärdokumente und Gedenkstätten-Quellen (z. B. DHM/LeMO, bpb, Yad Vashem, Gedenkstätte Bergen-Belsen / Dachau, Bundesarchiv).
- **Keine spielerischen „Was hättest du getan?“-Dilemmas zu NS-Verbrechen oder Holocaust:** Das Leid der Verfolgten und Opfer darf niemals in Entscheidungs-Spielmechaniken oder Punkte-Wettkämpfe verpackt werden.
- **Sachliche Aufgabenformate:** Reine Wissens-, Quellen- und Einordnungsfragen ohne Belohnungs-Hektik oder Zeitdruck-Challenges (ggf. aus der 60-Sekunden-Daily-Challenge ausgenommen).

---

## 3. Finaler Meilenstein (nach allen NotebookLM-Themen-Paketen — noch NICHT starten!)

- **Finales Komplett-Erklärvideo (`public/media/chronos-intro.mp4`):** Ersetzt am Projektende das jetzige `85 s`-Zwischenstands-Intro (bleibt `preload="none"`, strikt außerhalb des Workbox-Precaches).
- **Colab-Wan-2.2-Clips (L4 beendet & gelöscht, geparkt in `work/colab-broll/`, gitignored):** **6/7 Clips brauchbar** (`01_library_candlelight.mp4` beim Schnitt ca. **+5 % aufhellen**, `02_cave_to_marble.mp4`, `03_roman_forum_morning.mp4` **nur kurz als Übergang** wegen leicht KI-gemischter Architektur, `04_medieval_vault_light.mp4`, `05_florence_venice_gold.mp4`, `07_armillary_navy_outro.mp4`); **`06_compass_chronicle.mp4` nicht verwenden / aussortieren** (moderner Spiralblock + unlesbare Kompasszahlen).
- **Inhalte:** Echte scharfe Aufnahmen **aller finalen App-Bereiche** (inkl. aller 9/9 Pfade, Länderfilter, Italienisch-Sprachhäppchen, Museum, Medien-Pakete), **einheitliche ruhige deutsche ElevenLabs-Sprecherstimme** sowie die **6 ausgewählten Colab-B-Roll-Clips**.
