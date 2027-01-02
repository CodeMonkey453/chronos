# Chronos Content-Roadmap & Qualitätssystem

> Stand: **Chronos 2.0 — Ausbau-Paket 1 (*Ur- & Frühgeschichte*, *Mittelalter*, *Hanse* & *Mittelalter*-Hörfolge)** (**9 Themen-Pfade** — davon **5 voll ausgebaut** mit Entscheidungsszenen & Alltagsfakten, **35 Lektionen**, **312 Fragen**, **11 Fragetypen**, **18 italienische Sprach-Häppchen**, **29 Völker**, **27 Museums-Artefakte**, 6 Epochen, **70 lokale Bilder** via `CacheFirst`, 90 Vorlese-MP3s + 3 UI-SFX, 1 Erklärvideo `85 s`, **3 fertige NotebookLM-Pakete** *Antike* + *Römer* + *Mittelalter*).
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
| 3 | **Mittelalter** | Podcast (`Kurz`) | `6:49` (`3,1 MiB`) | **Live eingebaut** |
| 4 | **Italien — Kirchen, Kunst & Städte** | Podcast (`Kurz`) | Ziel `Kurz` (5–7 Min.) | In NotebookLM gestartet (`522a1535…`) |
| 5 | **Ur- & Frühgeschichte** | Podcast | `Kurz` (5–7 Min.) | Offen |
| 6 | **Ägypten & Mesopotamien** | Podcast | `Kurz` (5–7 Min.) | Offen |
| 7 | **Griechenland & Hellenismus** | Podcast | `Kurz` (5–7 Min.) | Offen |
| 8 | **Frühe Neuzeit** | Podcast + Video (16:9) | `Kurz` (5–7 Min.) | Offen |
| 9 | **19. Jahrhundert** | Podcast | `Kurz` (5–7 Min.) | Offen |
| 10 | **Erster Weltkrieg & 20. Jh.** | Podcast + Video (16:9) | `Kurz` (5–7 Min.) | Offen |

---

## 1. Ist-Stand: Alle 9 Themen-Pfade & 35 Lektionen

| Pfad | Stationen | Besonderheiten |
| --- | ---: | --- |
| **Das Römische Reich** *(Voll ausgebaut)* | **6** | 6 Entscheidungsszenen + 6 Alltagsfakten + **Podcast `7:22` & Video `9:54` live** |
| **Altes Ägypten & Griechenland** *(Voll ausgebaut)* | **4** | Mesopotamien, Pyramiden, Athen, Alexander · **4 Entscheidungsszenen + 4 Alltagsfakten** |
| **Italien: Geschichte, Kirchen & Kunst** *(Voll ausgebaut)* | **12** | 3 Kapitel-Abschnitte (Rom, Kunst/Kirchen/1861, Sprache `it-IT`) · **12 Entscheidungsszenen + 12 Alltagsfakten** · Boss-Mix **12 Fragen** · Podcast in NotebookLM gestartet |
| **Ur- & Frühgeschichte** *(Voll ausgebaut — Paket 1)* | **3** | Lascaux, Göbekli Tepe, Neolithische Rev. · **3 Entscheidungsszenen + 3 Alltagsfakten + 3 Artefakte** |
| **Mittelalter** *(Voll ausgebaut — Paket 1)* | **5** | Karl, Wikinger, Kathedralen, **Die Hanse**, Pest · **5 Entscheidungsszenen + 5 Alltagsfakten + 5 Artefakte** · **Podcast `6:49` live** · Boss-Mix **8 Fragen** |
| **Frühe Neuzeit** | 4 | Gutenberg, Leonardo, Reformation, Kolumbus · *Dilemmas/Alltagsfakten offen* |
| **19. Jahrhundert** | 4 | Frz. Revolution, Industrielle Rev., Wiener Kongress/1848, Kolonialismus · *Dilemmas/Alltagsfakten offen* |
| **Erster Weltkrieg & Weimar** | 2 | Erster Weltkrieg, Weimarer Republik · *Dilemmas/Alltagsfakten offen* |
| **Kalter Krieg & Raumfahrt** | 2 | Berliner Mauer, Mondlandung 1969 · *Dilemmas/Alltagsfakten offen* |

*(Gesamt: **35 Lektionen / 312 Fragen / 29 Völker / 27 Artefakte** — alle 9 Pfade sofort ohne Sperrkette im vollen Duolingo-Schach-Modus spielbar; **90 bestehende MP3s + 3 SFX** unberührt; alle neuen Texte nutzen kostenlos Web Speech `de-DE` bzw. `it-IT`.)*

---

## 2. Ausbau-Plan für die übrigen 6 Pfade (Entscheidungsszenen, Alltagsfakten & Vertiefungen)

Alle übrigen 6 Pfade nutzen bereits den universellen Duolingo-Schach-Modus (`Impuls → 1–2 Aufgaben`, alle 11 Übungstypen, In-Session-Retry `0 Extra-XP`, Artefakt-Meilensteine, Boss-Mix). In **3 kompakten Paketen** erhalten auch sie ihre eigenen *Was hättest du getan?*-Szenen, Alltagsfakten und ergänzenden Stationen:

| Paket | Ziel-Pfade | Geplante Inhalte |
| --- | --- | --- |
| **Paket 1** *(Erledigt)* | *Ur- & Frühgeschichte* + *Mittelalter* | Entscheidungsszenen, Alltagsfakten & Artefakte für alle 8 Stationen + neue Lektion *Die Hanse* + *Bremer Kogge* & *Nordrose Chartres* + *Mittelalter*-Podcast (`6:49`) |
| **Paket 2** | *Frühe Neuzeit* + *19. Jahrhundert* | Entscheidungsszenen & Alltagsfakten für Gutenberg, Reformation, Kolumbus, Frz. Revolution, Industrielle Rev., 1848, Kolonialismus + optional *Dreißigjähriger Krieg* & *1871* |
| **Paket 3** | *Erster Weltkrieg & Weimar* + *Kalter Krieg & Raumfahrt* | Entscheidungsszenen & Alltagsfakten für 1914–1918, Weimar, Berliner Mauer, Apollo 11 + sensible Erweiterung *NS-Diktatur / 2. Weltkrieg / Holocaust* |
