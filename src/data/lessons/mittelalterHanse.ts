import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Die Hanse — Kaufleute, Koggen und Fernhandel im Nord- und Ostseeraum.
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const MITTELALTER_HANSE_LESSON: Lesson = {
  id: 'mittelalter-hanse',
  civilizationId: 'hanse_kaufleute',
  epochId: 'mittelalter',
  themeId: 'mittelalter',
  orderInCivilization: 1,
  title: 'Die Hanse',
  subtitle: 'Kaufleute, Koggen, Kontore und der Handel rund um Nord- und Ostsee',
  periodLabel: 'ca. 1159–1669',
  estimatedMinutes: 8,
  imageSrc: 'images/hanse-holstentor-luebeck.webp',
  imageAlt:
    'Backsteinfassade des Holstentors in Lübeck mit zwei spitzen Kegeldächern und der goldenen Inschrift Concordia Domi Foris Pax',
  imageAttribution: {
    credit: 'Peter Haas / Wikimedia Commons',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Holstentor-L%C3%BCbeck-DSC_0429w.jpg',
  },
  countries: ['deutschland_oesterreich', 'nordeuropa', 'grossbritannien'],
  themes: ['geschichte', 'alltag', 'sehenswuerdigkeiten'],
  historicalFigure: {
    name: 'Kaufleute der Lübecker und Hamburger Kontore',
    role: 'Fernhändler in der „Kaufmannshanse“ und „Städtehanse“',
    eraLabel: '12.–15. Jh. n. Chr.',
  },
  sources: [
    {
      id: 'src-hanse-museum',
      author: 'Europäisches Hansemuseum Lübeck',
      title: 'Was war die Hanse? Kaufleute, Kontore und Städtebünde',
      yearOrPeriod: 'aktuelle Museumsdokumentation',
      note: 'Überblick zu Kaufmanns- und Städtehanse, den vier Hauptkontoren sowie Handelsgütern wie Salz, Tuch, Stockfisch und Wachs.',
    },
    {
      id: 'src-hanse-unesco',
      author: 'UNESCO World Heritage Centre',
      title: 'Hanseatic City of Lübeck (World Heritage List, Ref. 272)',
      yearOrPeriod: '1987',
      note: 'Einordnung Lübecks als „Königin der Hanse“, Backsteingotik und Holstentor (1464–1478).',
    },
    {
      id: 'src-hanse-dsm',
      author: 'Deutsches Schifffahrtsmuseum Bremerhaven',
      title: 'Die Bremer Kogge von 1380 — Fundgeschichte und Dendrochronologie',
      yearOrPeriod: 'aktuelle Forschungsdokumentation',
      note: 'Fund 1962 in der Weser; Eichenholz-Fälldaten um 1378–1380, Konservierung in Polyethylenglykol (PEG).',
    },
    {
      id: 'src-hanse-dollinger',
      author: 'Philippe Dollinger',
      title: 'Die Hanse',
      passage: 'Kapitel zu Gründung, Friede von Stralsund (1370) und letztem Hansetag (1669)',
      yearOrPeriod: 'dt. Ausgabe (zuletzt 2012)',
      note: 'Standardwerk zur Wirtschafts-, Rechts- und Politikgeschichte des Hanseraums.',
    },
  ],
  briefingCards: [
    {
      id: 'hanse-card-1',
      title: 'Kein Staat, sondern ein Handelsnetzwerk',
      yearLabel: 'ab ca. 1159',
      body: 'Die Hanse war weder ein Reich noch ein moderner Bundesstaat mit fester Verfassung. Sie entstand im 12. Jahrhundert als Schutz- und Rechtsgemeinschaft niederdeutscher Fernkaufleute — erst ab Mitte des 14. Jahrhunderts entwickelte sich daraus eine „Städtehanse“. Über das Bündnis sicherten sich Städte wie Lübeck, Hamburg, Bremen, Danzig oder Köln gemeinsame Handelsprivilegien, Geleitschutz und einheitliche Maße.',
      keyTakeaway:
        'Ein einzelnes „Gründungsjahr der Hanse“ gibt es nicht — sie wuchs über Jahrzehnte aus Kaufmannszusammenschlüssen zusammen.',
      uncertainty: {
        summary: 'Ein festes Gründungsdatum und eine genaue Mitgliederzahl existieren nicht.',
        details:
          'Die Forschung nennt oft die Neugründung Lübecks (1159), das Artlenburger Privileg (1161) oder den Städtevertrag Hamburg–Lübeck (1241) als Meilensteine. Je nach Zeitpunkt und Definition zählten rund 70 größere Städte und über 100 bis fast 200 kleinere Orte zum Umfeld der Hanse.',
        sourceIds: ['src-hanse-museum', 'src-hanse-dollinger'],
      },
      sourceIds: ['src-hanse-museum', 'src-hanse-dollinger'],
    },
    {
      id: 'hanse-card-2',
      title: 'Vier Kontore und Güter des Alltags',
      yearLabel: '13.–15. Jh.',
      body: 'Statt nur Luxuswaren bewegte die Hanse vor allem Massengüter des täglichen Lebens: Stockfisch und Hering aus dem Norden, flämische Tuche aus Brügge, Salz aus Lüneburg, Getreide aus dem Ostseeraum, Wachs und Pelze aus Russland. Ständige Außenstellen („Kontore“) in Brügge, London (Stalhof), Bergen (Bryggen) und Nowgorod (Peterhof) regelten Lager, Steuern und Rechtsprechung vor Ort.',
      keyTakeaway:
        'Die Hanse verband den Ostseeraum mit Westeuropa durch verlässliche Niederlassungen und Alltagsbedarf — nicht allein durch Gold und Gewürze.',
      sourceIds: ['src-hanse-museum', 'src-hanse-dollinger'],
    },
    {
      id: 'hanse-card-3',
      title: 'Die Kogge als Rückgrat der Seefahrt',
      yearLabel: 'um 1380',
      body: 'Die bauchige Kogge aus Eichenholz konnte weit mehr Fracht aufnehmen als ältere, schlankere Schiffe. Mit hohem Bord, zentralem Heckruder und einem großen Rahsegel trug sie Tonnen von Fässern durch Nord- und Ostsee. Die 1962 in der Weser geborgene Bremer Kogge ist das besterhaltene Exemplar — rund 23 Meter lang und etwa 8 Meter breit.',
      keyTakeaway:
        'Erst ein großes, günstiger zu bemannendes Frachtschiff machte den Fernhandel mit Salz, Bier und Holz wirklich rentabel.',
      uncertainty: {
        summary: 'Die genaue Ursache des Untergangs der Bremer Kogge ist nicht abschließend geklärt.',
        details:
          'Jahrringmessungen (Dendrochronologie) datieren den Einschlag der verwendeten Eichen auf um 1378–1380. Das Schiff war offenbar noch nicht völlig fertiggestellt, als es wohl bei einem Weser-Hochwasser abgetrieben und versenkt wurde.',
        sourceIds: ['src-hanse-dsm'],
      },
      sourceIds: ['src-hanse-dsm'],
    },
    {
      id: 'hanse-card-4',
      title: 'Machthöhepunkt, Holstentor und stiller Ausklang',
      yearLabel: '1370–1669',
      body: 'Nach dem Krieg gegen den dänischen König Waldemar IV. sicherte der Friede von Stralsund (1370) der Hanse die Vorherrschaft im Ostseehandel. Das Lübecker Holstentor (1464–1478) zeugt bis heute vom bürgerlichen Selbstbewusstsein der „Königin der Hanse“. Als atlantische Seewege, erstarkende Territorialstaaten und niederländische wie englische Konkurrenz wuchsen, schrumpfte der Bund: 1669 trafen sich nur noch neun Städte zum letzten Hansetag.',
      keyTakeaway:
        'Die Hanse wurde nie feierlich aufgelöst — sie verlor schrittweise an wirtschaftlichem Gewicht, doch Lübeck, Hamburg und Bremen führen die Tradition bis heute im Stadtnamen.',
      sourceIds: ['src-hanse-unesco', 'src-hanse-dollinger'],
    },
  ],
  questions: [
    {
      id: 'hanse-q-1',
      lessonId: 'mittelalter-hanse',
      type: 'multiple_choice',
      xpReward: 15,
      prompt: 'Welcher Befund beschreibt die politische Natur der mittelalterlichen Hanse am genauesten?',
      options: [
        { id: 'a', text: 'Ein geschlossener Territorialstaat mit eigenem König in Lübeck' },
        { id: 'b', text: 'Ein lockeres Netzwerk aus Kaufleuten und Städten für gemeinsame Handelsprivilegien' },
        { id: 'c', text: 'Ein militärischer Kreuzritterorden im östlichen Mittelmeer' },
        { id: 'd', text: 'Eine reine Klostervereinigung ohne Fernhandelsinteressen' },
      ],
      correctOptionId: 'b',
      explanation:
        'Die Hanse besaß weder ein festes Staatsgebiet noch ein gemeinsames Oberhaupt; sie sicherte durch Verträge, Privilegien und gelegentliche Bündnisse vor allem wirtschaftliche Interessen.',
      sourceIds: ['src-hanse-museum', 'src-hanse-dollinger'],
    },
    {
      id: 'hanse-q-2',
      lessonId: 'mittelalter-hanse',
      type: 'fact_or_myth',
      xpReward: 15,
      prompt: 'Fakt oder Mythos?',
      statement:
        'Die vier großen Auslandskontore der Hanse lagen in Brügge, London, Bergen und Nowgorod.',
      isFact: true,
      explanation:
        'Fakt: Diese vier Hauptkontore (u. a. Stalhof in London, Bryggen in Bergen, Peterhof in Nowgorod) bildeten die zentralen Stützpunkte des hansischen Außenhandels.',
      sourceIds: ['src-hanse-museum', 'src-hanse-dollinger'],
    },
    {
      id: 'hanse-q-3',
      lessonId: 'mittelalter-hanse',
      type: 'image_choice',
      xpReward: 20,
      imageSrc: 'images/hanse-holstentor-luebeck.webp',
      imageAlt:
        'Backsteinfassade des Holstentors in Lübeck mit zwei Kegeldachtürmen und der goldenen Inschrift Concordia Domi Foris Pax',
      imageCaption: 'Stadttor einer Hansestadt, errichtet 1464–1478',
      imageAttribution: {
        credit: 'Peter Haas / Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Holstentor-L%C3%BCbeck-DSC_0429w.jpg',
      },
      prompt: 'Welches Bauwerk steht hier stellvertretend für das Selbstbewusstsein der „Königin der Hanse“?',
      options: [
        { id: 'a', text: 'Die Porta Nigra in Trier' },
        { id: 'b', text: 'Der Dogenpalast in Venedig' },
        { id: 'c', text: 'Das Holstentor in Lübeck' },
        { id: 'd', text: 'Die Kathedrale von Chartres' },
      ],
      correctOptionId: 'c',
      explanation:
        'Das Lübecker Holstentor (1464–1478) ist das bekannteste erhaltene Stadttor der norddeutschen Backsteingotik; die heutige Inschrift „Concordia domi, foris pax“ (Eintracht drinnen, draußen Friede) wurde im 19. Jahrhundert erneuert.',
      sourceIds: ['src-hanse-unesco'],
    },
    {
      id: 'hanse-q-4',
      lessonId: 'mittelalter-hanse',
      type: 'image_choice',
      xpReward: 20,
      imageSrc: 'images/hanse-bremer-kogge.webp',
      imageAlt:
        'Hölzernes mittelalterliches Frachtschiff im Museum: die geborgene Bremer Kogge von 1380',
      imageCaption: 'Fund aus der Weser (1962), heute in Bremerhaven',
      imageAttribution: {
        credit: 'Uwe H. Friese / Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hansekogge_Bremerhaven_uf.jpg',
      },
      prompt: 'Warum machte genau dieser Schiffstyp den Hansehandel so erfolgreich?',
      options: [
        { id: 'a', text: 'Als reines Dampfschiff brauchte es keinen Wind' },
        { id: 'b', text: 'Der bauchige Rumpf fasste viel schwere Massenfracht bei überschaubarer Besatzung' },
        { id: 'c', text: 'Durch extrem geringen Tiefgang diente es nur für Flussschlachten in den Alpen' },
        { id: 'd', text: 'Es bestand vollständig aus gepanzertem Stahl' },
      ],
      correctOptionId: 'b',
      explanation:
        'Die Bremer Kogge (um 1380) verband hohen Frachtraum mit Heckruder und großem Rahsegel — ideal für Massengüter wie Salz, Bier, Getreide und Holz.',
      sourceIds: ['src-hanse-dsm'],
    },
    {
      id: 'hanse-q-5',
      lessonId: 'mittelalter-hanse',
      type: 'cloze_chips',
      xpReward: 15,
      prompt: 'Ergänze den Merksatz zu den Kontoren und dem Friedensvertrag von 1370.',
      segments: [
        'Im Frieden von ',
        ' (1370) sicherte sich die Hanse Vorrechte gegenüber Dänemark; ihr Londoner Kontor hieß ',
        '.',
      ],
      gaps: [
        { id: 'g1', correctChipId: 'stralsund' },
        { id: 'g2', correctChipId: 'stalhof' },
      ],
      chips: [
        { id: 'stralsund', text: 'Stralsund' },
        { id: 'stalhof', text: 'Stalhof' },
        { id: 'peterhof', text: 'Peterhof' },
        { id: 'westfalen', text: 'Westfalen' },
        { id: 'bryggen', text: 'Bryggen' },
      ],
      explanation:
        'Der Friede von Stralsund (1370) markiert den politischen Höhepunkt der Städtehanse. Der Stalhof (Steelyard) war das Handelskontor in London; Bryggen lag in Bergen, der Peterhof in Nowgorod.',
      sourceIds: ['src-hanse-museum', 'src-hanse-dollinger'],
    },
    {
      id: 'hanse-q-6',
      lessonId: 'mittelalter-hanse',
      type: 'pair_matching',
      xpReward: 20,
      prompt: 'Ordne jedes der vier großen Hansekontore seinem Land bzw. Handelsraum zu.',
      leftLabel: 'Kontor / Niederlassung',
      rightLabel: 'Ort / Schwerpunkt',
      pairs: [
        { id: 'p1', left: 'Stalhof', right: 'London (Tuch- & Wollhandel)' },
        { id: 'p2', left: 'Bryggen', right: 'Bergen (Stockfisch)' },
        { id: 'p3', left: 'Peterhof', right: 'Nowgorod (Pelze & Wachs)' },
        { id: 'p4', left: 'Brügge-Kontor', right: 'Flandern (Tuch & Finanz)' },
      ],
      explanation:
        'Jedes Kontor bündelte regionale Massengüter: Fisch in Bergen, Pelze und Wachs in Nowgorod sowie feine Tuche und Umschlaggeschäfte in Brügge und London.',
      sourceIds: ['src-hanse-museum'],
    },
    {
      id: 'hanse-q-7',
      lessonId: 'mittelalter-hanse',
      type: 'two_bucket_sort',
      xpReward: 15,
      prompt: 'Sortiere die Aussagen zur Hanse in „Gut belegt“ und „Unklar / Mythos“.',
      buckets: [
        { id: 'belegt', label: 'Gut belegt' },
        { id: 'unklar', label: 'Unklar / Mythos' },
      ],
      items: [
        { id: 'i1', text: 'Die Bremer Kogge wurde 1962 in der Weser entdeckt', bucketId: 'belegt' },
        { id: 'i2', text: 'Die Hanse hatte ein einziges, amtlich belegtes Gründungsdatum', bucketId: 'unklar' },
        { id: 'i3', text: 'Beim letzten Hansetag 1669 erschienen noch neun Städte', bucketId: 'belegt' },
        { id: 'i4', text: 'Die Hanse wurde 1669 per kaiserlichem Gesetz verboten', bucketId: 'unklar' },
      ],
      explanation:
        'Die Hanse entstand allmählich und klang ebenso schrittweise aus; ein genaues Gründungsjahr oder ein offizielles Auflösungsgesetz gibt es nicht.',
      sourceIds: ['src-hanse-dsm', 'src-hanse-dollinger'],
    },
    {
      id: 'hanse-q-8',
      lessonId: 'mittelalter-hanse',
      type: 'odd_one_out',
      xpReward: 15,
      categoryHint: 'Typische Hanse-Städte & Kontore',
      prompt: 'Welcher Ort gehörte nicht zu den vier großen Auslandskontoren der Hanse?',
      options: [
        { id: 'a', text: 'London (Stalhof)' },
        { id: 'b', text: 'Alexandria (Ptolemäer)' },
        { id: 'c', text: 'Bergen (Bryggen)' },
        { id: 'd', text: 'Nowgorod (Peterhof)' },
      ],
      oddOptionId: 'b',
      explanation:
        'Alexandria war ein Zentrum des Mittelmeer- und Hellenismus-Handels, kein Kontor der nordeuropäischen Hanse. Das vierte große Hansekontor lag in Brügge.',
      sourceIds: ['src-hanse-museum'],
    },
    {
      id: 'hanse-q-9',
      lessonId: 'mittelalter-hanse',
      type: 'timeline_order',
      xpReward: 20,
      prompt: 'Bringe die vier Stationen der Hanse-Geschichte in die richtige Reihenfolge.',
      items: [
        { id: 't3', label: 'Bau des Lübecker Holstentors', year: 1464, yearLabel: '1464–1478' },
        { id: 't1', label: 'Neugründung Lübecks durch Heinrich den Löwen', year: 1159, yearLabel: '1159' },
        { id: 't4', label: 'Letzter Hansetag in Lübeck (9 Städte)', year: 1669, yearLabel: '1669' },
        { id: 't2', label: 'Friede von Stralsund', year: 1370, yearLabel: '1370' },
      ],
      correctOrderIds: ['t1', 't2', 't3', 't4'],
      explanation:
        'Von Lübecks Neugründung (1159) über den Machthöhepunkt in Stralsund (1370) und das Holstentor (1464–1478) spannt sich der Bogen bis zum letzten Hansetag 1669.',
      sourceIds: ['src-hanse-unesco', 'src-hanse-dollinger'],
    },
  ],
};
