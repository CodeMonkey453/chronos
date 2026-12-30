---
trigger: glob
globs: "src/data/**"
description: Quellenpflicht, Markierung von Unsicherheiten und historische Genauigkeit für Chronos-Inhalte.
---

# Historische Inhalte (`src/data/**`)

- **Quellenpflicht:** Jede Lektion nennt mindestens 2 überprüfbare historische Quellen (Autor, Werk, konkrete Stellenangabe/Kapitel oder Urkunde) in `sources` und verknüpft Karten/Fragen über `sourceIds`.
- **Unsicherheiten explizit markieren:** Strittige Daten, legendäre Überlieferungen, lückenhafte Quellenlagen, Kalenderabweichungen oder Näherungswerte (z. B. Gewichte, Opferzahlen) müssen über das Feld `uncertainty` gekennzeichnet werden.
- **Nichts erfinden:** Keine erfundenen Zitate, keine unbelegten Jahreszahlen, keine ausgeschmückten Anekdoten als gesicherte Fakten darstellen.
- **Zeitrechnung:** Jahre v. Chr. als negative Ganzzahlen (`-49`), niemals Jahr `0`.
- **Sprache:** Sachlich, präzise, erwachsenes Deutsch ohne reißerische Formulierungen.
