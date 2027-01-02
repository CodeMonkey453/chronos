# Chronos Themen-Paket: Italien — Kirchen, Kunst & Städte

> **Status:** Nur vorbereitet — **noch NICHT in NotebookLM gestartet!**
> **Verbindliche NotebookLM-Vorgabe:** Audio-Format **Deep Dive (Deutsch)**, Länge **`Kurz`** (**ziel: maximal 5–7 Minuten**). Pro Thema genau **1 Kernbefund + 1 Mythos/Unsicherheit**. Ruhiger, sachlicher Ton wie ein gutes Kultur-Radio — kein reißerischer Stil. Ergänzt das bestehende Paket *Die Römer* (`7:22`), ohne es zu wiederholen.

---

## Regie-Prompt für NotebookLM (Audio Overview — `Kurz`, Deutsch)

> Erstellt eine ruhige, sachliche deutsche Hörfolge von **maximal 5 bis 7 Minuten** über **Kirchen, Kunst und Städte Italiens** — als Ergänzung zum Römer-Paket. Geht in vier kurzen Schritten durch:
> 1. **Florenz & Renaissance:** 1 Kernbefund (Brunelleschis selbsttragende Doppelschale ohne Boden-Gerüst) + 1 Unsicherheit (Erstauftraggeber von Botticellis *Geburt der Venus* nicht eindeutig belegt).
> 2. **Rom (Pantheon, Petersdom & Barock):** 1 Kernbefund (Pantheon seit 609 Kirche, daher erhalten) + 1 Mythos (heutiger Petersdom steht nicht unverändert seit Konstantin, sondern Neubau ab 1506).
> 3. **Venedig:** 1 Kernbefund (sauerstoffarmer Schlick konserviert die Holzpfähle) + 1 Unsicherheit/Legende (Gründungsdatum 25. März 421 ist Legende; Datierung der Bronzepferde von 1204 bleibt strittig).
> 4. **Risorgimento 1861:** 1 Kernbefund (erste Hauptstadt Turin, Rom erst 1870/71, ca. 2 % Wahlrecht) + 1 Quellenkritik (das Zitat „Wir haben Italien geschaffen…“ ist für 1861 nicht belegt).
> Verzichtet auf lange Exkurse und nennt am Ende kurz 3 italienische Schlüsselwörter (*il duomo*, *la cupola*, *l’affresco*) mit ihrer Herkunft.

---

## Geprüfte Quellenbasis (aus `src/data/lessons/italien*.ts`)

### 1. Florenz, Medici & Renaissance (ca. 1400–1520)
- **Bau der Domkuppel (1420–1436):** Filippo Brunelleschi konstruierte über dem über 40 Meter breiten Achteck von *Santa Maria del Fiore* eine selbsttragende Doppelschale mit Fischgrätverband (*spina di pesce*) ohne durchgehendes Holzgerüst vom Boden. Weihe: 25. März 1436.
- **Mäzenatentum:** Die Bankiersfamilie Medici prägte Florenz ab 1434 informell im Rahmen republikanischer Ämter und förderte Kunst auch zur Sicherung von Einfluss und Ansehen.
- **Malerei & Skulptur:** Sandro Botticellis *Geburt der Venus* (ca. 1482–1485, Uffizien) holte antike Mythologie großformatig zurück; Michelangelos *David* (1501–1504) stand als Zeichen republikanischen Selbstbewusstseins vor dem Rathaus.
- **Unsicherheiten:** Werkzeichnungen und Hebemaschinen Brunelleschis fehlen; der direkte Auftraggeber der *Geburt der Venus* ist urkundlich nicht zweifelsfrei gesichert; Giorgio Vasaris *Vite* (1550/1568) enthalten literarisch ausgeschmückte Anekdoten.
- **Quellen:** Opera di Santa Maria del Fiore (1420–1436), Gallerie degli Uffizi, Giorgio Vasari (*Le vite*).

