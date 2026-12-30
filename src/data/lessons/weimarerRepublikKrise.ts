import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Weimarer Republik — Aufbruch, Krisen und Scheitern der ersten deutschen Demokratie.
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE).
 */
export const WEIMARER_REPUBLIK_KRISE_LESSON: Lesson = {
  id: 'weimarer-republik-krise',
  civilizationId: 'weimarer_republik',
  epochId: 'jh20',
  themeId: 'moderne',
  orderInCivilization: 1,
  title: 'Weimarer Republik',
  subtitle: 'Demokratischer Aufbruch, Hyperinflation 1923 und Weltwirtschaftskrise',
  periodLabel: '1918–1933',
  estimatedMinutes: 8,
  imageSrc: 'images/weimar-waermehalle-1930.webp',
  imageAlt:
    'Schwarz-Weiß-Fotografie aus Berlin-Neukölln (Januar 1931): Drei bedürftige Menschen sitzen in einer Wärmehalle an einem Tisch mit Suppentopf und Tellern',
  imageAttribution: {
    credit: 'Deutsches Bundesarchiv (Bild 102-11020)',
    license: 'CC BY-SA 3.0 de',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-11020,_Berlin-Neuk%C3%B6lln,_Mittagessen_in_einer_W%C3%A4rmehalle.jpg',
  },
  historicalFigure: {
    name: 'Berliner Bürgerinnen und Bürger zwischen Verfassung und Wirtschaftskrise',
    role: 'Erste parlamentarische Demokratie Deutschlands',
    eraLabel: '1918–1933',
  },
  sources: [
    {
      id: 'src-wei-wrv',
      author: 'Verfassunggebende Deutsche Nationalversammlung',
      title: 'Die Verfassung des Deutschen Reichs (Weimarer Reichsverfassung)',
      passage: 'Art. 22 (Wahlrecht inkl. Frauen), Art. 48 (Notverordnungen), Art. 109 (Grundrechte)',
      yearOrPeriod: '11. August 1919',
      note: 'Erste demokratische Gesamtverfassung Deutschlands mit parlamentarischem System und Frauenwahlrecht.',
    },
    {
      id: 'src-wei-dhm',
      author: 'Deutsches Historisches Museum (LeMO)',
      title: 'Die Weimarer Republik 1918–1933',
      passage: 'Dossier zu Novemberrevolution, Hyperinflation 1923, Präsidialkabinetten und Massenarbeitslosigkeit',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Differenzierte Übersicht zu Krisen, Stabilisierung (1924–1929) und strukturellen Belastungen.',
    },
    {
      id: 'src-wei-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb)',
      title: 'Mythos „Demokratie ohne Demokraten“ und Ende von Weimar',
      passage: 'Zur Forschungsdebatte über die Ursachen des Scheiterns 1933',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Betont das Zusammenspiel aus Weltwirtschaftskrise, Elitenverhalten, politischer Gewalt und Notverordnungen.',
    },
  ],
  briefingCards: [
    {
      id: 'wei-card-1',
      title: 'Aufbruch 1918/1919: Verfassung und Frauenwahlrecht',
      yearLabel: '1918–1919',
      body: 'Nach der militärischen Niederlage im Ersten Weltkrieg und dem Ende der Monarchie im November 1918 wählten Deutsche am 19. Januar 1919 eine Nationalversammlung in Weimar. Erstmals auf Reichsebene durften auch Frauen aktiv und passiv wählen. Die am 11. August 1919 verabschiedete Reichsverfassung verankerte parlamentarische Demokratie, Verhältniswahlrecht und einen breiten Katalog von Grundrechten.',
      keyTakeaway:
        'Weimar war nicht nur Krisengeschichte, sondern ein weitreichender demokratischer und sozialpolitischer Aufbruch.',
      sourceIds: ['src-wei-wrv', 'src-wei-dhm'],
    },
    {
      id: 'wei-card-2',
      title: 'Ruhrbesetzung und Hyperinflation 1923',
      yearLabel: '1923',
      body: 'Schon die frühen Jahre waren von Putschversuchen, politischen Morden und Reparationskonflikten belastet. Als französische und belgische Truppen im Januar 1923 wegen ausbleibender Lieferungen das Ruhrgebiet besetzten, rief die Reichsregierung zum „passiven Widerstand“ auf und finanzierte Streiks über die Notenpresse. Die Papiermark verlor bis November 1923 nahezu jeden Wert — ein US-Dollar entsprach offiziell rund 4,2 Billionen Mark, bevor die Rentenmark die Währung stabilisierte.',
      keyTakeaway:
        'Die Hyperinflation von 1923 traf vor allem Geldsparer und Rentner tief und untergrub dauerhaft das Vertrauen in den Staat.',
      sourceIds: ['src-wei-dhm', 'src-wei-bpb'],
    },
    {
      id: 'wei-card-3',
      title: 'Weltwirtschaftskrise und Massennot ab 1929',
      yearLabel: '1929–1932',
      body: 'Auf eine relative Stabilisierungsphase (1924–1929) folgte der New Yorker Börsencrash vom Oktober 1929. Kurzfristige Auslandskredite wurden abgezogen, Exporte brachen ein und Millionen Menschen verloren ihre Arbeit. Im Februar 1932 zählten die Arbeitsämter offiziell über sechs Millionen Erwerbslose — eine tiefe soziale Erschütterung, sichtbar in Suppenküchen und Wärmehallen.',
      keyTakeaway:
        'Erst die globale Wirtschaftskrise katapultierte radikale Gegner der Republik aus der Randstellung zur Massenbewegung.',
      uncertainty: {
        summary: 'Die reale Arbeitslosigkeit lag höher als die amtlich registrierte Zahl.',
        details:
          'Historiker weisen darauf hin, dass neben rund sechs Millionen registrierten Arbeitslosen (Anfang 1932) viele sogenannte „unsichtbare“ Arbeitslose — etwa Frauen oder Ausgesteuerte ohne Anspruch auf Unterstützung — nicht in der Statistik erschienen.',
        sourceIds: ['src-wei-dhm'],
      },
      sourceIds: ['src-wei-dhm', 'src-wei-bpb'],
    },
    {
      id: 'wei-card-4',
      title: 'Warum scheiterte Weimar 1933?',
      yearLabel: '1930–1933',
      body: 'Ab März 1930 regierten Reichskanzler zunehmend als „Präsidialkabinette“ ohne stabile Parlamentsmehrheit — gestützt auf das Notverordnungsrecht des Reichspräsidenten Paul von Hindenburg nach Artikel 48 der Verfassung. Damit verlor der Reichstag schrittweise seine Kontrollfunktion. Am 30. Januar 1933 wurde Adolf Hitler nicht infolge eines Wahlsiegs mit absoluter Mehrheit, sondern durch ein Bündnis konservativer Eliten mit Hindenburg zum Reichskanzler ernannt.',
      keyTakeaway:
        'Weimar scheiterte nicht allein an einem einzelnen Verfassungsparagrafen, sondern am Zusammenwirken von Wirtschaftskrise, Machtverzicht des Parlaments und antidemokratischen Eliten.',
      uncertainty: {
        summary: 'Das Schlagwort „Demokratie ohne Demokraten“ gilt heute als zu pauschal.',
        details:
          'Die Forschung betont, dass bis 1929 Millionen Bürgerinnen und Bürger, Parteien der „Weimarer Koalition“ und der Föderalismus die Republik aktiv trugen — das Scheitern 1933 war also kein unvermeidliches Schicksal.',
        sourceIds: ['src-wei-bpb', 'src-wei-wrv'],
      },
      sourceIds: ['src-wei-bpb', 'src-wei-wrv'],
    },
  ],
  questions: [
    {
      id: 'wei-q-1',
      lessonId: 'weimarer-republik-krise',
      type: 'multiple_choice',
      prompt:
        'Welche Bedeutung hatte Artikel 48 der Weimarer Reichsverfassung ab 1930 für das Ende der parlamentarischen Demokratie?',
      options: [
        {
          id: 'a',
          text: 'Er erlaubte dem Reichspräsidenten Notverordnungen ohne Parlamentsgesetz und ermöglichte damit Präsidialkabinette am Reichstag vorbei.',
        },
        {
          id: 'b',
          text: 'Er verbot sämtliche demokratischen Parteien unmittelbar nach der Wahl 1919.',
        },
        {
          id: 'c',
          text: 'Er führte das Frauenwahlrecht als Übergangslösung für nur vier Jahre ein.',
        },
        {
          id: 'd',
          text: 'Er ersetzte die Papiermark im Herbst 1923 automatisch durch die Rentenmark.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Eigentlich für Ausnahmezustände gedacht, diente Artikel 48 ab 1930 Reichspräsident Paul von Hindenburg dazu, Gesetze per Notverordnung an einer fehlenden Reichstagsmehrheit vorbei durchzusetzen — eine zentrale Schwächung der parlamentarischen Kontrolle.',
      sourceIds: ['src-wei-wrv', 'src-wei-dhm'],
      xpReward: 20,
    },
    {
      id: 'wei-q-2',
      lessonId: 'weimarer-republik-krise',
      type: 'fact_or_myth',
      prompt: 'Prüfe diese Aussage zum Beginn der Weimarer Republik:',
      statement:
        'Bei den Wahlen zur Deutschen Nationalversammlung am 19. Januar 1919 durften Frauen in Deutschland erstmals auf Reichsebene sowohl wählen als auch gewählt werden.',
      isFact: true,
      explanation:
        'Richtig. Nach dem Beschluss vom November 1918 und der Verankerung in Artikel 22 der Weimarer Reichsverfassung (1919) erhielten Frauen erstmals das allgemeine aktive und passive Wahlrecht auf Reichsebene.',
      sourceIds: ['src-wei-wrv', 'src-wei-dhm'],
      xpReward: 15,
    },
    {
      id: 'wei-q-3',
      lessonId: 'weimarer-republik-krise',
      type: 'timeline_order',
      prompt:
        'Ordne vier Stationen der Weimarer Republik vom frühesten zum spätesten Ereignis.',
      items: [
        {
          id: 'tl-wei-crash',
          label: 'Beginn der Weltwirtschaftskrise (Börsencrash New York)',
          year: 1929,
          yearLabel: 'Okt. 1929',
        },
        {
          id: 'tl-wei-1933',
          label: 'Ernennung Adolf Hitlers zum Reichskanzler',
          year: 1933,
          yearLabel: 'Jan. 1933',
        },
        {
          id: 'tl-wei-wrv',
          label: 'Verabschiedung der Weimarer Reichsverfassung',
          year: 1919,
          yearLabel: 'Aug. 1919',
        },
        {
          id: 'tl-wei-infl',
          label: 'Höhepunkt der Hyperinflation und Einführung der Rentenmark',
          year: 1923,
          yearLabel: 'Nov. 1923',
        },
      ],
      correctOrderIds: [
        'tl-wei-wrv',
        'tl-wei-infl',
        'tl-wei-crash',
        'tl-wei-1933',
      ],
      explanation:
        'Auf die Reichsverfassung (August 1919) folgten die Hyperinflation (1923), die Weltwirtschaftskrise (ab Oktober 1929) und am 30. Januar 1933 die Ernennung Hitlers zum Reichskanzler.',
      sourceIds: ['src-wei-wrv', 'src-wei-dhm'],
      xpReward: 25,
    },
    {
      id: 'wei-q-4',
      lessonId: 'weimarer-republik-krise',
      type: 'year_slider',
      prompt:
        'In welchem Jahr erlebte Deutschland die Ruhrbesetzung, die Hyperinflation und die Einführung der Rentenmark?',
      minYear: 1914,
      maxYear: 1935,
      correctYear: 1923,
      exactTolerance: 1,
      partialTolerance: 4,
      step: 1,
      explanation:
        '1923 gilt als das große Krisenjahr der frühen Republik: Im Januar besetzten französische und belgische Truppen das Ruhrgebiet, bis November eskalierte die Hyperinflation, bevor die Rentenmark die Währung stabilisierte.',
      sourceIds: ['src-wei-dhm'],
      xpReward: 25,
    },
    {
      id: 'wei-q-5',
      lessonId: 'weimarer-republik-krise',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-wei-1',
          cause: 'Finanzierung des „passiven Widerstands“ an der Ruhr über die Notenpresse',
          effect: 'Rasanter Verfall der Papiermark bis zur Hyperinflation',
        },
        {
          id: 'ce-wei-2',
          cause: 'Abzug amerikanischer Kredite nach dem Börsencrash 1929',
          effect: 'Firmenpleiten und über sechs Millionen gemeldete Arbeitslose',
        },
        {
          id: 'ce-wei-3',
          cause: 'Wahlrecht für Frauen bei der Nationalversammlung 1919',
          effect: 'Erste weibliche Abgeordnete auf Reichsebene in Deutschland',
        },
        {
          id: 'ce-wei-4',
          cause: 'Wiederholter Einsatz von Notverordnungen nach Artikel 48',
          effect: 'Schrittweise Ausschaltung des gewählten Reichstags',
        },
      ],
      explanation:
        'Die vier Paare verbinden Geldpolitik, globale Finanzkrise, demokratischen Fortschritt und Verfassungspraxis der Jahre 1919 bis 1933.',
      sourceIds: ['src-wei-wrv', 'src-wei-dhm', 'src-wei-bpb'],
      xpReward: 30,
    },
    {
      id: 'wei-q-6',
      lessonId: 'weimarer-republik-krise',
      type: 'image_choice',
      prompt:
        'Wofür steht diese Originalbanknote aus Berlin vom 25. Juli 1923?',
      imageSrc: 'images/weimar-banknote-1923.webp',
      imageAlt:
        'Deutsche Reichsbanknote über „Fünfzig Millionen Mark“, ausgestellt in Berlin am 25. Juli 1923, auf beigefarbenem Papier mit rotem Unterdruck',
      imageCaption: 'Reichsbanknote über 50 Millionen Mark, Berlin, 25. Juli 1923.',
      imageAttribution: {
        credit: 'KEBman',
        license: 'CC0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:F%C3%BCnfzig_Millionen_Mark_1923.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Für die fortschreitende Hyperinflation des Jahres 1923, in der Notenwerte bis in die Billionen gedruckt wurden.',
        },
        {
          id: 'b',
          text: 'Für die stabile Währung nach Einführung der Deutschen Mark im Jahr 1948.',
        },
        {
          id: 'c',
          text: 'Für eine Gedenkmünze zur Reichsgründung 1871 ohne Geldwert.',
        },
        {
          id: 'd',
          text: 'Für einen Entwurf der ersten gemeinsamen europäischen Währung.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Im Sommer 1923 entwertete sich die Papiermark wöchentlich, bald sogar täglich: Nach Millionen-Scheinen wie diesem vom Juli folgten im Herbst 1923 Billionen-Banknoten.',
      sourceIds: ['src-wei-dhm'],
      xpReward: 20,
    },
    {
      id: 'wei-q-7',
      lessonId: 'weimarer-republik-krise',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zur Krisenzeit von 1923 bis 1933.',
      segments: [
        'Ende 1923 beendete die ',
        ' die Hyperinflation; ab 1930 unterhöhlten Notverordnungen nach Artikel ',
        ' den Reichstag.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-rentenmark' },
        { id: 'gap-2', correctChipId: 'chip-48' },
      ],
      chips: [
        { id: 'chip-rentenmark', text: 'Rentenmark' },
        { id: 'chip-48', text: '48' },
        { id: 'chip-goldmark', text: 'Reichsmark 1948' },
        { id: 'chip-109', text: '109' },
        { id: 'chip-22', text: '22' },
      ],
      explanation:
        'Die Rentenmark stabilisierte Ende 1923 die Währung (im Tausch 1 Billion Papiermark = 1 Rentenmark). Artikel 48 ermöglichte dem Reichspräsidenten ab 1930 das Regieren per Notverordnung.',
      sourceIds: ['src-wei-wrv', 'src-wei-dhm'],
      xpReward: 20,
    },
    {
      id: 'wei-q-8',
      lessonId: 'weimarer-republik-krise',
      type: 'two_bucket_sort',
      prompt: 'Ordne jedes Ereignis dem richtigen Krisenjahr zu.',
      buckets: [
        { id: 'k1923', label: 'Krise 1923' },
        { id: 'k1930', label: 'Krise 1929–1933' },
      ],
      items: [
        { id: 'wei-s1', text: 'Ruhrbesetzung und „passiver Widerstand“', bucketId: 'k1923' },
        { id: 'wei-s2', text: '50-Millionen-Mark-Banknote und Rentenmark', bucketId: 'k1923' },
        { id: 'wei-s3', text: 'Über 6 Mio. gemeldete Arbeitslose (1932)', bucketId: 'k1930' },
        { id: 'wei-s4', text: 'Präsidialkabinette per Artikel 48', bucketId: 'k1930' },
        { id: 'wei-s5', text: 'Wärmehalle in Neukölln (Januar 1931)', bucketId: 'k1930' },
      ],
      explanation:
        'Die Hyperinflation war 1923 eine akute Nachkriegs- und Reparationskrise. Ab 1929 traf hingegen die globale Deflations- und Massenarbeitslosigkeitskrise auf eine politisch erschöpfte Republik.',
      sourceIds: ['src-wei-dhm', 'src-wei-bpb'],
      xpReward: 20,
    },
    {
      id: 'wei-q-9',
      lessonId: 'weimarer-republik-krise',
      type: 'pair_matching',
      prompt: 'Verbinde Verfassungsbegriff oder Ereignis mit seiner Bedeutung.',
      leftLabel: 'Begriff / Datum',
      rightLabel: 'Bedeutung',
      pairs: [
        { id: 'pm-wei-1', left: '19. Januar 1919', right: 'Erstes Reichswahlrecht für Frauen' },
        { id: 'pm-wei-2', left: 'Artikel 48', right: 'Notverordnungen des Präsidenten' },
        { id: 'pm-wei-3', left: 'Rentenmark (1923)', right: 'Ende der Hyperinflation' },
        { id: 'pm-wei-4', left: '30. Januar 1933', right: 'Ernennung Hitlers zum Kanzler' },
      ],
      explanation:
        'Die vier Zuordnungen markieren die wesentlichen Zäsuren zwischen demokratischem Beginn 1919, Währungsschnitt 1923 und Machtübergabe 1933.',
      sourceIds: ['src-wei-wrv', 'src-wei-dhm', 'src-wei-bpb'],
      xpReward: 25,
    },
  ],
};
