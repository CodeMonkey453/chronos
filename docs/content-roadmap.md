# Chronos Content-Roadmap & Qualitätssystem

> Stand: **Chronos 2.0 (Technik- & Duolingo-Sprint)** (23 Lektionen, **205 Fragen**, **11 Fragetypen**, 20 Völker, 18 Museums-Artefakte, 6 Epochen, 46 lokale Bilder via `CacheFirst`, 90 Vorlese-MP3s + 3 UI-SFX, 1 Intro-Video).
> Verbindliche Inhaltsregeln: siehe `.agents/rules/history-content.md` (Quellenpflicht, Unsicherheiten explizit markieren, kein Jahr `0`, nichts erfinden).
> **NotebookLM-Regel (verbindlich für alle Epochen):** In der deutschen NotebookLM-UI bietet Audio **nur `Kurz` und `Standard`** (kein `Kürzer`/`Länger`). Immer **`Kurz`** wählen (`max. 5–7 Minuten`, pro Thema **1 gesicherter Kernbefund + 1 Mythos/Unsicherheit**, kein Ausufern). Praxis-Beleg *Antike*: `Pyramiden Cäsar und Pompeji im Faktencheck` = **`6:07`** (Video `Antike: Mythos vs. Realität` = **`6:52`**; altes `28:11`-Audio verworfen).

---

## 1. Ist-Stand (`src/data/`)

