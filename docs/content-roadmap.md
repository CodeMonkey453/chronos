# Chronos Content-Roadmap & Qualitätssystem

> Stand: **Chronos 2.0** (15 Lektionen, **121 Fragen**, 12 Völker, 12 Museums-Artefakte, 6 Epochen, 90 Vorlese-MP3s + 3 UI-SFX, 1 Intro-Video).
> Verbindliche Inhaltsregeln: siehe `.agents/rules/history-content.md` (Quellenpflicht, Unsicherheiten explizit markieren, kein Jahr `0`, nichts erfinden).

---

## 1. Ist-Stand (`src/data/`)

| Thema | Epoche | Status | Fragenzahl | Bild OK | Audio / Video OK |
| --- | --- | --- | ---: | --- | --- |
| Höhlenkunst von Lascaux | Ur- und Frühgeschichte | Live | **10** (2 Bild, 3 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-10` Web Speech · Podcast offen |
| Neolithische Revolution | Ur- und Frühgeschichte | Live | **9** (2 Bild, 2 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-9` Web Speech · Podcast offen |
| Pyramiden von Gizeh | Antike | Live | **10** (2 Bild, 3 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-10` Web Speech · Pilot-Quelle bereit (`docs/podcast-sources/antike-pilot.md`) |
| Demokratie in Athen | Antike | Live | **9** (2 Bild, 2 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-9` Web Speech · Pilot-Quelle bereit |
| Caesar und der Rubikon | Antike | Live | **10** (2 Bild, 3 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-10` Web Speech · Pilot-Quelle bereit |
| Pompeji und der Vesuv | Antike | Live | 7 (2 Bildfragen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · Pilot-Quelle bereit |
| Karl der Große | Mittelalter | Live | **9** (2 Bild, 2 neue Typen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · `q-8..q-9` Web Speech · Podcast offen |
| Wikinger und Seefahrt | Mittelalter | Live | 7 (2 Bildfragen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · Podcast offen |
| Kathedralen und Städte | Mittelalter | Live | 7 (2 Bildfragen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · Podcast offen |
| Gutenberg und der Buchdruck | Frühe Neuzeit | Live | 7 (2 Bildfragen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · Podcast offen |
| Leonardo da Vinci | Frühe Neuzeit | Live | 7 (2 Bildfragen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · Podcast offen |
| Die Industrielle Revolution | 19. Jahrhundert | Live | 7 (2 Bildfragen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · Podcast offen |
| Wiener Kongress und 1848 | 19. Jahrhundert | Live | 7 (2 Bildfragen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · Podcast offen |
| Der Erste Weltkrieg | 20. Jahrhundert | Live | 8 (2 Bildfragen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · Podcast offen |
| Die Mondlandung 1969 | 20. Jahrhundert | Live | 7 (2 Bildfragen) | Ja (Cover + Bilder) | 4/4 Karten-MP3 · Podcast offen |

**Übergreifende Audio-/Medienabdeckung:**
- Epochen-Intros: **6 / 6** MP3s (`public/audio/epoch-*.mp3`)
- Wissenskarten: **60 / 60** MP3s (`public/audio/card-*.mp3`)
- Museums-Artefakte: **12 / 12** MP3s (`public/audio/artifact-*.mp3`)
- Völker-Überblicke: **12 / 12** MP3s (`public/audio/civ-*.mp3`)
- UI-Soundeffekte: **3 / 3** MP3s (`public/audio/sfx-*.mp3`)
- Vorstellungsvideo: `public/media/chronos-intro.mp4` (**KI-generiertes Vorstellungsvideo**, 12 s, 720p, außerhalb Workbox-Precache)
- Aufgaben + Erklärungen (**121 Fragen**, inkl. 15 neuer Fragen der Typen `cloze_chips`, `two_bucket_sort`, `pair_matching`): bewusst *ohne* MP3 erzeugt (nutzen bei Bedarf kostenlos Web Speech `de-DE`).
  - **Neu hinzugefügte Frage-IDs (Start-Paket Duolingo-Mechaniken):**
    - `cloze_chips` (5): `lascaux-q-8`, `neo-q-8`, `egypt-q-8`, `caesar-q-8`, `karl-q-8`
    - `two_bucket_sort` (5): `lascaux-q-9`, `neo-q-9`, `egypt-q-9`, `athen-q-8`, `caesar-q-9`
    - `pair_matching` (5): `lascaux-q-10`, `egypt-q-10`, `athen-q-9`, `caesar-q-10`, `karl-q-9`

---

## 2. Vorgeschlagene nächste 14 Themen (Backlog)

| # | Thema | Epoche | Ziel-Fragen | Primär- / Leitquellen & Bildrecherche |
| ---: | --- | --- | ---: | --- |
| 1 | Göbekli Tepe & frühe Heiligtümer | Ur- und Frühgeschichte | 7 | DAI, K. Schmidt, Wikimedia Commons (CC BY-SA) |
| 2 | Himmelsscheibe von Nebra | Ur- und Frühgeschichte | 7 | LDA Sachsen-Anhalt, DDB, Wikimedia Commons |
| 3 | Mesopotamien & Keilschrift (Hammurapi) | Antike | 8 | Louvre-Katalog, bpb, Wikimedia Commons (PD) |
| 4 | Alexander der Große & Hellenismus | Antike | 8 | Arrian (*Anabasis*), Plutarch, Wikimedia Commons |
| 5 | Römische Kaiserzeit & Limes | Antike | 8 | Tacitus, Deutsche Limeskommission, DDB |
| 6 | Seidenstraße & Handelsnetze | Mittelalter | 7 | Marco Polo (kritisch!), Brit. Library, Wikimedia |
| 7 | Pest im Spätmittelalter (1347–1353) | Mittelalter | 8 | Boccaccio (Einl.), M. Vasold, bpb, Wikimedia |
| 8 | Hanse & Fernhandel im Norden | Mittelalter | 7 | Europäisches Hansemuseum Lübeck, DDB |
| 9 | Reformation & Thesenanschlag 1517 | Frühe Neuzeit | 8 | LeMO (DHM), bpb, Luther-Briefe (Quellenkritik!) |
| 10 | Kolumbus, Amerikas & Austausch (1492) | Frühe Neuzeit | 8 | Bordbuch-Überlieferung (Las Casas), bpb, Wikimedia |
| 11 | Aufklärung & Französische Revolution | Frühe Neuzeit / 19. Jh. | 8 | LeMO, Erklärung der Menschenrechte (1789), bpb |
| 12 | Kolonialismus & Berliner Konferenz 1884/85 | 19. Jahrhundert | 8 | LeMO, bpb, Kongo-Akte, Wikimedia Commons |
| 13 | Weimarer Republik & Weltwirtschaftskrise | 20. Jahrhundert | 8 | LeMO (DHM), bpb, DDB |
| 14 | Kalter Krieg, Mauerbau & 1989 | 20. Jahrhundert | 8 | LeMO, Stiftung Berliner Mauer, bpb, Wikimedia |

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
- Alle 6 Epochen, 12 Völker, 15 Lektionen, 12 Artefakte eindeutig (keine doppelten IDs) und referenziell konsistent (`epochId`, `civilizationId`, `sourceIds`).
- Kein Jahr `0` in `year`, `startYear`, `endYear`, `minYear`, `maxYear`, `correctYear`.
- `fact_or_myth`-Balance: mindestens je `5×` *Fakt* und `5×` *Mythos* (aktuell **7 Fakt / 8 Mythos**).
- **Deterministisches Mischen & Positionsverteilung:** `getShuffledChoiceOptions` mischt `multiple_choice` und `image_choice` stabil nach Frage-ID; Test prüft **46/46** Auswahlfragen auf ≤ 40 % pro Position (`[15, 6, 15, 10]` = `32,6 % / 13,0 % / 32,6 % / 21,7 %`).
- **Duplikat-/Ähnlichkeitscheck:** Exakte Normalisierung & paarweiser Token-Jaccard (`< 0,65`) über alle **121** Fragen.
- **Textlängen-Check für `360×740`:** Limits für `prompt`, Auswahloptionen, Chips, Körbe, Sortierkarten und Matching-Spalten.
- **Struktur-Checks für die 3 neuen Fragetypen:** `cloze_chips`, `two_bucket_sort`, `pair_matching` (jeweils 5 Aufgaben, gültige Lücken/Chips/Körbe/Paare & Quellen).
- **Workbox-Precache-Schutz:** `vite.config.ts` enthält `webp`, aber weder `mp3` noch `mp4` in `globPatterns`.
- Jedes lokale `imageSrc` (Lektion, Artefakt, `image_choice`) existiert physisch in `public/images/` und trägt `credit`, `license` und `sourceUrl`.
- Jedes lokale `audioSrc` (Epochen-Intros, Karten, Artefakte, Völker) sowie UI-SFX, Texturen, Szenenbilder und das komprimierte Intro-Video (`< 3.5 MB`) existieren physisch in `public/`.

### Als Nächstes zu ergänzen ⚠️
- **Lektions-Quellenpflicht & Mindestanzahl:** Prüfen, dass jede Lektion ≥ 2 Quellen, ≥ 1 explizite Unsicherheit und einen realistischen `estimatedMinutes`-Wert hat.
- **Audio-Laufzeit-/Größen-Budget:** Warn-/Prüfgrenze pro MP3 und Gesamtgröße `public/audio/` + `public/media/`.
- **Optionale 3-Stufen-Gruppierung:** Perspektivisch `topicGroupId` + `stageIndex` ergänzen, sobald größere Themenblöcke ausgebaut werden.
