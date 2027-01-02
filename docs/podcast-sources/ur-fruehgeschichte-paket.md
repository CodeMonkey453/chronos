# Chronos Themen-Paket: Ur- & Frühgeschichte

> **Status:** Quelle vorbereitet — **noch NICHT in NotebookLM gestartet** (erst nach Abschluss der laufenden Jobs *Frühe Neuzeit*-Video & *19. Jahrhundert*-Audio starten).
> **Produkt-Regel:** *Ur- & Frühgeschichte* → **1 kompaktes Hörpaket (`Detaillierte Analyse`, Deutsch, Länge `Kurz`, max. 5–7 Min., nur Audio — kein Extra-Video)**. Keine Podcasts für Einzellektionen!

---

## Regie-Prompt Audio (`Detaillierte Analyse`, Deutsch, Länge `Kurz`)

> Erstellt eine ruhige, sachliche deutsche Hörfolge von **maximal 5 bis 7 Minuten** zur **Ur- & Frühgeschichte** (ca. 35.000–800 v. Chr.). Geht in drei kompakten Schritten durch alle drei Stationen und nennt pro Station **genau 1 gesicherten Kernbefund + 1 Mythos bzw. Forschungsunsicherheit**:
> 1. **Höhlenkunst von Lascaux & Venus von Willendorf:** Kernbefund (Mineralpigmente, Fettlampen und Schutzschließung 1963; Kalkstein der Venus stammt laut Mikro-CT 2022 geologisch aus der Gegend des Gardasees) + Unsicherheit (direkte C-14-Datierung reiner Mineralpigmente schwierig — ältere Angaben ~17.000–15.000 v. Chr. vs. neuere ~19.500–19.000 v. Chr.; Deutungen wie „Jagdmagie“, „Schamanismus“ oder „Fruchtbarkeitssymbol“ bleiben unbewiesene Hypothesen).
> 2. **Göbekli Tepe (ca. 9600–8000 v. Chr.):** Kernbefund (monumentale T-Pfeiler aus Kalkstein, errichtet ohne Metall, Keramik oder Zugtiere; neue DAI-Grabungen ab 2015 zeigen Wohn-/Wirtschaftsbauten, Mahlsteine und Wasserzisternen neben den Rundbauten) + Unsicherheit (Bedeutung der Tierreliefs unbekannt; ob die Pfeilerkreise absichtlich rituell zugeschüttet wurden, ist seit 2015 umstritten).
> 3. **Neolithische Revolution, Ötzi & Stonehenge:** Kernbefund (mehrtausendjähriger Umbau zu Ackerbau und Vorratshaltung mit Schattenseiten wie Karies und Infektionen; Ötzis Kupferbeil stammte laut Blei-Isotopen 2017 aus der südlichen Toskana; Stonehenge ist an Sonnenwenden ausgerichtet) + Mythos/Unsicherheit (Stonehenge war kein „Druidentempel“ — keltische Druiden sind erst rund 2.000 Jahre später bezeugt; die genauen Umstände von Ötzis Tod bleiben offen).

---

## Geprüfte Quellenbasis (aus `src/data/lessons/` und `src/data/artifacts.ts`)

### 1. Höhlenkunst von Lascaux & Venus von Willendorf (Altsteinzeit)
- **Kernbefund:** Die 1940 im Tal der Vézère (Dordogne) entdeckte Höhle enthält rund 600 Malereien und über 1.400 Ritzzeichnungen mit anorganischen Mineralpigmenten (Eisen- und Manganoxide, selten Holzkohle), gemalt bei Fettlampenlicht. 1963 wurde das Original wegen Algen- und Kalkbelägen durch Besucherverkehr geschlossen (Nachbauten Lascaux II & IV). Die ~11 cm große „Venus von Willendorf“ (ca. 29.500 Jahre vor heute, Gravettien) wurde aus oolithischem Kalkstein gefertigt, der laut Mikro-CT-Analyse (Weber et al. 2022) aus dem Raum Gardasee/Norditalien stammt.
- **Unsicherheit:** Ältere Handbücher datieren Lascaux auf ca. 17.000–15.000 v. Chr.; neuere AMS-C14-Messungen an organischen Begleitresten verschieben die Nutzung auf ca. 19.500–19.000 v. Chr. Reine Mineralpigmente selbst sind nicht per C-14 datierbar. Mangels Schriftquellen bleiben „Jagdmagie“, Schamanismus oder Sternkarten-Deutungen ebenso unbelegt wie der moderne Name „Venus“.
- **Quellen:** Norbert Aujoulat (*Lascaux*, 2004), Ministère de la Culture (Frankreich), Gerhard W. Weber et al. (*Scientific Reports* 12, Art. 2926, 2022), Walpurga Antl-Weiser (*NHM Wien*, 2008).

