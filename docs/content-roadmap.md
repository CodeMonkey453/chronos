# Chronos Content-Roadmap & Qualitätssystem

> Stand: **Chronos — Themen-Pfade & Rom-Ausbau** (**8 Themen-Pfade**, **27 Lektionen**, **241 Fragen**, **11 Fragetypen**, **22 Völker**, **20 Museums-Artefakte**, 6 Epochen, **54 lokale Bilder** via `CacheFirst`, 90 Vorlese-MP3s + 3 UI-SFX, 1 Intro-Video).
> Verbindliche Inhaltsregeln: siehe `.agents/rules/history-content.md` (Quellenpflicht, Unsicherheiten explizit markieren, kein Jahr `0`, nichts erfinden).

---

## Verbindliche Produkt-Regel: Podcasts & Lernvideos (NotebookLM)

- **KEINE Einzellektions-Podcasts/Videos** (*Caesar*, *Pompeji*, *Lascaux* usw.) und **KEINE 28-Minuten-Sammel-Epochen**!
- Insgesamt **~8–10 kompakte Themen-Pakete** passend zu den Themen-Pfaden:
  - **Standard:** **1 kompaktes Format** pro Paket (**ca. 5–7 Minuten, Deutsch**).
  - **In der deutschen NotebookLM-UI:** Audio kennt nur **`Kurz`** und **`Standard`** (kein `Kürzer`/`Länger`). Immer **`Kurz`** wählen (`max. 5–7 Min.`, pro Thema **1 Kernbefund + 1 Mythos/Unsicherheit**, ruhiger sachlicher Ton).
  - **Doppel-Paket (Podcast + 16:9-Erklärvideo)** nur für Kern-Themen: **Die Römer**, **Mittelalter**, **Frühe Neuzeit**, **Erster Weltkrieg** (plus der fertige Pilot **Antike im Überblick**).
- **UI-Regel:** Podcast- und Video-Player erscheinen **ausschließlich auf Pfad-Ebene** (bzw. als übergeordneter *Antike im Überblick*-Block auf der Themen-Pfade-Übersicht) — **niemals** auf einzelnen Lektionskarten oder Stationen.
- **Kosten & Technik:** **0 ElevenLabs-Credits** (nur NotebookLM); **alle `.mp3`-Podcasts & `.mp4`-Videos strikt außerhalb des Workbox-Precaches** (`CacheFirst`, `rangeRequests: true`, `preload="none"`, dauerhaftes Label *„KI-produziert auf Basis der Chronos-Quellen (kein historisches Originaldokument)“*).

### Geplante Themen-Paket-Liste (8–9 Pakete)

| # | Themen-Paket | Format | Länge / Ziel | Status |
| ---: | --- | --- | --- | --- |
| 1 | **Antike im Überblick** *(Pilot)* | Podcast + Video (16:9) | `6:07` / `6:52` | **Live eingebaut** (`2,8 MiB` MP3 / `10,7 MiB` MP4, Poster `20,4 KiB`) |
| 2 | **Das Römische Reich** | Podcast + Video (16:9) | `Kurz` (5–7 Min.) | Quelle `docs/podcast-sources/roemer-paket.md` bereit |
| 3 | **Ur- & Frühgeschichte** | Podcast | `Kurz` (5–7 Min.) | Offen (nach Ausbau) |
| 4 | **Ägypten & Mesopotamien** | Podcast | `Kurz` (5–7 Min.) | Offen (nach Batch Mesopotamien) |
| 5 | **Griechenland & Hellenismus** | Podcast | `Kurz` (5–7 Min.) | Offen (nach Batch Alexander) |
| 6 | **Mittelalter** | Podcast + Video (16:9) | `Kurz` (5–7 Min.) | Offen (nach Seidenstraße/Hanse) |
| 7 | **Frühe Neuzeit** | Podcast + Video (16:9) | `Kurz` (5–7 Min.) | Offen |
| 8 | **19. Jahrhundert** | Podcast | `Kurz` (5–7 Min.) | Offen |
| 9 | **Erster Weltkrieg & 20. Jh.** | Podcast + Video (16:9) | `Kurz` (5–7 Min.) | Offen |

---

## 1. Ist-Stand: Alle 8 Themen-Pfade & 27 Lektionen

Jeder Pfad nutzt den universellen **„Duolingo-Schach“-Spielmodus** (kurzer Impuls → sofort 1–2 schnelle Aufgaben → In-Session-Retry ohne Extra-XP → Artefakt-/Alltagsfakt-Abschluss → Kapitel-**Boss-Mix**). Alle bestehenden Lektionen werden per ID referenziert (keine Kopien, keine Sperrketten).

| Pfad | Stationen | Fragen | Besonderheiten |
| --- | ---: | ---: | --- |
| **Ur- & Frühgeschichte** | 3 | 28 | Lascaux (10), Göbekli Tepe (9), Neolithische Rev. (9) · *Wird weiter ausgebaut* |
| **Altes Ägypten & Griechenland** | 2 | 19 | Pyramiden (10), Athen (9) · *Wird weiter ausgebaut* · Querverweis *Antike im Überblick* |
| **Das Römische Reich** *(Tiefen-Ausbau)* | **6** | **55** | **Gründung & Republik (9), Hannibal (9), Caesar (10), Augustus & Alltag (9), Pompeji (9), Limes & 476 (9)** · **6 Entscheidungsszenen + 6 Alltagsfakten** · Medien-Slot vorbereitet |
| **Mittelalter** | 4 | 35 | Karl (9), Wikinger (9), Kathedralen (8), Pest (9) |
| **Frühe Neuzeit** | 4 | 34 | Gutenberg (8), Leonardo (8), Reformation (9), Kolumbus (9) |
| **19. Jahrhundert** | 4 | 34 | Frz. Revolution (9), Industrielle Rev. (8), Wiener Kongress/1848 (8), Kolonialismus (9) |
| **Erster Weltkrieg & Weimar** | 2 | 18 | Erster Weltkrieg (9), Weimarer Republik (9) · *Wird weiter ausgebaut* |
| **Kalter Krieg & Raumfahrt** | 2 | 18 | Berliner Mauer (9), Mondlandung 1969 (9) · *Wird weiter ausgebaut* |