| Thema | Epoche | Status | Fragenzahl | Bild OK | Audio / Video OK |
| --- | --- | --- | ---: | --- | --- |
| Höhlenkunst von Lascaux | Ur- und Frühgeschichte | Live | **10** (2 Bild, 3 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-10` Web Speech · Podcast offen |
| Neolithische Revolution | Ur- und Frühgeschichte | Live | **9** (2 Bild, 2 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-9` Web Speech · Podcast offen |
| Göbekli Tepe | Ur- und Frühgeschichte | Live (Batch 1) | **9** (alle 9 Typen) | Ja (Cover + Relief) | Web-Speech-Fallback (`de-DE`) · Podcast offen |
| Pyramiden von Gizeh | Antike | Live | **10** (2 Bild, 3 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-10` Web Speech · Pilot fertig (Audio `6:07`, Video `6:52`, noch nicht eingebaut) |
| Demokratie in Athen | Antike | Live | **9** (2 Bild, 2 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-9` Web Speech · Pilot fertig (Audio `6:07`, Video `6:52`, noch nicht eingebaut) |
| Caesar und der Rubikon | Antike | Live | **10** (2 Bild, 3 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-10` Web Speech · Pilot fertig (Audio `6:07`, Video `6:52`, noch nicht eingebaut) |
| Pompeji und der Vesuv | Antike | Live | **9** (2 Bild, `quote_detective`, `odd_one_out`) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-9` Web Speech · Pilot fertig (Audio `6:07`, Video `6:52`) |
| Karl der Große | Mittelalter | Live | **9** (2 Bild, 2 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-9` Web Speech · Podcast offen |
| Wikinger und Seefahrt | Mittelalter | Live | **9** (2 Bild, `quote_detective`, `odd_one_out`) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-9` Web Speech · Podcast offen |
| Kathedralen und Städte | Mittelalter | Live | **8** (2 Bild, `odd_one_out`) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8` Web Speech · Podcast offen |
| Pest im Spätmittelalter | Mittelalter | Live (Batch 2) | **9** (alle 9 Basis-/Duolingo-Typen) | Ja (Tournai 1353 + Stich 1656) | Web-Speech-Fallback (`de-DE`) · Podcast offen |
| Gutenberg und der Buchdruck | Frühe Neuzeit | Live | **8** (2 Bild, `quote_detective`) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8` Web Speech · Podcast offen |
| Leonardo da Vinci | Frühe Neuzeit | Live | **8** (2 Bild, `odd_one_out`) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8` Web Speech · Podcast offen |
| Reformation 1517 | Frühe Neuzeit | Live (Batch 1) | **9** (alle 9 Basis-/Duolingo-Typen) | Ja (Cranach + Druck 1522) | Web-Speech-Fallback (`de-DE`) · Podcast offen |
| Kolumbus & die Amerikas (1492) | Frühe Neuzeit | Live (Batch 2) | **9** (alle 9 Basis-/Duolingo-Typen) | Ja (Waldseemüller 1507 + Holzschnitt 1493) | Web-Speech-Fallback (`de-DE`) · Podcast offen |
| Die Industrielle Revolution | 19. Jahrhundert | Live | **8** (2 Bild, `odd_one_out`) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8` Web Speech · Podcast offen |
| Französische Revolution | 19. Jahrhundert | Live (Batch 2) | **9** (alle 9 Basis-/Duolingo-Typen) | Ja (Bastille + Menschenrechte 1789) | Web-Speech-Fallback (`de-DE`) · Podcast offen |
| Wiener Kongress und 1848 | 19. Jahrhundert | Live | **8** (2 Bild, `quote_detective`) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8` Web Speech · Podcast offen |
| Kolonialismus & Berliner Konferenz | 19. Jahrhundert | Live (Batch 1) | **9** (alle 9 Basis-/Duolingo-Typen) | Ja (Rößler 1884 + Karte 1913) | Web-Speech-Fallback (`de-DE`) · Podcast offen |
| Der Erste Weltkrieg | 20. Jahrhundert | Live | **9** (2 Bild, `quote_detective`) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-9` Web Speech · Podcast offen |
| Weimarer Republik | 20. Jahrhundert | Live (Batch 1) | **9** (alle 9 Basis-/Duolingo-Typen) | Ja (Wärmehalle 1931 + Schein 1923) | Web-Speech-Fallback (`de-DE`) · Podcast offen |
| Die Mondlandung 1969 | 20. Jahrhundert | Live | **9** (2 Bild, `quote_detective`, `odd_one_out`) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-9` Web Speech · Podcast offen |
| Berliner Mauer (1961–1989) | 20. Jahrhundert | Live (Batch 2) | **9** (alle 9 Typen) | Ja (Mauerfall 1989 + Bau 1961) | Web-Speech-Fallback (`de-DE`) · Podcast offen |

**Übergreifende Audio-/Medienabdeckung:**
- Epochen-Intros: **6 / 6** MP3s (`public/audio/epoch-*.mp3`)
- Wissenskarten: **60 / 92** MP3s (`public/audio/card-*.mp3`; Batch 1 & 2 nutzen bewusst Web Speech `de-DE`)
- Museums-Artefakte: **12 / 18** MP3s (`public/audio/artifact-*.mp3`; 6 neue Exponate nutzen Web Speech `de-DE`)
- Völker-Überblicke: **12 / 20** MP3s (`public/audio/civ-*.mp3`; 8 neue Räume nutzen Web Speech `de-DE`)
- UI-Soundeffekte: **3 / 3** MP3s (`public/audio/sfx-*.mp3`)
- Lokale historische Bilder: **46** `.webp`-Dateien in `public/images/` (zzgl. Texturen/Szenen/Poster)
- Vorstellungsvideo: `public/media/chronos-intro.mp4` (**KI-generiertes Vorstellungsvideo**, 12 s, 720p, außerhalb Workbox-Precache)
- Aufgaben + Erklärungen (**205 Fragen**, inkl. je 13× `cloze_chips`/`two_bucket_sort`/`pair_matching`, je **6×** `odd_one_out` & `quote_detective`): bewusst *ohne* MP3 erzeugt (nutzen bei Bedarf kostenlos Web Speech `de-DE`).
  - **Neu hinzugefügte Frage-IDs (Start-Paket + Batch 1 + Batch 2 + Duolingo-Sprint):**
    - `cloze_chips` (13): `lascaux-q-8`, `neo-q-8`, `egypt-q-8`, `caesar-q-8`, `karl-q-8`, `gt-q-7`, `ref-q-7`, `kol-q-7`, `wei-q-7`, `pest-q-7`, `kolu-q-7`, `frrev-q-7`, `mauer-q-7`
    - `two_bucket_sort` (13): `lascaux-q-9`, `neo-q-9`, `egypt-q-9`, `athen-q-8`, `caesar-q-9`, `gt-q-8`, `ref-q-8`, `kol-q-8`, `wei-q-8`, `pest-q-8`, `kolu-q-8`, `frrev-q-8`, `mauer-q-8`
    - `pair_matching` (13): `lascaux-q-10`, `egypt-q-10`, `athen-q-9`, `caesar-q-10`, `karl-q-9`, `gt-q-9`, `ref-q-9`, `kol-q-9`, `wei-q-9`, `pest-q-9`, `kolu-q-9`, `frrev-q-9`, `mauer-q-9`
    - `odd_one_out` (6): `pompeji-q-9`, `wikinger-q-9`, `hochma-q-8`, `leonardo-q-8`, `ind-q-8`, `apollo-q-9`
    - `quote_detective` (6): `pompeji-q-8`, `wikinger-q-8`, `gutenberg-q-8`, `wk-q-8`, `ww1-q-9`, `apollo-q-8`

---

## 2. Vorgeschlagene nächste 14 Themen (Backlog)

| # | Thema | Epoche | Ziel-Fragen | Primär- / Leitquellen & Bildrecherche |
| ---: | --- | --- | ---: | --- |
| 1 | Göbekli Tepe & frühe Heiligtümer | Ur- und Frühgeschichte | 9 | **Erledigt (Batch 1)** — DAI, K. Schmidt, L. Clare, UNESCO, Commons (CC BY-SA / CC0) |
| 2 | Himmelsscheibe von Nebra | Ur- und Frühgeschichte | 7 | Zurückgestellt (Urheberrechtsstreit LDA Sachsen-Anhalt / Wikimedia 2023 prüfen) |
| 3 | Mesopotamien & Keilschrift (Hammurapi) | Antike | 8 | Louvre-Katalog, bpb, Wikimedia Commons (PD) |
| 4 | Alexander der Große & Hellenismus | Antike | 8 | Arrian (*Anabasis*), Plutarch, Wikimedia Commons |
| 5 | Römische Kaiserzeit & Limes | Antike | 8 | Tacitus, Deutsche Limeskommission, DDB |
| 6 | Seidenstraße & Handelsnetze | Mittelalter | 7 | Marco Polo (kritisch!), Brit. Library, Wikimedia |
| 7 | Pest im Spätmittelalter (1347–1353) | Mittelalter | 9 | **Erledigt (Batch 2)** — Boccaccio, Vasold/bpb, Bos 2011, Spyrou 2022, Tournai 1353 & Fürst 1656 |
| 8 | Hanse & Fernhandel im Norden | Mittelalter | 7 | Europäisches Hansemuseum Lübeck, DDB |
| 9 | Reformation & Thesenanschlag 1517 | Frühe Neuzeit | 9 | **Erledigt (Batch 1)** — LeMO (DHM), bpb, Luther-Brief 1517, Melanchthon 1546 |
| 10 | Kolumbus, Amerikas & Austausch (1492) | Frühe Neuzeit | 9 | **Erledigt (Batch 2)** — Las Casas, Waldseemüller 1507, Crosby, bpb, Basel 1493 |
| 11 | Aufklärung & Französische Revolution | Frühe Neuzeit / 19. Jh. | 9 | **Erledigt (Batch 2)** — Déclaration 1789, Olympe de Gouges 1791, bpb, LeMO |
| 12 | Kolonialismus & Berliner Konferenz 1884/85 | 19. Jahrhundert | 9 | **Erledigt (Batch 1)** — LeMO, bpb, Kongoakte 1885, Wikimedia Commons |
| 13 | Weimarer Republik & Weltwirtschaftskrise | 20. Jahrhundert | 9 | **Erledigt (Batch 1)** — LeMO (DHM), bpb, WRV 1919, Bundesarchiv / CC0 |
| 14 | Kalter Krieg, Mauerbau & 1989 | 20. Jahrhundert | 9 | **Erledigt (Batch 2)** — Stiftung Berliner Mauer, LeMO, bpb, Schabowski 1989 |

---

## 3. Redaktions- & Skalierungsprozess

1. **Recherche vor dem Schreiben (streng getrennt):**
   - Leitportale: **LeMO** (Deutsches Historisches Museum), **bpb** (Bundeszentrale für politische Bildung), **Deutsche Digitale Bibliothek (DDB)**, staatliche Museen (z. B. British Museum, Louvre, LDA Sachsen-Anhalt) sowie **Wikimedia Commons** für gemeinfreie / CC-BY-SA-Bilder.
   - Zuerst Quellen, Daten (ohne Jahr `0`), strittige Punkte und Bildlizenzen (`credit`, `license`, `sourceUrl`) erfassen — *danach* erst Karten- und Fragetexte schreiben.
2. **Dateistruktur (`1 Thema = 1 Lektionsdatei`):**
   - Aktuell flach unter `src/data/lessons/<slug>.ts`.
   - Ab ca. **30 Lektionen** sauber nach Epochen-Unterordnern gruppieren: `src/data/lessons/<epochId>/<slug>.ts` (Barrel `src/data/index.ts` bleibt stabil).
3. **Feste ID-Muster (nie umbenennen!):**
   - Lektion: `<thema-slug>` (z. B. `caesar-rubikon`)
   - Wissenskarte: `<kurz>-card-<1..4>` (z. B. `caesar-card-1`)
   - Frage: `<kurz>-q-<nr>` (z. B. `caesar-q-1`, bestehende IDs niemals ändern, damit `completedLessons` & 1/3/7-Tage-Wiederholung intakt bleiben!)
   - Artefakt: `art-<slug>`
   - Audio-Datei: `audio/card-<cardId>.mp3`, `audio/artifact-<slug>.mp3`, `audio/civ-<civId-kebab>.mp3`, `audio/epoch-<epochId>.mp3`
4. **Faktencheck in kleinen Paketen:**
   - Maximal **3–4 Lektionen pro Prüfdurchlauf** (ein eigener Factcheck-Pass unabhängig vom Schreib-Pass): Jahreszahlen, Jahr-0-Freiheit, Quellen-Seiten/Kapitel, Trennung gesichert vs. unsicher, Bild-Attribution.

---

## 4. Automatische Prüfungen (`src/data/data.test.ts`)

### Bereits aktiv ✅
- Alle 6 Epochen, 20 Völker, 23 Lektionen, 18 Artefakte eindeutig (keine doppelten IDs) und referenziell konsistent (`epochId`, `civilizationId`, `sourceIds`).
- Kein Jahr `0` in `year`, `startYear`, `endYear`, `minYear`, `maxYear`, `correctYear`.
- `fact_or_myth`-Balance: mindestens je `5×` *Fakt* und `5×` *Mythos* (aktuell **11 Fakt / 12 Mythos**).
- **Deterministisches Mischen & Positionsverteilung:** `getShuffledChoiceOptions` mischt `multiple_choice`, `image_choice`, `odd_one_out` und `quote_detective` stabil nach Frage-ID; Test prüft **74/74** Auswahlfragen auf ≤ 40 % pro Position.
- **Duplikat-/Ähnlichkeitscheck:** Exakte Normalisierung & paarweiser Token-Jaccard (`< 0,65`) über alle **205** Fragen.
- **Textlängen-Check für `360×740`:** Limits für `prompt`, Auswahloptionen, Chips, Körbe, Sortierkarten, Matching-Spalten, `odd_one_out` und `quote_detective`.
- **Struktur-Checks für die 5 Duolingo-Fragetypen:** `cloze_chips`, `two_bucket_sort`, `pair_matching` (je 13), `odd_one_out` (6), `quote_detective` (6).
- **Workbox-Precache-Schutz:** `vite.config.ts` schließt `.mp3`, `.mp4` und Inhalts-/Motiv-`.webp`s aus dem sofortigen Precache aus und cached Inhalts-`.webp`s per `CacheFirst` (`chronos-images-webp`, `maxEntries: 200`, 90 Tage).
- Jedes lokale `imageSrc` (Lektion, Artefakt, `image_choice`) existiert physisch in `public/images/` und trägt `credit`, `license` und `sourceUrl`.
- Jedes definierte lokale `audioSrc` (90 bestehende MP3s: Epochen-Intros, Karten, Artefakte, Völker; Batch 1 & 2 bewusst ohne MP3 mit Web-Speech-Fallback) sowie UI-SFX, Texturen, Szenenbilder und das komprimierte Intro-Video (`< 3.5 MB`) existieren physisch in `public/`.

### Als Nächstes zu ergänzen ⚠️
- **Lektions-Quellenpflicht & Mindestanzahl:** Prüfen, dass jede Lektion ≥ 2 Quellen, ≥ 1 explizite Unsicherheit und einen realistischen `estimatedMinutes`-Wert hat.
- **Audio-Laufzeit-/Größen-Budget:** Warn-/Prüfgrenze pro MP3 und Gesamtgröße `public/audio/` + `public/media/`.
- **Optionale 3-Stufen-Gruppierung:** Perspektivisch `topicGroupId` + `stageIndex` ergänzen, sobald größere Themenblöcke ausgebaut werden.
