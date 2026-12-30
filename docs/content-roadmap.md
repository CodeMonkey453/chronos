# Chronos Content-Roadmap & Qualitätssystem

> Stand: **Chronos — „Kurse“-Redesign, Römer-Medien & Ausbau 1** (**8 Themen-Pfade** — davon **2 voll ausgebaut** mit Entscheidungsszenen & Alltagsfakten, **29 Lektionen**, **259 Fragen**, **11 Fragetypen**, **24 Völker**, **22 Museums-Artefakte**, 6 Epochen, **58 lokale Bilder** via `CacheFirst`, 90 Vorlese-MP3s + 3 UI-SFX, 1 Intro-Video, **2 fertige NotebookLM-Doppelpakete** *Antike* + *Römer*).
> Verbindliche Inhaltsregeln: siehe `.agents/rules/history-content.md` (Quellenpflicht, Unsicherheiten explizit markieren, kein Jahr `0`, nichts erfinden).

---

## Verbindliche Produkt-Regel: Podcasts & Lernvideos (NotebookLM)

- **KEINE Einzellektions-Podcasts/Videos** und **KEINE 28-Minuten-Sammel-Epochen**!
- Insgesamt **~8–9 kompakte Themen-Pakete** passend zu den Themen-Pfaden:
  - **Standard:** **1 kompaktes Format** pro Paket (**ca. 5–7 Min., Deutsch**).
  - **In der deutschen NotebookLM-UI:** Audio kennt nur **`Kurz`** und **`Standard`**. Immer **`Kurz`** wählen (`max. 5–7 Min.`, pro Thema **1 Kernbefund + 1 Mythos/Unsicherheit**).
  - **Doppel-Paket (Podcast + 16:9-Erklärvideo)** nur für Kern-Themen: **Die Römer**, **Mittelalter**, **Frühe Neuzeit**, **Erster Weltkrieg** (+ Pilot **Antike im Überblick**).
- **UI-Regel:** Podcast- und Video-Player erscheinen **ausschließlich** auf Pfad-/Überblicks-Ebene — **niemals** auf einzelnen Lektionskarten oder Stationen. Alle `.mp3`-Podcasts, `.mp4`-Videos und Inhalts-/Poster-`.webp`s liegen strikt **außerhalb** des Workbox-Precaches (`CacheFirst`, `preload="none"`, Label *„KI-produziert auf Basis der Chronos-Quellen (kein historisches Originaldokument)“*).

### Themen-Paket-Liste (8–9 Pakete)

| # | Themen-Paket | Format | Laufzeit / Größen | Status |
| ---: | --- | --- | --- | --- |
| 1 | **Antike im Überblick** *(Pilot)* | Podcast + Video (16:9) | `6:07` (`2,81 MiB`) / `6:52` (`10,65 MiB`) | **Live eingebaut** |
| 2 | **Das Römische Reich** | Podcast + Video (16:9) | `7:22` (`3,37 MiB`) / `9:54` (`12,18 MiB`) | **Live eingebaut** |
| 3 | **Mittelalter** | Podcast + Video (16:9) | Ziel `Kurz` (5–7 Min.) | Quelle `docs/podcast-sources/mittelalter-paket.md` bereit *(noch nicht gestartet)* |
| 4 | **Ur- & Frühgeschichte** | Podcast | `Kurz` (5–7 Min.) | Offen |
| 5 | **Ägypten & Mesopotamien** | Podcast | `Kurz` (5–7 Min.) | Offen |
| 6 | **Griechenland & Hellenismus** | Podcast | `Kurz` (5–7 Min.) | Offen |
| 7 | **Frühe Neuzeit** | Podcast + Video (16:9) | `Kurz` (5–7 Min.) | Offen |
| 8 | **19. Jahrhundert** | Podcast | `Kurz` (5–7 Min.) | Offen |
| 9 | **Erster Weltkrieg & 20. Jh.** | Podcast + Video (16:9) | `Kurz` (5–7 Min.) | Offen |

---

## 1. Ist-Stand: Alle 8 Themen-Pfade & 29 Lektionen

