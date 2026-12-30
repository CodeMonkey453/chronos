import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Kolonialismus und die Berliner Konferenz 1884/85.
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE).
 */
export const KOLONIALISMUS_BERLINER_KONFERENZ_LESSON: Lesson = {
  id: 'kolonialismus-berliner-konferenz',
  civilizationId: 'imperialismus_kolonialzeit',
  epochId: 'jh19',
  themeId: 'neuzeit',
  orderInCivilization: 1,
  title: 'Kolonialismus & Berliner Konferenz',
  subtitle: 'Die Kongoakte 1884/85 und der europäische Wettlauf um Afrika',
  periodLabel: '1884–1914',
  estimatedMinutes: 8,
  imageSrc: 'images/berliner-konferenz-1884.webp',
  imageAlt:
    'Historischer Holzstich von Adalbert von Rößler zur Berliner Konferenz 1884/85 mit Diplomaten an einem langen Tisch und einer großen Afrikakarte im Hintergrund',
  imageAttribution: {
    credit: 'Adalbert von Rößler (1884/85)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kongokonferenz.jpg',
  },
  historicalFigure: {
    name: 'Europäische Diplomaten in der Wilhelmstraße (Berlin)',
    role: 'Konferenzmächte ohne afrikanische Vertretung',
    eraLabel: 'November 1884 – Februar 1885',
  },
  sources: [
    {
      id: 'src-kol-kongoakte',
      author: 'Generalakte der Berliner Konferenz (Kongoakte)',
      title: 'General-Akte der Berliner Konferenz vom 26. Februar 1885',
      passage: 'Kapitel I (Handelsfreiheit), Kapitel VI (Art. 34–35: Effektive Okkupation)',
      yearOrPeriod: '1885',
      note: 'Völkerrechtlicher Vertragstext der 14 Teilnehmerstaaten über Handel, Schifffahrt und Küstenbesitznahme.',
    },
    {
      id: 'src-kol-dhm',
      author: 'Deutsches Historisches Museum (LeMO)',
      title: 'Die Berliner Konferenz („Kongokonferenz“) 1884/85',
      passage: 'Teilnehmer, Verlauf und langfristige Folgen für Afrika',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Dokumentiert Einladung durch Bismarck, Teilnehmerkreis und fehlende afrikanische Repräsentation.',
    },
    {
      id: 'src-kol-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb)',
      title: 'Berliner Afrika-Konferenz 1884/85 — Mythos der „Aufteilung am Reißbrett“',
      passage: 'Einordnung der Kongoakte und des folgenden Kolonialwettlaufs',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Trennt zwischen den eigentlichen Küstenregeln der Kongoakte und der anschließenden kolonialen Landnahme bis 1914.',
    },
  ],
  briefingCards: [
    {
      id: 'kol-card-1',
      title: '14 Mächte verhandeln in Berlin — ohne Afrika',
      yearLabel: '15. Nov. 1884 – 26. Feb. 1885',
      body: 'Auf Einladung von Reichskanzler Otto von Bismarck und in enger Abstimmung mit Frankreich kamen vom 15. November 1884 bis zum 26. Februar 1885 Vertreter von 14 Staaten in Berlin zusammen — darunter das Deutsche Reich, Frankreich, Großbritannien, Belgien, Portugal, die USA und das Osmanische Reich. Kein einziger Vertreter eines afrikanischen Reiches oder Gemeinwesens war eingeladen, obwohl die Entscheidungen den gesamten Kontinent betrafen.',
      keyTakeaway:
        'Die fehlende afrikanische Beteiligung zeigt beispielhaft das koloniale Selbstverständnis der damaligen Großmächte.',
      sourceIds: ['src-kol-dhm', 'src-kol-kongoakte'],
    },
    {
      id: 'kol-card-2',
      title: 'Was in der Kongoakte tatsächlich stand',
      yearLabel: '26. Februar 1885',
      body: 'Die am 26. Februar 1885 unterzeichnete Generalakte („Kongoakte“) legte vor allem freien Handel im Kongobecken sowie freie Schifffahrt auf Kongo und Niger fest und verurteilte formal den Sklavenhandel. In Artikel 34 und 35 verankerte sie das Prinzip der „effektiven Okkupation“: Eine Macht musste neue Küstenbesitzungen anzeigen und vor Ort faktisch Kontrolle ausüben, um Ansprüche anzumelden.',
      keyTakeaway:
        'Die Kongoakte teilte Afrika nicht wörtlich mit dem Lineal in einem Vertrag auf — sie definierte Spielregeln, die den Wettlauf ins Landesinnere beschleunigten.',
      uncertainty: {
        summary: 'Der pauschale Ausdruck „Aufteilung Afrikas am grünen Tisch“ verkürzt die Rechtslage.',
        details:
          'Die eigentlichen Kolonialgrenzen entstanden überwiegend erst in Dutzenden bilateralen Verträgen, Feldzügen und Eroberungskriegen zwischen 1885 und 1914. Zudem galten Artikel 34 und 35 der Kongoakte rechtlich zunächst nur für die Küstengebiete, wurden aber rasch auf das Hinterland ausgedehnt.',
        sourceIds: ['src-kol-kongoakte', 'src-kol-bpb'],
      },
      sourceIds: ['src-kol-kongoakte', 'src-kol-bpb'],
    },
    {
      id: 'kol-card-3',
      title: 'Gewalt, Ausbeutung und der Kongo-Freistaat',
      yearLabel: '1885–1914',
      body: 'Unmittelbar im Schatten der Konferenz erkannten die Mächte die persönliche Herrschaft des belgischen Königs Leopold II. über den riesigen „Kongo-Freistaat“ an — unter dem Vorwand von Freihandel und Zivilisierung. Tatsächlich errichtete das Regime ein brutales Zwangsarbeits- und Kautschukausbeutungssystem, bis internationale Proteste den belgischen Staat 1908 zur Übernahme zwangen. Auch andere Kolonialmächte brachen lokalen Widerstand gewaltsam nieder.',
      keyTakeaway:
        'Hinter diplomatischen Schlagworten wie „Handelsfreiheit“ und „Schutz“ standen in der Praxis Enteignung, Zwangsarbeit und militärische Unterwerfung.',
      uncertainty: {
        summary: 'Die Gesamtzahl der Todesopfer im Kongo-Freistaat lässt sich nicht exakt beziffern.',
        details:
          'Mangels verlässlicher Volkszählungen schwanken Schätzungen der historischen Demografie über direkte Gewalt, Hungersnöte und eingeschleppte Krankheiten im Zeitraum 1885–1908 erheblich (häufig zwischen mehreren Millionen genannt).',
        sourceIds: ['src-kol-dhm', 'src-kol-bpb'],
      },
      sourceIds: ['src-kol-dhm', 'src-kol-bpb'],
    },
    {
      id: 'kol-card-4',
      title: 'Afrika 1913: Fast vollständig kolonisiert',
      yearLabel: '1913/1914',
      body: 'Zwischen 1880 und 1913 wuchs die europäische Kolonialherrschaft über Afrika auf rund 90 Prozent des Kontinents an. Unabhängig blieben vor dem Ersten Weltkrieg im Wesentlichen nur Äthiopien (nach dem Sieg über Italien bei Adua 1896) und Liberia. Die damals oft ohne Rücksicht auf Sprach-, Kultur- und Wirtschaftsgebiete gezogenen Grenzen prägen die Staaten Afrikas bis heute.',
      keyTakeaway:
        'Die kolonialen Grenzziehungen von 1885–1914 wirken bis in die politischen Konflikte und Wirtschaftsstrukturen der Gegenwart nach.',
      sourceIds: ['src-kol-bpb', 'src-kol-dhm'],
    },
  ],
  questions: [
    {
      id: 'kol-q-1',
      lessonId: 'kolonialismus-berliner-konferenz',
      type: 'multiple_choice',
      prompt:
        'Was schrieb das Prinzip der „effektiven Okkupation“ in der Kongoakte (1885) grundsätzlich vor?',
      options: [
        {
          id: 'a',
          text: 'Dass koloniale Gebietsansprüche an Küsten den anderen Mächten gemeldet und durch faktische Herrschaft vor Ort gestützt werden mussten.',
        },
        {
          id: 'b',
          text: 'Dass jedes Kolonialgebiet nur mit Zustimmung einer gewählten afrikanischen Versammlung verwaltet werden durfte.',
        },
        {
          id: 'c',
          text: 'Dass europäische Staaten ihre Kolonien innerhalb von zehn Jahren in die Unabhängigkeit entlassen mussten.',
        },
        {
          id: 'd',
          text: 'Dass ausschließlich das Deutsche Reich Handelsschiffe auf Kongo und Niger einsetzen durfte.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Artikel 34 und 35 der Generalakte verlangten die formale Anmeldung (Notifikation) neuer Küstenbesitzungen sowie eine wirksame Verwaltungs- und Ordnungsgewalt vor Ort — was den Wettlauf um tatsächliche Kontrolle im Landesinneren massiv antrieb.',
      sourceIds: ['src-kol-kongoakte', 'src-kol-bpb'],
      xpReward: 20,
    },
    {
      id: 'kol-q-2',
      lessonId: 'kolonialismus-berliner-konferenz',
      type: 'fact_or_myth',
      prompt: 'Prüfe diese Behauptung zur Berliner Konferenz 1884/85:',
      statement:
        'Bei der Berliner Konferenz saßen Abgesandte zahlreicher afrikanischer Königreiche gleichberechtigt mit den europäischen Großmächten am Verhandlungstisch.',
      isFact: false,
      explanation:
        'Mythos. Die 14 eingeladenen Staaten waren europäische Mächte sowie die USA und das Osmanische Reich; kein einziges unabhängiges afrikanisches Staatswesen war bei den Verhandlungen vertreten.',
      sourceIds: ['src-kol-dhm', 'src-kol-kongoakte'],
      xpReward: 15,
    },
    {
      id: 'kol-q-3',
      lessonId: 'kolonialismus-berliner-konferenz',
      type: 'timeline_order',
      prompt:
        'Sortiere vier Marksteine der europäischen Kolonialzeit in Afrika chronologisch.',
      items: [
        {
          id: 'tl-kol-belgium',
          label: 'Belgischer Staat übernimmt den Kongo-Freistaat von Leopold II.',
          year: 1908,
          yearLabel: '1908',
        },
        {
          id: 'tl-kol-berlin',
          label: 'Beginn der Berliner Konferenz in der Wilhelmstraße',
          year: 1884,
          yearLabel: '1884',
        },
        {
          id: 'tl-kol-adua',
          label: 'Äthiopien behauptet bei Adua seine Unabhängigkeit gegen Italien',
          year: 1896,
          yearLabel: '1896',
        },
        {
          id: 'tl-kol-akte',
          label: 'Unterzeichnung der Kongoakte am Konferenzende',
          year: 1885,
          yearLabel: '1885',
        },
      ],
      correctOrderIds: [
        'tl-kol-berlin',
        'tl-kol-akte',
        'tl-kol-adua',
        'tl-kol-belgium',
      ],
      explanation:
        'Die Konferenz begann im November 1884 und endete im Februar 1885 mit der Kongoakte. 1896 siegte Äthiopien bei Adua; 1908 zwang internationaler Druck zur staatlichen Übernahme von Leopolds Kongo-Freistaat.',
      sourceIds: ['src-kol-kongoakte', 'src-kol-dhm', 'src-kol-bpb'],
      xpReward: 25,
    },
    {
      id: 'kol-q-4',
      lessonId: 'kolonialismus-berliner-konferenz',
      type: 'year_slider',
      prompt:
        'In welchem Jahr wurde die Generalakte der Berliner Konferenz („Kongoakte“) unterzeichnet?',
      minYear: 1850,
      maxYear: 1915,
      correctYear: 1885,
      exactTolerance: 2,
      partialTolerance: 8,
      step: 1,
      explanation:
        'Nach über drei Monaten Verhandlungen unterzeichneten die Konferenzteilnehmer die Kongoakte am 26. Februar 1885 in Berlin.',
      sourceIds: ['src-kol-kongoakte'],
      xpReward: 25,
    },
    {
      id: 'kol-q-5',
      lessonId: 'kolonialismus-berliner-konferenz',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-kol-1',
          cause: 'Klausel zur „effektiven Okkupation“ in Artikel 34–35',
          effect: 'Beschleunigter Wettlauf um Verträge und Besetzungen im Landesinneren',
        },
        {
          id: 'ce-kol-2',
          cause: 'Diplomatische Anerkennung von Leopolds Privatprojekt am Kongo',
          effect: 'Errichtung eines brutalen Kautschuk- und Zwangsarbeitssystems',
        },
        {
          id: 'ce-kol-3',
          cause: 'Grenzziehung ohne Einbindung afrikanischer Gesellschaften',
          effect: 'Zerschneidung bestehender Kultur-, Sprach- und Handelsräume',
        },
        {
          id: 'ce-kol-4',
          cause: 'Äthiopischer Militärsieg bei Adua (1896)',
          effect: 'Äthiopien bewahrt vor 1914 als Ausnahme seine Unabhängigkeit',
        },
      ],
      explanation:
        'Die vier Paare zeigen, wie diplomatische Klauseln, Machtinteressen und lokale Gegenwehr die koloniale Landkarte Afrikas prägten.',
      sourceIds: ['src-kol-kongoakte', 'src-kol-dhm', 'src-kol-bpb'],
      xpReward: 30,
    },
    {
      id: 'kol-q-6',
      lessonId: 'kolonialismus-berliner-konferenz',
      type: 'image_choice',
      prompt:
        'Welchen Zustand zeigt diese farbkodierte Übersichtskarte Afrikas aus dem Jahr 1913?',
      imageSrc: 'images/koloniales-afrika-1913.webp',
      imageAlt:
        'Farblich gegliederte Karte Afrikas im Jahr 1913 mit großen europäischen Kolonialgebieten und nur wenigen hellgrau markierten unabhängigen Staaten',
      imageCaption:
        'Kolonialgebiete in Afrika 1913 (blau: Frankreich, rosa: Großbritannien, türkis: Deutsches Reich, gelb: Belgien, violett: Portugal, hellgrün: Italien, magenta: Spanien, hellgrau: unabhängig).',
      imageAttribution: {
        credit: 'Eric Gaba (Sting)',
        license: 'CC BY-SA 3.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Colonial_Africa_1913_map.svg',
      },
      options: [
        {
          id: 'a',
          text: 'Die weitgehende Aufteilung Afrikas unter europäischen Kolonialmächten — nur wenige Gebiete wie Äthiopien und Liberia blieben unabhängig.',
        },
        {
          id: 'b',
          text: 'Die Staatsgrenzen nach der großen Dekolonisierungswelle der 1960er Jahre.',
        },
        {
          id: 'c',
          text: 'Die Handelsrouten des mittelalterlichen Mali-Reiches ohne europäischen Einfluss.',
        },
        {
          id: 'd',
          text: 'Eine gemeinsame afrikanische Föderation unter Verwaltung des Völkerbundes.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Vor dem Ersten Weltkrieg standen rund 90 Prozent Afrikas unter europäischer Kolonialherrschaft; hellgrau markiert sind vor allem Äthiopien und Liberia (sowie damals kurzzeitig der Derwisch-Staat).',
      sourceIds: ['src-kol-bpb', 'src-kol-dhm'],
      xpReward: 20,
    },
    {
      id: 'kol-q-7',
      lessonId: 'kolonialismus-berliner-konferenz',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zur Berliner Konferenz.',
      segments: [
        'Reichskanzler ',
        ' lud 1884 nach Berlin ein; fast ganz Afrika war 1913 kolonisiert, mit Ausnahmen wie ',
        ' im Osten.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-bismarck' },
        { id: 'gap-2', correctChipId: 'chip-aethiopien' },
      ],
      chips: [
        { id: 'chip-bismarck', text: 'Otto von Bismarck' },
        { id: 'chip-aethiopien', text: 'Äthiopien' },
        { id: 'chip-metternich', text: 'Fürst Metternich' },
        { id: 'chip-algerien', text: 'Algerien' },
        { id: 'chip-madagaskar', text: 'Madagaskar' },
      ],
      explanation:
        'Otto von Bismarck eröffnete die Konferenz im November 1884 in Berlin. Äthiopien bewahrte durch seinen Sieg über Italien bei Adua (1896) seine Unabhängigkeit.',
      sourceIds: ['src-kol-dhm', 'src-kol-bpb'],
      xpReward: 20,
    },
    {
      id: 'kol-q-8',
      lessonId: 'kolonialismus-berliner-konferenz',
      type: 'two_bucket_sort',
      prompt: 'Trenne tatsächliche Inhalte der Kongoakte von historischen Mythen.',
      buckets: [
        { id: 'akte', label: 'In der Kongoakte geregelt' },
        { id: 'mythos', label: 'Nicht / falsch dargestellt' },
      ],
      items: [
        { id: 'kol-s1', text: 'Handelsfreiheit im Kongobecken', bucketId: 'akte' },
        { id: 'kol-s2', text: 'Effektive Okkupation an Küsten', bucketId: 'akte' },
        { id: 'kol-s3', text: 'Freie Schifffahrt auf Kongo und Niger', bucketId: 'akte' },
        { id: 'kol-s4', text: 'Gleichberechtigte Teilnahme Afrikas', bucketId: 'mythos' },
        { id: 'kol-s5', text: 'Sofortige Ziehung aller Inlandgrenzen', bucketId: 'mythos' },
      ],
      explanation:
        'Die Kongoakte regelte Handel, Schifffahrt und Küstenregeln. Afrikanische Staaten waren ausgeschlossen, und die meisten konkreten Grenzen im Landesinneren entstanden erst in Folgeverträgen bis 1914.',
      sourceIds: ['src-kol-kongoakte', 'src-kol-bpb'],
      xpReward: 20,
    },
    {
      id: 'kol-q-9',
      lessonId: 'kolonialismus-berliner-konferenz',
      type: 'pair_matching',
      prompt: 'Verbinde Begriff oder Staat mit seiner Rolle zwischen 1884 und 1914.',
      leftLabel: 'Begriff / Akteur',
      rightLabel: 'Einordnung',
      pairs: [
        { id: 'pm-kol-1', left: 'Kongoakte (1885)', right: 'Regeln zu Handel und Küstennahme' },
        { id: 'pm-kol-2', left: 'Leopold II.', right: 'Privatregime im Kongo-Freistaat' },
        { id: 'pm-kol-3', left: 'Liberia & Äthiopien', right: 'Weitgehend unabhängige Staaten 1913' },
        { id: 'pm-kol-4', left: 'Osmanisches Reich', right: 'Außereuropäischer Konferenzstaat' },
      ],
      explanation:
        'Die vier Paare fassen Vertragswerk, koloniale Herrschaftsform, die Ausnahmen auf der Karte von 1913 sowie den überraschend weiten Teilnehmerkreis (inkl. USA und Osmanischem Reich) zusammen.',
      sourceIds: ['src-kol-kongoakte', 'src-kol-dhm', 'src-kol-bpb'],
      xpReward: 25,
    },
  ],
};