### 2. Rom: Pantheon, Petersdom & Barock (ca. 125–1762)
- **Pantheon:** Unter Kaiser Hadrian (ca. 118–128 n. Chr.) neu errichtet; die Fassade trägt dennoch die Inschrift von Marcus Agrippa. Betonkuppel (43,3 m Ø) mit offenem Lichtauge (*Opaion*). Durch die Umwidmung zur christlichen Kirche 609 (*Santa Maria ad Martyres*) außergewöhnlich gut erhalten. *Unsicherheit:* Der genaue Architekt ist nicht überliefert.
- **Petersdom (1506–1626):** Kein spätantikes Original — Papst Julius II. ließ die baufällige Basilika Konstantins schrittweise abtragen. Bramante, Michelangelo, Maderno und Bernini bauten über 120 Jahre (mitfinanziert durch Ablassgelder).
- **Sixtinische Kapelle & Barock:** Michelangelo malte die Decke 1508–1512 stehend auf einem Gerüst (*giornate*-Technik). Bernini gestaltete ab 1656 die Kolonnaden des Petersplatzes; Nicola Salvis *Fontana di Trevi* (1732–1762) bildet den barocken Endpunkt des antiken Aquädukts *Aqua Virgo* (*Acqua Vergine*).
- **Quellen:** Ministero della Cultura / Pantheon Roma, Musei Vaticani / Fabbrica di San Pietro, Sovrintendenza Capitolina ai Beni Culturali.

### 3. Venedig: Lagune, Markusdom & Seemacht (ca. 800–1500)
- **Gründung & Baugrund:** Archäologie zeigt schrittweise Fischer- und Salzsiedlungen; sauerstoffarmer Schlick konserviert die Holzpfähle. *Legende:* Das feste Gründungsdatum 25. März 421 stammt erst aus hochmittelalterlichen Chroniken.
- **San Marco & 1204:** Ab 1063 als Palastkapelle des Dogen nach dem Vorbild Konstantinopels errichtet. Im Vierten Kreuzzug (1204) lenkte Doge Enrico Dandolo die Flotte gegen Konstantinopel; die vier vergoldeten antiken Bronzepferde kamen als Beute nach Venedig (Originale heute im Museum). *Unsicherheit:* Antike Datierung (2.–4. Jh. n. Chr.) und genauer Gussort sind strittig.
- **Regierung & Arsenal:** Gewählter Doge unter strenger Kontrolle aristokratischer Räte; staatliche Galeerenwerft *Arsenal* in früher Serienfertigung.
- **Quellen:** Procuratoria di San Marco, Fondazione Musei Civici di Venezia, Thomas F. Madden.

### 4. Italien 1861: Das Risorgimento (1815–1871)
- **Etappen:** Nach 1815 zersplitterter Staatenbund. Cavours Diplomatie (1859) und Garibaldis „Zug der Tausend“ (1860, Übergabe bei Teano am 26. Oktober 1860) führten am 17. März 1861 zum Königreich Italien mit erster Hauptstadt **Turin** (Florenz 1865, Venetien 1866, Rom 1870/71).
- **Gesellschaft:** Nur ca. 2 % Wahlrecht, tiefes Nord-Süd-Gefälle (*Questione meridionale*), nur wenige Prozent sprachen aktiv Standarditalienisch (ca. 2,5–10 % je nach Zählweise).
- **Quellenkritik:** Der Satz *„Fatta l’Italia, bisogna fare gli Italiani“* stammt nach Treccani wohl nicht aus einer Parlamentsrede von 1861, sondern ist erst posthum 1867 (Massimo d’Azeglio) bzw. 1896 (Ferdinando Martini) belegbar.
- **Quellen:** bpb, Treccani, Lucy Riall (*Risorgimento*, 2009), Tullio De Mauro.

### 5. Drei Sprach-Anker für unterwegs
- **il duomo** (*il du-O-mo*): aus lat. *domus [Dei]* = „Haus Gottes“.
- **la cupola** (*la KU-po-la*): aus lat. *cupula* = „kleines Fass / Gewölbe“.
- **l’affresco** (*laf-FRES-ko*): von *fresco* = „frisch“, Wandmalerei auf feuchtem Kalkputz.