*(Gesamt: **27 Lektionen / 241 Fragen** — 13 Fakt / 14 Mythos, 90 bestehende MP3s + 3 SFX unberührt; alle 4 neuen Rom-Lektionen nutzen kostenlos Web Speech `de-DE`.)*

### Neue Rom-Lektionen (Tiefen-Ausbau)
- `rom-gruendung-republik` (`9` Fragen, `2` lokale `.webp`s: Kapitolinische Wölfin, Forum Romanum; Mythos 753 v. Chr.)
- `rom-hannibal-punische-kriege` (`9` Fragen, `2` lokale `.webp`s: Antoninus-Thermen Karthago, karthagischer Elefanten-Schekel; Mythos Salz)
- `rom-augustus-kaiserzeit` (`9` Fragen, `2` lokale `.webp`s: Augustus von Prima Porta, Thermopolium Ostia; Fakt Garküchen)
- `rom-limes-ende-westreich` (`9` Fragen, `2` lokale `.webp`s: Limes-Wachturm, Porta Nigra Trier; Fakt Ostrom bis 1453)
- Neue Völker (`20 → 22`): `rom_fruehzeit_republik`, `rom_kaiserzeit`
- Neue Artefakte (`18 → 20`): `art-augustus-prima-porta`, `art-limes-wachturm`

---

## 2. Ausbau-Plan für die übrigen 7 Pfade (kleine Pakete à 3–4 Stationen)

| Runde | Ziel-Pfad(e) | Neue Stationen / Inhalte | Quellen- & Bildcheck |
| --- | --- | --- | --- |
| **Ausbau 1** | *Ur- & Frühgeschichte* + *Ägypten & Griechenland* | Mesopotamien & Keilschrift (Hammurapi), Alexander der Große & Hellenismus *(+ optional Himmelsscheibe nach Lizenzprüfung)* + 4–5 *Was hättest du getan?*-Szenen | Louvre, Arrian, Plutarch, bpb, Commons |
| **Ausbau 2** | *Mittelalter* | Seidenstraße & Handelsnetze, Hanse & Fernhandel im Norden + Entscheidungsszenen für alle 6 Mittelalter-Stationen | Hansemuseum Lübeck, British Library, DDB |
| **Ausbau 3** | *Frühe Neuzeit* | 30-jähriger Krieg / Westfälischer Frieden, Wissenschaftliche Revolution + Entscheidungsszenen | LeMO, bpb, Commons |
| **Ausbau 4** | *19. Jahrhundert* | Deutsche Reichsgründung 1871, Soziale Frage & Arbeitsbewegung + Entscheidungsszenen | LeMO, bpb, Bundesarchiv |
| **Ausbau 5** | *Erster Weltkrieg & Weimar* + *Kalter Krieg & Raumfahrt* | NS-Diktatur & 2. WK / Holocaust (sensibel, quellenkritisch), Nachkriegsordnung & Europa / Entkolonialisierung + Entscheidungsszenen | LeMO, Yad Vashem / bpb, Stiftung Berliner Mauer |

---

## 3. Redaktions- & Prüfregeln (`src/data/data.test.ts`)

### Bereits aktiv ✅
- **6 Epochen, 22 Völker, 27 Lektionen, 20 Artefakte, 8 Themen-Pfade** — eindeutige IDs, keine Lücken, kein Jahr `0`.
- **Pfad-Integrität:** Alle `lessonId`s & `rewardArtifactIds` gültig, jede der **27 Lektionen** in mindestens einem Pfad, keine doppelten Stationen, Pflichtquellen auf allen Dilemmas (`options` ohne `isCorrect`!) & Alltagsfakten, Medien **ausschließlich** auf Pfad-/Überblicks-Ebene.
- **Balance & Qualität:** `fact_or_myth` = **13 Fakt / 14 Mythos**; Shuffle-Positionstest über **88 Auswahlfragen** (≤ 40 % pro Position); Duplikat-/Jaccard-Check (`< 0,65`) über **241 Fragen**; Textlängen-Limits für `360×740`.
- **Offline-/Cache-Schutz:** `workbox.globPatterns` schließt `.mp3`, `.mp4` und Inhalts-/Poster-`.webp`s strikt aus (`CacheFirst` mit `rangeRequests: true`).
- **54 lokale `.webp`-Bildnachweise** mit `credit`, `license`, `sourceUrl` physisch geprüft; **90 bestehende MP3s** + 3 SFX + Texturen/Szenen/Videos intakt.

### Hinweis zu `roemer-paket.md` & `Batch 3`
- *Römische Kaiserzeit & Limes* wurden direkt in Station 4 & 6 von **Das Römische Reich** integriert.
- *Mesopotamien*, *Alexander*, *Seidenstraße* und *Hanse* folgen erst in Ausbau 1 & 2 (nicht vorgezogen).
