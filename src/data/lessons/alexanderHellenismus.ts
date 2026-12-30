import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Alexander der Große und der Hellenismus (ca. 336–30 v. Chr.).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const ALEXANDER_HELLENISMUS_LESSON: Lesson = {
  id: 'alexander-hellenismus',
  civilizationId: 'hellenismus',
  epochId: 'antike',
  themeId: 'rom',
  orderInCivilization: 1,
  title: 'Alexander der Große & Hellenismus',
  subtitle: 'Vom Perserfeldzug bis Alexandria — und was an den Legenden unsicher bleibt',
  periodLabel: 'ca. 336–30 v. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/alex-azara-herme.webp',
  imageAlt:
    'Römische Marmorkopie (Azara-Herme) Alexanders des Großen im Pariser Louvre mit lockigem Haar und gedrehtem Kopf',
  imageAttribution: {
    credit: 'World Imaging / Wikimedia Commons',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:AlexandreLouvre.jpg',
  },
  historicalFigure: {
    name: 'Alexander III. von Makedonien',
    role: 'König von Makedonien und Feldherr',
    eraLabel: '356–323 v. Chr.',
  },
  sources: [
    {
      id: 'src-alex-arrian',
      author: 'Arrian (Lucius Flavius Arrianus)',
      title: 'Anabasis Alexandri',
      passage: 'Bücher 1–7 (Feldzug bis zum Indus, Tod in Babylon 323 v. Chr.)',
      yearOrPeriod: '2. Jh. n. Chr.',
      note: 'Stützt sich auf verlorene zeitgenössische Berichte (u. a. Ptolemaios und Aristobulos), entstand aber über 400 Jahre nach Alexanders Tod.',
    },
    {
      id: 'src-alex-plutarch',
      author: 'Plutarch',
      title: 'Parallelbiografien: Alexander',
      passage: 'Kap. 4, 26 und 75–77',
      yearOrPeriod: 'um 100–120 n. Chr.',
      note: 'Biografische Darstellung zu Lysipp, der Gründung Alexandrias und Alexanders letzten Tagen.',
    },
    {
      id: 'src-alex-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb) / British Museum',
      title: 'Hellenismus, Diadochenreiche und Alexander-Prägungen',
      passage: 'Überblick zur Koine, Alexandria und posthum geprägten Tetradrachmen',
      yearOrPeriod: 'aktuelle Darstellung',
    },
  ],
  briefingCards: [
    {
      id: 'alex-card-1',
      title: 'Vom kleinen Makedonien bis an den Indus',
      yearLabel: '336–326 v. Chr.',
      body: 'Nach der Ermordung seines Vaters Philipp II. übernahm Alexander 336 v. Chr. mit nur zwanzig Jahren ein gut ausgebildetes Heer. In großen Schlachten am Granikos (334), bei Issos (333) und bei Gaugamela (331 v. Chr.) bezwang er das riesige Perserreich des Dareios III. und zog weiter bis an den Fluss Indus.',
      keyTakeaway:
        'Philipp II. schuf das Heer — Alexander führte es in einem beispiellosen Eroberungszug über drei Kontinente.',
      sourceIds: ['src-alex-arrian', 'src-alex-bpb'],
    },
    {
      id: 'alex-card-2',
      title: 'Alexandria und der Hellenismus',
      yearLabel: '331 v. Chr. – 30 v. Chr.',
      body: '331 v. Chr. gründete Alexander im Nildelta die Stadt Alexandria. Nach seinem Tod zerfiel das Großreich rasch unter seinen Generälen (Diadochen). Doch in Ägypten, Syrien und Kleinasien prägten griechische Sprache (Koine), Wissenschaft und die berühmte Bibliothek von Alexandria eine verschmolzene Kultur: den Hellenismus.',
      keyTakeaway:
        'Politisch zerfiel Alexanders Reich sofort — kulturell wirkte der Hellenismus rund drei Jahrhunderte nach.',
      uncertainty: {
        summary: 'Die Bibliothek von Alexandria verbrannte nicht an einem einzigen Tag.',
        details:
          'Anders als der populäre Mythos erzählt, erlitt die Sammlung über Jahrhunderte hinweg mehrere Verluste, Finanzierungskrisen und Brände — nicht eine einzelne Katastrophe.',
        sourceIds: ['src-alex-bpb', 'src-alex-plutarch'],
      },
      sourceIds: ['src-alex-plutarch', 'src-alex-bpb'],
    },
    {
      id: 'alex-card-3',
      title: 'Münzen als langlebiges Markenzeichen',
      yearLabel: 'ab 336 v. Chr.',
      body: 'Die silbernen Tetradrachmen mit Herakles im Löwenfell und thronendem Zeus verbreiteten Alexanders Namen vom Balkan bis nach Vorderasien. Sie waren so begehrt und vertrauenswürdig, dass Städte und Nachfolgekönige sie noch Jahrzehnte nach seinem Tod weiterprägten.',
      keyTakeaway:
        'Einheitliches Silbergeld band die eroberten Räume wirtschaftlich enger zusammen.',
      sourceIds: ['src-alex-bpb'],
    },
    {
      id: 'alex-card-4',
      title: 'Tod in Babylon und die Frage nach dem Nachfolger',
      yearLabel: '323 v. Chr.',
      body: 'Im Juni 323 v. Chr. starb Alexander mit 32 Jahren in Babylon nach schwerem Fieber. Da kein handlungsfähiger Erbe feststand, überliefern spätere Autoren die dramatische Antwort auf die Frage, wem er sein Reich hinterlasse: „Dem Stärksten.“ In der Folge kämpften seine Generäle jahrzehntelang um die Macht.',
      keyTakeaway:
        'Ein schnelles Eroberungsreich ohne geklärte Nachfolge zerbrach rasch in konkurrierende Reiche.',
      uncertainty: {
        summary: 'Todesursache und Sterbebett-Zitat sind nicht sicher belegt.',
        details:
          'Ob Alexander an Malaria, Typhus, einer anderen Infektion oder (weniger wahrscheinlich) an Gift starb, ist unter Medizinhistorikern offen. Auch unsere erhaltenen Quellen (Arrian, Plutarch) entstanden erst über 400 Jahre später.',
        sourceIds: ['src-alex-arrian', 'src-alex-plutarch'],
      },
      sourceIds: ['src-alex-arrian', 'src-alex-plutarch'],
    },
  ],
  questions: [
    {
      id: 'alex-q-1',
      lessonId: 'alexander-hellenismus',
      type: 'multiple_choice',
      xpReward: 10,
      prompt: 'Was beschreibt der Begriff „Hellenismus“ in der Geschichtswissenschaft?',
      options: [
        { id: 'a', text: 'Die Epoche der Verflechtung griechischer, ägyptischer und orientalischer Kulturen nach Alexander' },
        { id: 'b', text: 'Die Abschaffung der Schrift in den Städten Mesopotamiens' },
        { id: 'c', text: 'Die Erfindung der Dampfmaschine in England im 18. Jahrhundert' },
        { id: 'd', text: 'Eine mittelalterliche Handelsgilde an Nord- und Ostsee' },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Hellenismus (ab 336/323 v. Chr. bis zur Einverleibung Ägyptens durch Rom 30 v. Chr.) verbindet griechische Sprache und Bildung mit Traditionen des Nahen Ostens.',
      sourceIds: ['src-alex-bpb'],
    },
    {
      id: 'alex-q-2',
      lessonId: 'alexander-hellenismus',
      type: 'fact_or_myth',
      xpReward: 10,
      prompt: 'Prüfe die folgende Aussage zur Münzprägung nach Alexander:',
      statement:
        'Silberne Tetradrachmen im Namen Alexanders wurden noch Jahrzehnte nach seinem Tod weitergeprägt, weil sie weithin als stabiles Zahlungsmittel galten.',
      isFact: true,
      explanation:
        'Fakt: Zahlreiche Prägestätten vom Mittelmeerraum bis Vorderasien prägten Alexanders beliebten Münztyp noch lange posthum weiter.',
      sourceIds: ['src-alex-bpb'],
    },
    {
      id: 'alex-q-3',
      lessonId: 'alexander-hellenismus',
      type: 'timeline_order',
      xpReward: 15,
      prompt: 'Bringe diese Ereignisse in Alexanders Leben in die richtige zeitliche Reihenfolge.',
      items: [
        { id: 'tod', label: 'Tod Alexanders in Babylon', year: -323, yearLabel: '323 v. Chr.' },
        { id: 'thron', label: 'Herrschaftsübernahme in Makedonien', year: -336, yearLabel: '336 v. Chr.' },
        { id: 'gaugamela', label: 'Schlacht bei Gaugamela', year: -331, yearLabel: '331 v. Chr.' },
        { id: 'indus', label: 'Vorstoß bis zum Indus', year: -326, yearLabel: '326 v. Chr.' },
      ],
      correctOrderIds: ['thron', 'gaugamela', 'indus', 'tod'],
      explanation:
        'Nach der Thronbesteigung 336 v. Chr. siegte Alexander 331 v. Chr. bei Gaugamela, erreichte 326 v. Chr. den Indus und starb 323 v. Chr. in Babylon.',
      sourceIds: ['src-alex-arrian'],
    },
    {
      id: 'alex-q-4',
      lessonId: 'alexander-hellenismus',
      type: 'year_slider',
      xpReward: 15,
      prompt: 'In welchem Jahr vor Christus starb Alexander der Große in Babylon?',
      minYear: -360,
      maxYear: -280,
      correctYear: -323,
      exactTolerance: 3,
      partialTolerance: 12,
      step: 1,
      explanation:
        'Alexander starb im Juni 323 v. Chr. im Alter von 32 Jahren in Babylon — sein Tod löste die Kämpfe der Diadochen aus.',
      sourceIds: ['src-alex-arrian', 'src-alex-plutarch'],
    },
    {
      id: 'alex-q-5',
      lessonId: 'alexander-hellenismus',
      type: 'cause_effect',
      xpReward: 15,
      prompt: 'Ordne Ereignis und Folge im Zeitalter des Hellenismus einander zu.',
      pairs: [
        { id: 'p1', cause: 'Tod Alexanders ohne gesicherte Nachfolge (323 v. Chr.)', effect: 'Aufteilung des Reiches unter rivalisierenden Diadochen' },
        { id: 'p2', cause: 'Gründung von Städten wie Alexandria (331 v. Chr.)', effect: 'Neue Zentren für Handel, Wissenschaft und Bibliotheken' },
        { id: 'p3', cause: 'Verbreitung einer gemeinsamen griechischen Verkehrssprache', effect: 'Koine erleichtert Handel und Austausch über Grenzen hinweg' },
      ],
      explanation:
        'Obwohl die politische Einheit rasch zerbrach, schufen Städte, Münzen und Sprache einen vernetzten Kulturraum.',
      sourceIds: ['src-alex-bpb', 'src-alex-arrian'],
    },
    {
      id: 'alex-q-6',
      lessonId: 'alexander-hellenismus',
      type: 'image_choice',
      xpReward: 15,
      prompt: 'Diese Silber-Tetradrachme aus Amphipolis zeigt links Herakles im Löwenfell und rechts den thronenden Zeus. Mit welchem Herrscher ist dieser Münztyp verknüpft?',
      imageSrc: 'images/alex-tetradrachm.webp',
      imageAlt:
        'Vorder- und Rückseite einer antiken Silbermünze (Tetradrachme): links Kopf des Herakles im Löwenfell, rechts thronender Zeus mit Adler',
      imageCaption: 'Silber-Tetradrachme aus Amphipolis (Typ Alexanders III.)',
      imageAttribution: {
        credit: 'Ancientcoincollector (ancientcointraders.com)',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Alexander_Tetradrachm_Amphipolis.jpg',
      },
      options: [
        { id: 'a', text: 'Alexander III. von Makedonien (posthum weitergeprägt)' },
        { id: 'b', text: 'Karl der Große nach der Münzreform von 794' },
        { id: 'c', text: 'Hammurapi von Babylon um 1750 v. Chr.' },
        { id: 'd', text: 'Augustus nach dem Sieg bei Actium 31 v. Chr.' },
      ],
      correctOptionId: 'a',
      explanation:
        'Der berühmte Alexander-Tetradrachmen-Typ (Herakles / Zeus) galt als Leitwährung des östlichen Mittelmeerraums.',
      sourceIds: ['src-alex-bpb'],
    },
    {
      id: 'alex-q-7',
      lessonId: 'alexander-hellenismus',
      type: 'cloze_chips',
      xpReward: 15,
      prompt: 'Ergänze Stadt und Verkehrssprache des Hellenismus.',
      segments: [
        'In Ägypten gründete Alexander 331 v. Chr. ',
        ', und die gemeinsame griechische Verkehrssprache hieß ',
        '.',
      ],
      gaps: [
        { id: 'g1', correctChipId: 'alexandria' },
        { id: 'g2', correctChipId: 'koine' },
      ],
      chips: [
        { id: 'alexandria', text: 'Alexandria' },
        { id: 'koine', text: 'Koine' },
        { id: 'babylon', text: 'Babylon' },
        { id: 'latein', text: 'Latein' },
      ],
      explanation:
        'Alexandria wurde zum berühmtesten Wissenszentrum der Antike; die Koine diente über Jahrhunderte als überregionale Sprache.',
      sourceIds: ['src-alex-bpb', 'src-alex-plutarch'],
    },
    {
      id: 'alex-q-8',
      lessonId: 'alexander-hellenismus',
      type: 'odd_one_out',
      xpReward: 10,
      prompt: 'Welcher Ort oder Begriff gehört NICHT zum Zug Alexanders und zum Hellenismus?',
      categoryHint: '336–30 v. Chr.',
      options: [
        { id: 'o1', text: 'Schlacht bei Gaugamela' },
        { id: 'o2', text: 'Bibliothek von Alexandria' },
        { id: 'o3', text: 'Diadochenreiche' },
        { id: 'o4', text: 'Paulskirchenverfassung' },
      ],
      oddOptionId: 'o4',
      explanation:
        'Die Frankfurter Paulskirchenverfassung entstand 1848/49 im 19. Jahrhundert und hat nichts mit der hellenistischen Antike zu tun.',
      sourceIds: ['src-alex-bpb'],
    },
    {
      id: 'alex-q-9',
      lessonId: 'alexander-hellenismus',
      type: 'quote_detective',
      xpReward: 15,
      prompt: 'Wie bewertet die heutige Forschung Alexanders angebliche letzte Worte über die Nachfolge?',
      quote: '„Dem Stärksten!“ (auf die Frage, wem er sein Reich hinterlasse)',
      options: [
        { id: 'a', text: 'Erst Jahrhunderte später literarisch überliefert — exakter Wortlaut und Echtheit sind unsicher' },
        { id: 'b', text: 'Durch eine zeitgenössische Tonaufnahme aus Babylon eindeutig bewiesen' },
        { id: 'c', text: 'Aus der Inschrift auf der Zikkurat von Ur abgelesen' },
        { id: 'd', text: 'Ein Zitat des Reformators Martin Luther aus dem Jahr 1517' },
      ],
      correctOptionId: 'a',
      explanation:
        'Arrian und andere antike Autoren berichten erst Jahrhunderte nach 323 v. Chr. von diesem Ausspruch; quellenkritisch gilt er als zugespitzte Rückprojektion der späteren Diadochenkriege.',
      uncertainty: {
        summary: 'Ob Alexander auf dem Sterbebett überhaupt noch sprechen konnte, ist in den Quellen umstritten.',
        sourceIds: ['src-alex-arrian', 'src-alex-plutarch'],
      },
      sourceIds: ['src-alex-arrian', 'src-alex-plutarch'],
    },
  ],
};
