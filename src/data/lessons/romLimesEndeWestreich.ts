import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Limes, Krise und das Ende des Weströmischen Reiches (ca. 160–476 n. Chr.).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const ROM_LIMES_ENDE_WESTREICH_LESSON: Lesson = {
  id: 'rom-limes-ende-westreich',
  civilizationId: 'rom_kaiserzeit',
  epochId: 'antike',
  themeId: 'rom',
  orderInCivilization: 2,
  title: 'Limes, Krise & Ende des Westreichs',
  subtitle: 'Kontrollierte Grenze, Reichsteilung und warum Rom nicht an einem Tag unterging',
  periodLabel: 'ca. 2.–5. Jh. n. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/rom-limes-wachturm.webp',
  imageAlt:
    'Rekonstruierter römischer Steinwachturm mit hölzernem Umlauf und Schindeldach vor Waldkulisse am Obergermanisch-Raetischen Limes',
  imageAttribution: {
    credit: '19scorpio',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Wachturm_am_Limes_bei_Gro%C3%9Ferlach-Grab.jpg',
  },
  historicalFigure: {
    name: 'Diokletian & Konstantin',
    role: 'Spätantike Kaiser und Reichsreformer',
    eraLabel: 'Regierungszeiten 284–337 n. Chr.',
  },
  sources: [
    {
      id: 'src-lim-dlk',
      author: 'Deutsche Limeskommission',
      title: 'Der Obergermanisch-Raetische Limes',
      passage: 'Aufbau, Kontrollfunktion und Aufgabe im späten 3. Jh.',
      yearOrPeriod: 'aktuelle Fachdokumentation',
      note: 'Beschreibt den rund 550 km langen Limes als offene Kontroll- und Zollgrenze, nicht als hermetische Festungsmauer.',
    },
    {
      id: 'src-lim-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb)',
      title: 'Spätantike, Reichsteilung 395 und das Jahr 476',
      passage: 'Wandel vom Westreich zum Mittelalter und Fortbestand Ostroms',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Betont den langfristigen Transformationsprozess statt eines plötzlichen „Untergangs an einem Tag“.',
    },
    {
      id: 'src-lim-trier',
      author: 'Generaldirektion Kulturelles Erbe Rheinland-Pfalz / UNESCO Trier',
      title: 'Porta Nigra (Römische Baudenkmäler in Trier)',
      passage: 'Datierung des Nordtors (ca. 170–180 n. Chr., unvollendet)',
      yearOrPeriod: 'aktuelle Welterbe-Dokumentation',
      note: 'Dendrochronologische Untersuchungen datieren den Bau ab ca. 170 n. Chr.; späterer Erhalt durch Umbau zur Doppelkirche.',
    },
  ],
  briefingCards: [
    {
      id: 'lim-card-1',
      title: 'Der Limes: Zoll- und Kontrolllinie statt Mauer-Mythos',
      yearLabel: 'ca. 2. Jh. n. Chr.',
      body: 'Der rund 550 Kilometer lange Obergermanisch-Raetische Limes verband Rhein und Donau mit Palisaden, Gräben, Wachtürmen und Kastellen. Er sollte jedoch keinen großen feindlichen Heereszug allein stoppen, sondern den Grenzverkehr kanalisieren, Zölle erheben, Handel ermöglichen und Überfälle melden.',
      keyTakeaway:
        'Am Limes trafen Handel, Diplomatie und Überwachung aufeinander — er war eine durchlässige Kontrollzone, keine undurchdringliche Mauer.',
      sourceIds: ['src-lim-dlk'],
    },
    {
      id: 'lim-card-2',
      title: 'Krise, Reformen und die neue Hauptstadt am Bosporus',
      yearLabel: '284–330 n. Chr.',
      body: 'Im 3. Jahrhundert erschütterten Bürgerkriege, Inflation und Angriffe an den Grenzen das Reich; das Gebiet östlich des Rheins (Dekumatland) wurde um 260 n. Chr. aufgegeben. Kaiser Diokletian teilte die Verwaltung auf mehrere Herrscher auf (Tetrarchie), Kaiser Konstantin förderte das Christentum (Mailänder Vereinbarung 313 n. Chr.) und weihte 330 n. Chr. Konstantinopel als neues Machtzentrum ein.',
      keyTakeaway:
        'Die Schwerpunktverlagerung nach Osten sicherte den reicheren Reichsteil über mehr als ein Jahrtausend.',
      sourceIds: ['src-lim-bpb', 'src-lim-dlk'],
    },
    {
      id: 'lim-card-3',
      title: 'Teilung 395 und das „Ende“ von 476 n. Chr.',
      yearLabel: '395–476 n. Chr.',
      body: 'Nach dem Tod des Theodosius 395 n. Chr. blieben West- und Ostrom dauerhaft verwaltungstechnisch getrennt. Im Westen übernahmen germanische Föderaten zunehmend Militär und Macht; 410 plünderten Westgoten Rom, 476 n. Chr. setzte der Heerführer Odoaker den jungen Kaiser Romulus Augustulus ab und schickte die kaiserlichen Insignien nach Konstantinopel.',
      keyTakeaway:
        '476 n. Chr. endete nur das weströmische Kaisertum — nicht das gesamte Römische Reich.',
      uncertainty: {
        summary: 'Viele Zeitgenossen nahmen 476 n. Chr. kaum als Weltuntergang wahr.',
        details:
          'Odoaker regierte Italien formal als Stellvertreter des oströmischen Kaisers; Senat, Verwaltung und lateinische Schriftkultur bestanden fort. Erst spätere Chronisten und die Neuzeit machten 476 zur großen Epochengrenze.',
        sourceIds: ['src-lim-bpb'],
      },
      sourceIds: ['src-lim-bpb'],
    },
    {
      id: 'lim-card-4',
      title: 'Ostrom besteht bis 1453 weiter',
      yearLabel: '476–1453 n. Chr.',
      body: 'Während im Westen neue Reiche (wie Franken- oder Gotenreiche) aus römischen und zugewanderten Traditionen entstanden, bestand das Oströmische — später Byzantinisch genannte — Reich mit der Hauptstadt Konstantinopel bis zur osmanischen Eroberung 1453 fort. Das römische Erbe wirkte in Recht, Sprache, Städten und Architektur weiter.',
      keyTakeaway:
        'Die Spätantike war ein langer Wandel, kein plötzlicher Zusammenbruch an einem einzigen Tag.',
      sourceIds: ['src-lim-bpb'],
    },
  ],
  questions: [
    {
      id: 'lim-q-1',
      lessonId: 'rom-limes-ende-westreich',
      type: 'multiple_choice',
      xpReward: 10,
      prompt: 'Worin lag die Hauptfunktion des Obergermanisch-Raetischen Limes im 2. Jahrhundert n. Chr.?',
      options: [
        {
          id: 'a',
          text: 'Überwachung von Handel und Grenzverkehr, Zollerhebung und frühe Signalmeldung',
        },
        {
          id: 'b',
          text: 'Vollständige militärische Abriegelung gegen jede Art von Reise oder Warenaustausch',
        },
        {
          id: 'c',
          text: 'Wasserleitung zur direkten Versorgung Roms aus der Donau',
        },
        {
          id: 'd',
          text: 'Grenzmauer zwischen Ägypten und dem Perserreich',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Limes war vor allem eine Kontroll-, Zoll- und Kommunikationslinie; größere Heeresangriffe wurden erst im Hinterland durch mobile Truppen und Kastelle abgewehrt.',
      sourceIds: ['src-lim-dlk'],
    },
    {
      id: 'lim-q-2',
      lessonId: 'rom-limes-ende-westreich',
      type: 'fact_or_myth',
      xpReward: 10,
      prompt: 'Prüfe die folgende Aussage zum Jahr 476 n. Chr.:',
      statement:
        'Nach der Absetzung des letzten weströmischen Kaisers 476 n. Chr. bestand das Oströmische Reich noch fast tausend Jahre weiter.',
      isFact: true,
      explanation:
        'Fakt: Konstantinopel blieb bis zur osmanischen Eroberung im Jahr 1453 das Zentrum des Oströmischen (Byzantinischen) Reiches.',
      sourceIds: ['src-lim-bpb'],
    },
    {
      id: 'lim-q-3',
      lessonId: 'rom-limes-ende-westreich',
      type: 'timeline_order',
      xpReward: 15,
      prompt: 'Ordne diese Wendepunkte der Spätantike chronologisch.',
      items: [
        { id: 'kpl', label: 'Weihe Konstantinopels', year: 330, yearLabel: '330 n. Chr.' },
        { id: 'west', label: 'Absetzung des Romulus Augustulus', year: 476, yearLabel: '476 n. Chr.' },
        { id: 'mailand', label: 'Mailänder Vereinbarung (Religionsfreiheit)', year: 313, yearLabel: '313 n. Chr.' },
        { id: 'teilung', label: 'Dauerhafte Teilung West-/Ostrom', year: 395, yearLabel: '395 n. Chr.' },
      ],
      correctOrderIds: ['mailand', 'kpl', 'teilung', 'west'],
      explanation:
        'Mailand 313, Konstantinopel 330, Reichsteilung 395 und das Ende des weströmischen Kaisertums 476 markieren den schrittweisen Wandel der Spätantike.',
      sourceIds: ['src-lim-bpb'],
    },
    {
      id: 'lim-q-4',
      lessonId: 'rom-limes-ende-westreich',
      type: 'year_slider',
      xpReward: 15,
      prompt:
        'In welchem Jahr n. Chr. setzte Odoaker den letzten weströmischen Kaiser Romulus Augustulus ab?',
      minYear: 350,
      maxYear: 550,
      correctYear: 476,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        '476 n. Chr. gilt konventionell als Ende des Weströmischen Reiches, auch wenn Zeitgenossen es oft eher als Regierungswechsel erlebten.',
      sourceIds: ['src-lim-bpb'],
    },
    {
      id: 'lim-q-5',
      lessonId: 'rom-limes-ende-westreich',
      type: 'cause_effect',
      xpReward: 15,
      prompt: 'Verbinde Entwicklung und Folge in der Spätantike.',
      pairs: [
        {
          id: 'p1',
          cause: 'Druck auf Grenzen und innere Krisen im 3. Jahrhundert',
          effect: 'Aufgabe des rechtsrheinischen Limes-Vorfelds um 260 n. Chr.',
        },
        {
          id: 'p2',
          cause: 'Wirtschaftliches Übergewicht der östlichen Provinzen',
          effect: 'Gründung Konstantinopels (330 n. Chr.) als neues Zentrum',
        },
        {
          id: 'p3',
          cause: 'Odoaker schickt die kaiserlichen Insignien nach Ostrom',
          effect: 'Weströmisches Kaisertum endet formal, Ostrom bleibt bestehen',
        },
      ],
      explanation:
        'Wirtschafts-, Militär- und Verwaltungsfaktoren wirkten über zwei Jahrhunderte zusammen.',
      sourceIds: ['src-lim-dlk', 'src-lim-bpb'],
    },
    {
      id: 'lim-q-6',
      lessonId: 'rom-limes-ende-westreich',
      type: 'image_choice',
      xpReward: 15,
      prompt:
        'Dieses gut erhaltene römische Stadttor (ab ca. 170 n. Chr.) schützte eine wichtige spätantike Kaiserresidenz im Westen des Reiches. Um welches Bauwerk handelt es sich?',
      imageSrc: 'images/rom-porta-nigra.webp',
      imageAlt:
        'Monumentales dunkles römisches Stadttor aus Sandstein mit zwei Bogen-Durchfahrten und mehreren Bogenfenstergeschossen in Trier',
      imageCaption: 'Römisches Nordtor aus dem späten 2. Jahrhundert n. Chr.',
      imageAttribution: {
        credit: 'Lokilech',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Trier_Porta_Nigra.jpg',
      },
      options: [
        { id: 'a', text: 'Porta Nigra in Trier (später als Doppelkirche erhalten)' },
        { id: 'b', text: 'Brandenburger Tor in Berlin' },
        { id: 'c', text: 'Parthenon auf der Athener Akropolis' },
        { id: 'd', text: 'Aachener Pfalzkapelle Karls des Großen' },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Porta Nigra in Trier entstand ab ca. 170 n. Chr. und wurde durch ihre spätere Umwandlung in eine Kirche vor dem Steinraub bewahrt.',
      sourceIds: ['src-lim-trier'],
    },
    {
      id: 'lim-q-7',
      lessonId: 'rom-limes-ende-westreich',
      type: 'cloze_chips',
      xpReward: 15,
      prompt: 'Ergänze die beiden Schlüsselorte des spätantiken Reichsumbaus.',
      segments: [
        '330 n. Chr. weihte Kaiser Konstantin ',
        ' ein, und 476 n. Chr. setzte ',
        ' den letzten weströmischen Kaiser ab.',
      ],
      gaps: [
        { id: 'g1', correctChipId: 'konstantinopel' },
        { id: 'g2', correctChipId: 'odoaker' },
      ],
      chips: [
        { id: 'konstantinopel', text: 'Konstantinopel' },
        { id: 'odoaker', text: 'Odoaker' },
        { id: 'karthago', text: 'Karthago' },
        { id: 'hannibal', text: 'Hannibal' },
      ],
      explanation:
        'Während Ostrom in Konstantinopel aufstieg, endete 476 n. Chr. mit Odoakers Schritt das weströmische Kaisertum.',
      sourceIds: ['src-lim-bpb'],
    },
    {
      id: 'lim-q-8',
      lessonId: 'rom-limes-ende-westreich',
      type: 'two_bucket_sort',
      xpReward: 15,
      prompt: 'Ordne jede Aussage dem Weströmischen oder dem Oströmischen Reich nach 395 zu.',
      buckets: [
        { id: 'west', label: 'Westrom' },
        { id: 'ost', label: 'Ostrom (Byzanz)' },
      ],
      items: [
        { id: 'i1', text: 'Hauptstadt Konstantinopel am Bosporus', bucketId: 'ost' },
        { id: 'i2', text: 'Ende des Kaisertums im Jahr 476 n. Chr.', bucketId: 'west' },
        { id: 'i3', text: 'Bestand bis 1453 weiter', bucketId: 'ost' },
        { id: 'i4', text: 'Plünderung Roms durch Westgoten 410 n. Chr.', bucketId: 'west' },
      ],
      explanation:
        'West- und Ostrom entwickelten sich nach der Teilung 395 n. Chr. wirtschaftlich und politisch sehr unterschiedlich.',
      sourceIds: ['src-lim-bpb'],
    },
    {
      id: 'lim-q-9',
      lessonId: 'rom-limes-ende-westreich',
      type: 'odd_one_out',
      xpReward: 10,
      prompt: 'Welche Vorstellung ist ein historischer MYTHOS über die Spätantike?',
      categoryHint: 'Grenze und Wandel bis 476',
      options: [
        { id: 'o1', text: 'Der Limes überwachte Handel und Zölle' },
        { id: 'o2', text: 'Ostrom bestand nach 476 noch rund tausend Jahre' },
        { id: 'o3', text: 'Das gesamte Römische Reich bricht an einem Tag 476 zusammen' },
        { id: 'o4', text: 'Die Porta Nigra in Trier stammt aus römischer Zeit' },
      ],
      oddOptionId: 'o3',
      explanation:
        'Ein plötzlicher Komplettzusammenbruch im Jahr 476 ist ein Mythos — es war ein langer Wandel, und Ostrom existierte bis 1453 weiter.',
      sourceIds: ['src-lim-bpb', 'src-lim-dlk', 'src-lim-trier'],
    },
  ],
};
