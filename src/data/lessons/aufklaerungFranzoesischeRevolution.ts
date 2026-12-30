import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Aufklärung und Französische Revolution (1789–1799).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE).
 */
export const AUFKLAERUNG_FRANZOESISCHE_REVOLUTION_LESSON: Lesson = {
  id: 'aufklaerung-franzoesische-revolution',
  civilizationId: 'revolution_aufklaerung',
  epochId: 'jh19',
  themeId: 'neuzeit',
  orderInCivilization: 1,
  title: 'Französische Revolution',
  subtitle: 'Aufklärung, Menschenrechte 1789 und die Radikalisierung bis 1799',
  periodLabel: '1789–1799',
  estimatedMinutes: 8,
  imageSrc: 'images/bastille-sturm-1789.webp',
  imageAlt:
    'Aquarell von Jean-Pierre Houël (1789): Sturm auf die Festung Bastille in Paris am 14. Juli 1789 mit Rauchwolken, Bewaffneten und Festnahme des Gouverneurs',
  imageAttribution: {
    credit: 'Jean-Pierre Houël (1789)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Prise_de_la_Bastille.jpg',
  },
  historicalFigure: {
    name: 'Abgeordnete der Nationalversammlung und Olympe de Gouges',
    role: 'Verfassungs- und Menschenrechtsdebatte in Paris',
    eraLabel: '1789–1794',
  },
  sources: [
    {
      id: 'src-frrev-ddhc',
      author: 'Französische Verfassunggebende Nationalversammlung',
      title: "Déclaration des droits de l'homme et du citoyen",
      passage: 'Präambel und Artikel 1–17 (26. August 1789)',
      yearOrPeriod: '1789',
      note: 'Grundlegendes Dokument für Volkssouveränität, Rechtsgleichheit und Gewaltenteilung.',
    },
    {
      id: 'src-frrev-gouges',
      author: 'Olympe de Gouges',
      title: 'Déclaration des droits de la femme et de la citoyenne',
      passage: 'Artikel 1–17 und Nachwort (September 1791)',
      yearOrPeriod: '1791',
      note: 'Kritisierte den Ausschluss der Frauen aus den Bürgerrechten von 1789; De Gouges wurde 1793 guillotiniert.',
    },
    {
      id: 'src-frrev-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb)',
      title: 'Die Französische Revolution 1789–1799',
      passage: 'Von den Generalständen bis zum Staatsstreich Napoleons',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Einordnung der Phasen, der Menschenrechts-Widersprüche und der Schreckensherrschaft (Terreur).',
    },
    {
      id: 'src-frrev-dhm',
      author: 'Deutsches Historisches Museum (LeMO)',
      title: 'Auswirkungen der Französischen Revolution in Europa',
      passage: 'Ideen von 1789, Revolutionskriege und Mythenkritik',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Analysiert den Sturz des Ancien Régime und spätere Legenden wie den angeblichen „Brioche“-Satz.',
    },
  ],
  briefingCards: [
    {
      id: 'frrev-card-1',
      title: 'Finanzkrise, Aufklärung und der 14. Juli 1789',
      yearLabel: 'Mai–Juli 1789',
      body: 'Teure Kriege (etwa die Unterstützung der USA), Steuerprivilegien von Adel und Klerus sowie Missernten stürzten Frankreichs Monarchie in eine tiefe Krise. Im Juni 1789 erklärte sich der Dritte Stand zur Nationalversammlung. Am 14. Juli erstürmten Pariser Bürger auf der Suche nach Schießpulver die Festung Bastille — ein Symbol königlicher Willkür, obwohl darin tatsächlich nur noch sieben Gefangene einsaßen.',
      keyTakeaway:
        'Der Sturm auf die Bastille war vor allem ein symbolischer Auftakt: Entscheidend war die Suche nach Pulver und die Auflehnung gegen die Monarchie.',
      uncertainty: {
        summary: 'Marie-Antoinettes angeblicher Satz „Dann sollen sie doch Kuchen essen“ ist nicht belegt.',
        details:
          'Eine ähnliche Anekdote über „Brioche“ steht bereits um 1765 in Jean-Jacques Rousseaus „Bekenntnissen“ — als Marie-Antoinette noch ein Kind in Wien war. Es gibt keinen zeitgenössischen Beleg, dass sie den Satz je aussprach.',
        sourceIds: ['src-frrev-dhm', 'src-frrev-bpb'],
      },
      sourceIds: ['src-frrev-bpb', 'src-frrev-dhm'],
    },
    {
      id: 'frrev-card-2',
      title: 'Die Erklärung der Menschen- und Bürgerrechte (1789)',
      yearLabel: '26. August 1789',
      body: 'Nach der Abschaffung feudaler Vorrechte verabschiedete die Nationalversammlung am 26. August 1789 die „Erklärung der Menschen- und Bürgerrechte“ in 17 Artikeln. Inspiriert von der Aufklärung und den US-Verfassungstexten verankerte sie Freiheit, Rechtsgleichheit, Volkssouveränität (Art. 3), Meinungsfreiheit (Art. 11) und Gewaltenteilung (Art. 16).',
      keyTakeaway:
        'Mit dem 26. August 1789 wurden universale Grundrechte erstmals zum zentralen Programm eines großen europäischen Staates.',
      sourceIds: ['src-frrev-ddhc', 'src-frrev-bpb'],
    },
    {
      id: 'frrev-card-3',
      title: 'Grenzen der Gleichheit: Olympe de Gouges (1791)',
      yearLabel: '1791',
      body: 'Die Revolution sprach von „Menschen und Bürgern“ — in der politischen Praxis blieben jedoch Frauen, ärmere Nicht-Steuerzahler („Passivbürger“) und lange auch Versklavte in den Kolonien ausgeschlossen. 1791 antwortete die Schriftstellerin Olympe de Gouges mit ihrer „Erklärung der Rechte der Frau und Bürgerin“ und forderte gleiche politische Rechte. 1793 wurde sie im Zuge der Radikalisierung hingerichtet.',
      keyTakeaway:
        'Die revolutionäre Forderung nach Gleichheit erzeugte sofort heftige Debatten darüber, wer überhaupt als vollwertiges Mitglied der Gesellschaft galt.',
      sourceIds: ['src-frrev-gouges', 'src-frrev-bpb'],
    },
    {
      id: 'frrev-card-4',
      title: 'Republik, „Terreur“ und das Ende 1799',
      yearLabel: '1792–1799',
      body: 'Äußere Kriege, innere Aufstände und wirtschaftliche Not trieben die Revolution rasch voran: 1792 wurde die Republik ausgerufen, im Januar 1793 König Ludwig XVI. hingerichtet. Unter dem Wohlfahrtsausschuss um Maximilien Robespierre folgte die „Schreckensherrschaft“ (Terreur, 1793/94) mit Zehntausenden Verhaftungen und Guillotine-Hinrichtungen. 1799 beendete Napoleon Bonaparte die instabile Republik durch einen Staatsstreich.',
      keyTakeaway:
        'Die Französische Revolution brachte zugleich moderne Grundrechte und die Erfahrung massiver politischer Gewalt hervor.',
      uncertainty: {
        summary: 'Die genaue Opferzahl der „Terreur“ hängt stark von der Abgrenzung ab.',
        details:
          'Historiker zählen rund 16.594 offiziell durch Revolutionstribunale verhängte Todesurteile; rechnet man jedoch Hinrichtungen ohne ordentlichen Prozess, Tote in Haft und Opfer im Bürgerkrieg der Vendée hinzu, liegen Schätzungen weitaus höher.',
        sourceIds: ['src-frrev-bpb', 'src-frrev-dhm'],
      },
      sourceIds: ['src-frrev-bpb', 'src-frrev-dhm'],
    },
  ],
  questions: [
    {
      id: 'frrev-q-1',
      lessonId: 'aufklaerung-franzoesische-revolution',
      type: 'multiple_choice',
      prompt:
        'Warum gilt der Sturm auf die Bastille am 14. Juli 1789 als vor allem symbolischer Durchbruch?',
      options: [
        {
          id: 'a',
          text: 'Weil darin nur noch sieben Gefangene saßen, die Festung aber als Machtsymbol der Monarchie stand und Pulver dort vermutet wurde.',
        },
        {
          id: 'b',
          text: 'Weil die Bastille der persönliche Regierungssitz von Napoleon Bonaparte war.',
        },
        {
          id: 'c',
          text: 'Weil dort unmittelbar die Verfassung von 1848 unterzeichnet wurde.',
        },
        {
          id: 'd',
          text: 'Weil sämtliche Abgeordnete des Dritten Standes in der Bastille gefangen lagen.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Militärisch ging es den Pariser Aufständischen vor allem um Schießpulver; befreit wurden tatsächlich nur sieben Insassen. Dennoch traf der Fall der mittelalterlichen Zitadelle die Autorität des Königs ins Mark.',
      sourceIds: ['src-frrev-bpb', 'src-frrev-dhm'],
      xpReward: 20,
    },
    {
      id: 'frrev-q-2',
      lessonId: 'aufklaerung-franzoesische-revolution',
      type: 'fact_or_myth',
      prompt: 'Prüfe diese Aussage zur Gleichberechtigung in der Französischen Revolution:',
      statement:
        'Olympe de Gouges verfasste 1791 eine eigene „Erklärung der Rechte der Frau und Bürgerin“, weil Frauen von den politischen Bürgerrechten der Erklärung von 1789 ausgeschlossen blieben.',
      isFact: true,
      explanation:
        'Richtig. Mit ihrem 1791 veröffentlichten Entwurf legte Olympe de Gouges den Widerspruch zwischen dem universalen Gleichheitsanspruch der Revolution und dem Ausschluss von Frauen offen.',
      sourceIds: ['src-frrev-gouges', 'src-frrev-bpb'],
      xpReward: 15,
    },
    {
      id: 'frrev-q-3',
      lessonId: 'aufklaerung-franzoesische-revolution',
      type: 'timeline_order',
      prompt:
        'Bringe vier Wendepunkte der Französischen Revolution in die richtige Reihenfolge.',
      items: [
        {
          id: 'tl-fr-napoleon',
          label: 'Staatsstreich Napoleon Bonapartes',
          year: 1799,
          yearLabel: 'Nov. 1799',
        },
        {
          id: 'tl-fr-bastille',
          label: 'Sturm auf die Bastille in Paris',
          year: 1789,
          yearLabel: 'Juli 1789',
        },
        {
          id: 'tl-fr-terreur',
          label: 'Hinrichtung König Ludwigs XVI. und Beginn der Terreur',
          year: 1793,
          yearLabel: '1793',
        },
        {
          id: 'tl-fr-gouges',
          label: 'Olympe de Gouges veröffentlicht die Frauenrechte',
          year: 1791,
          yearLabel: '1791',
        },
      ],
      correctOrderIds: [
        'tl-fr-bastille',
        'tl-fr-gouges',
        'tl-fr-terreur',
        'tl-fr-napoleon',
      ],
      explanation:
        '1789 begann die Revolution mit dem Bastille-Sturm; 1791 folgte De Gouges’ Schrift. 1793 eskalierte die Lage mit der Hinrichtung des Königs und der Terreur; 1799 übernahm Napoleon per Staatsstreich.',
      sourceIds: ['src-frrev-ddhc', 'src-frrev-gouges', 'src-frrev-bpb'],
      xpReward: 25,
    },
    {
      id: 'frrev-q-4',
      lessonId: 'aufklaerung-franzoesische-revolution',
      type: 'year_slider',
      prompt:
        'In welchem Jahr beendete Napoleon Bonaparte durch einen Staatsstreich die Phase des Direktoriums und der Revolution?',
      minYear: 1785,
      maxYear: 1815,
      correctYear: 1799,
      exactTolerance: 2,
      partialTolerance: 6,
      step: 1,
      explanation:
        'Mit dem Staatsstreich vom 18./19. Brumaire VIII (9./10. November 1799) übernahm Napoleon als Erster Konsul die Macht in Frankreich.',
      sourceIds: ['src-frrev-bpb'],
      xpReward: 25,
    },
    {
      id: 'frrev-q-5',
      lessonId: 'aufklaerung-franzoesische-revolution',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-fr-1',
          cause: 'Steuerprivilegien von Adel und Klerus bei drohendem Staatsbankrott',
          effect: 'Einberufung der Generalstände 1789 und politischer Umsturz',
        },
        {
          id: 'ce-fr-2',
          cause: 'Abschaffung feudaler Vorrechte im August 1789',
          effect: 'Erklärung der Menschen- und Bürgerrechte (26. August 1789)',
        },
        {
          id: 'ce-fr-3',
          cause: 'Ausschluss von Frauen aus den aktiven Bürgerrechten',
          effect: 'Olympe de Gouges’ Gegenentwurf von 1791',
        },
        {
          id: 'ce-fr-4',
          cause: 'Krieg von außen und wirtschaftliche Not ab 1792/93',
          effect: 'Radikalisierung und Schreckensherrschaft des Wohlfahrtsausschusses',
        },
      ],
      explanation:
        'Die vier Paare verbinden soziale und finanzielle Ursachen mit Verfassungsbeschlüssen, Emanzipationskritik und späterer Radikalisierung.',
      sourceIds: ['src-frrev-ddhc', 'src-frrev-gouges', 'src-frrev-bpb'],
      xpReward: 30,
    },
    {
      id: 'frrev-q-6',
      lessonId: 'aufklaerung-franzoesische-revolution',
      type: 'image_choice',
      prompt:
        'Welches historische Dokument ist auf dieser berühmten Gemäldetafel im Musée Carnavalet (Paris) dargestellt?',
      imageSrc: 'images/menschenrechte-1789.webp',
      imageAlt:
        'Allegorisches Gemälde von 1789: Zwei Steintafeln mit goldenem Text der Déclaration des droits de l’homme et du citoyen, gekrönt vom Auge der Vorsehung und flankiert von zwei Frauengestalten',
      imageCaption: 'Zugeschr. Jean-Jacques-François Le Barbier, Musée Carnavalet, Paris (1789).',
      imageAttribution: {
        credit: 'Zugeschr. Jean-Jacques-François Le Barbier (1789)',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Die Erklärung der Menschen- und Bürgerrechte vom August 1789 (17 Artikel in Anlehnung an Gesetzestafeln).',
        },
        {
          id: 'b',
          text: 'Die Schlussakte des Wiener Kongresses von 1815.',
        },
        {
          id: 'c',
          text: 'Die Verfassung des Deutschen Reiches von 1871.',
        },
        {
          id: 'd',
          text: 'Ein Edikt König Ludwigs XIV. zur Stärkung des Absolutismus.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Überschrift „DÉCLARATION DES DROITS DE L’HOMME ET DU CITOYEN“ nennt den Beschluss der Nationalversammlung vom 20.–26. August 1789. Die Form erinnert bewusst an antike Gesetzestafeln; die gebrochene Kette links symbolisiert das Ende der Unterdrückung.',
      sourceIds: ['src-frrev-ddhc'],
      xpReward: 20,
    },
    {
      id: 'frrev-q-7',
      lessonId: 'aufklaerung-franzoesische-revolution',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zur Verfassungsidee und Radikalisierung.',
      segments: [
        'Die Erklärung von 1789 betonte die ',
        '; während der Schreckensherrschaft 1793/94 stand der Wohlfahrtsausschuss unter ',
        '.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-volkssouv' },
        { id: 'gap-2', correctChipId: 'chip-robespierre' },
      ],
      chips: [
        { id: 'chip-volkssouv', text: 'Volkssouveränität' },
        { id: 'chip-robespierre', text: 'Maximilien Robespierre' },
        { id: 'chip-absolut', text: 'Erbmonarchie' },
        { id: 'chip-bismarck', text: 'Otto von Bismarck' },
        { id: 'chip-metternich', text: 'Klemens von Metternich' },
      ],
      explanation:
        'Artikel 3 der Erklärung verankerte die Volkssouveränität (alle Macht geht von der Nation aus). 1793/94 prägte Maximilien Robespierre die Politik des Wohlfahrtsausschusses in der Terreur.',
      sourceIds: ['src-frrev-ddhc', 'src-frrev-bpb'],
      xpReward: 20,
    },
    {
      id: 'frrev-q-8',
      lessonId: 'aufklaerung-franzoesische-revolution',
      type: 'two_bucket_sort',
      prompt: 'Trenne belegte Fakten von verbreiteten Mythen zur Französischen Revolution.',
      buckets: [
        { id: 'fakt', label: 'Historisch belegt' },
        { id: 'mythos', label: 'Mythos / ungesichert' },
      ],
      items: [
        { id: 'fr-s1', text: 'Sieben Gefangene beim Bastille-Sturm', bucketId: 'fakt' },
        { id: 'fr-s2', text: '17 Artikel der Menschenrechtserklärung 1789', bucketId: 'fakt' },
        { id: 'fr-s3', text: 'Frauenrechtsschrift von Olympe de Gouges', bucketId: 'fakt' },
        { id: 'fr-s4', text: '„Sollen sie Kuchen essen“ von Marie-Antoinette', bucketId: 'mythos' },
        { id: 'fr-s5', text: 'Sofortiges Frauenwahlrecht ab 1789', bucketId: 'mythos' },
      ],
      explanation:
        'Gefangenenzahl, 17 Artikel und De Gouges’ Entwurf sind direkt belegt. Der berühmte „Kuchen“-Satz ist unbelegt, und Frauen blieben 1789 politisch ausgeschlossen.',
      sourceIds: ['src-frrev-dhm', 'src-frrev-ddhc', 'src-frrev-gouges'],
      xpReward: 20,
    },
    {
      id: 'frrev-q-9',
      lessonId: 'aufklaerung-franzoesische-revolution',
      type: 'pair_matching',
      prompt: 'Verbinde Akteur oder Begriff mit der passenden Beschreibung.',
      leftLabel: 'Begriff / Person',
      rightLabel: 'Bedeutung',
      pairs: [
        { id: 'pm-fr-1', left: 'Bastille (14. Juli 1789)', right: 'Symbolischer Auftakt in Paris' },
        { id: 'pm-fr-2', left: 'Artikel 16 (1789)', right: 'Forderung nach Gewaltenteilung' },
        { id: 'pm-fr-3', left: 'Olympe de Gouges', right: 'Frauenrechte-Erklärung 1791' },
        { id: 'pm-fr-4', left: 'Terreur (1793/94)', right: 'Phase der Schreckensherrschaft' },
      ],
      explanation:
        'Die vier Zuordnungen markieren Auftakt, Verfassungsprinzip, Gleichheitskritik und Gewalteskalation zwischen 1789 und 1794.',
      sourceIds: ['src-frrev-ddhc', 'src-frrev-gouges', 'src-frrev-bpb'],
      xpReward: 25,
    },
  ],
};