| Pfad | Stationen | Fragen | Besonderheiten |
| --- | ---: | ---: | --- |
| **Das Römische Reich** *(Voll ausgebaut)* | **6** | **55** | 6 Entscheidungsszenen + 6 Alltagsfakten + **Podcast `7:22` & Video `9:54` live** |
| **Altes Ägypten & Griechenland** *(Voll ausgebaut — Ausbau 1!)* | **4** | **37** | **Mesopotamien (9), Pyramiden (10), Athen (9), Alexander (9)** · **4 Entscheidungsszenen + 4 Alltagsfakten** · Querverweis *Antike im Überblick* |
| **Ur- & Frühgeschichte** | 3 | 28 | Lascaux (10), Göbekli Tepe (9), Neolithische Rev. (9) · *Wird weiter ausgebaut* |
| **Mittelalter** | 4 | 35 | Karl (9), Wikinger (9), Kathedralen (8), Pest (9) · `mittelalter-paket.md` bereit |
| **Frühe Neuzeit** | 4 | 34 | Gutenberg (8), Leonardo (8), Reformation (9), Kolumbus (9) |
| **19. Jahrhundert** | 4 | 34 | Frz. Revolution (9), Industrielle Rev. (8), Wiener Kongress/1848 (8), Kolonialismus (9) |
| **Erster Weltkrieg & Weimar** | 2 | 18 | Erster Weltkrieg (9), Weimarer Republik (9) · *Wird weiter ausgebaut* |
| **Kalter Krieg & Raumfahrt** | 2 | 18 | Berliner Mauer (9), Mondlandung 1969 (9) · *Wird weiter ausgebaut* |

*(Gesamt: **29 Lektionen / 259 Fragen** — **14 Fakt / 15 Mythos**, **90 bestehende MP3s + 3 SFX** unberührt; alle neuen Lektionen nutzen kostenlos Web Speech `de-DE`.)*

### Neu in Ausbau 1
- `mesopotamien-keilschrift` (`9` Fragen, `2` Bilder: Hammurapi-Stele Louvre `Sb 8` + Große Zikkurat von Ur; Mythos Rechtsgleichheit im Kodex Hammurapi)
- `alexander-hellenismus` (`9` Fragen, `2` Bilder: Azara-Herme Louvre `Ma 436` + Silber-Tetradrachme Amphipolis; Fakt posthume Alexander-Münzen)
- Neue Völker (`22 → 24`): `mesopotamien`, `hellenismus` (`fruehzeit_europa` vor `frueher_vorderer_orient` sortiert, damit **Höhlenkunst von Lascaux** Kapitel I der Zeitachse anführt!)
- Neue Artefakte (`20 → 22`): `art-kodex-hammurapi`, `art-alexander-azara`

---

## 2. Ausbau-Plan für die übrigen 6 Pfade (kleine Pakete à 3–4 Stationen)

| Runde | Ziel-Pfad(e) | Geplante Inhalte |
| --- | --- | --- |
| **Ausbau 2** | *Mittelalter* | Seidenstraße & Handelsnetze, Hanse & Fernhandel + Entscheidungsszenen für alle 6 Stationen + `mittelalter-paket.md` in NotebookLM starten |
| **Ausbau 3** | *Frühe Neuzeit* | Dreißigjähriger Krieg & Westfälischer Frieden, Wissenschaftliche Revolution + Entscheidungsszenen |
| **Ausbau 4** | *19. Jahrhundert* | Deutsche Reichsgründung 1871, Soziale Frage & Arbeitsbewegung + Entscheidungsszenen |
| **Ausbau 5** | *Erster Weltkrieg & Weimar* | NS-Diktatur, 2. Weltkrieg & Holocaust (sensibel, quellenkritisch) + Entscheidungsszenen |
| **Ausbau 6** | *Kalter Krieg & Raumfahrt* + *Ur- & Frühgeschichte* | Europäische Einigung / Dekolonisierung, *(optional Himmelsscheibe nach Lizenzprüfung)* + Entscheidungsszenen |