### 2. Göbekli Tepe (ca. 9600–8000 v. Chr.)
- **Kernbefund:** Im Südosten der Türkei (nahe Şanlıurfa) entstanden im Präkeramischen Neolithikum A bis zu 5,5 m hohe T-förmige Kalksteinpfeiler — bearbeitet nur mit Steingeräten, ohne Metall und Keramik. UNESCO-Welterbe seit 2018. Grabungen des Deutschen Archäologischen Instituts (DAI) unter Lee Clare ab 2015 belegten neben den Sonderbauten auch rechteckige Wohn-/Nutzungsbauten, Mahlsteine und in den Fels geschlagene Wasserzisternen.
- **Unsicherheit:** Die Bedeutung der Reliefs (Füchse, Wildschweine, Schlangen, Geier, Raubkatzen) und der stilisierten Menschengestalten bleibt unbekannt. Die frühere These einer rein rituellen, absichtlichen Verfüllung der Anlagen wird seit 2015 durch Hinweise auf Hangrutsche, Erosion und Umbauten relativiert.
- **Quellen:** Klaus Schmidt (*Sie bauten die ersten Tempel*, 2006/2012), Lee Clare (*DAI e-Forschungsberichte* 2020, Fasz. 2), UNESCO World Heritage Centre (Ref. 1572, 2018), Oliver Dietrich, Jens Notroff & Klaus Schmidt (2017).

### 3. Neolithische Revolution, Ötzi & Stonehenge (ca. 9500–1600 v. Chr.)
- **Kernbefund:** Ab ca. 9500 v. Chr. im Fruchtbaren Halbmond (in Mitteleuropa ab ca. 5500 v. Chr.) ersetzten Ackerbau und Viehzucht schrittweise die Jäger-Sammler-Lebensweise — mit höherer Bevölkerungsdichte, aber auch mehr Karies, Infektionen und körperlicher Abnutzung. Blei-Isotopen-Analysen (Artioli et al. 2017) zeigten, dass das Kupfererz in Ötzis Beilklinge (ca. 3350–3100 v. Chr.) aus der südlichen Toskana stammte. Stonehenge entstand über mehr als ein Jahrtausend in mehreren Bauphasen (Hauptphase ca. 2600–2400 v. Chr.), ausgerichtet auf Sommer- und Wintersonnenwende.
- **Mythos / Unsicherheit:** Der 1936 von V. Gordon Childe geprägte Begriff „Revolution“ beschreibt die historische Tragweite, kein plötzliches Ereignis. Frühere Deutungen von Stonehenge als „Druidentempel“ sind ein neuzeitlicher Anachronismus (keltische Druiden sind erst rund 2.000 Jahre später belegt). Bei Ötzi weist eine Pfeilspitze zwar auf ein gewaltsames Ende hin, der genaue Tathergang bleibt jedoch spekulativ.
- **Quellen:** V. Gordon Childe (*Man Makes Himself*, 1936), Gilberto Artioli et al. (*PLOS ONE* 12(7), 2017), Mike Parker Pearson (*Stonehenge*, 2012), Konrad Spindler (1993), Angelika Fleckinger (Südtiroler Archäologiemuseum Bozen).
