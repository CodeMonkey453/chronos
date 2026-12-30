import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Göbekli Tepe — Monumentalbauten am Beginn des Neolithikums.
 * Alle Jahresangaben v. Chr. sind negative Ganzzahlen; Jahr 0 existiert nicht.
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE).
 */
export const GOEBEKLI_TEPE_LESSON: Lesson = {
  id: 'goebekli-tepe',
  civilizationId: 'frueher_vorderer_orient',
  epochId: 'fruehgeschichte',
  themeId: 'aegypten',
  orderInCivilization: 1,
  title: 'Göbekli Tepe',
  subtitle: 'T-Pfeiler, Gemeinschaftsbauten und der Wandel im frühen Neolithikum',
  periodLabel: 'ca. 9600–8000 v. Chr.',
  estimatedMinutes: 8,
  imageSrc: 'images/goebekli-tepe-anlage.webp',
  imageAlt:
    'Ausgrabungsfläche von Göbekli Tepe in Südostanatolien mit modernen Schutzdächern, Steinmauern und monumentalen T-förmigen Kalksteinpfeilern',
  imageAttribution: {
    credit: 'Rolfcosar',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:G%C3%B6bekli_Tepe.jpg',
  },
  historicalFigure: {
    name: 'Steinmetzen und Jäger-Sammler-Gruppen von Taş Tepeler',
    role: 'Frühneolithische Bau- und Siedlungsgemeinschaften',
    eraLabel: 'ca. 9600–8000 v. Chr.',
  },
  sources: [
    {
      id: 'src-gt-schmidt',
      author: 'Klaus Schmidt',
      title: 'Sie bauten die ersten Tempel. Das rätselhafte Heiligtum der Steinzeitjäger',
      passage: 'Ausgrabungsbericht zu den Pfeilerkreisen (Anlagen A–D)',
      yearOrPeriod: '2006 (Neuauflage 2012)',
      note: 'Grundlegende Darstellung durch den langjährigen Grabungsleiter des Deutschen Archäologischen Instituts (DAI).',
    },
    {
      id: 'src-gt-clare',
      author: 'Lee Clare (Deutsches Archäologisches Institut)',
      title: 'Göbekli Tepe, Turkey. A brief summary of research at a new World Heritage Site (2015–2019)',
      passage: 'e-Forschungsberichte des DAI 2020, Fasz. 2',
      yearOrPeriod: '2020',
      note: 'Revidierte Interpretation: Wohn- und Nutzungsbauten neben den monumentalen Sondergebäuden; Zisternen und Regenwasserspeicherung.',
    },
    {
      id: 'src-gt-unesco',
      author: 'UNESCO World Heritage Centre',
      title: 'Göbekli Tepe (World Heritage List, Ref. 1572)',
      passage: 'Begründung der Einschreibung (Präkeramisches Neolithikum A/B)',
      yearOrPeriod: '2018',
      note: 'Offizielle UNESCO-Einordnung der archäologischen Stätte bei Şanlıurfa in der Südosttürkei.',
    },
    {
      id: 'src-gt-dietrich',
      author: 'Oliver Dietrich, Jens Notroff & Klaus Schmidt',
      title: 'Feasting, Social Complexity, and the Emergence of the Early Neolithic of Upper Mesopotamia',
      passage: 'Dokumentation zu Tierknochen, Steinbehältern und Gemeinschaftsfesten',
      yearOrPeriod: '2017',
      note: 'Analyse von Mahlsteinen, Tierresten und Hinweisen auf große Versammlungen.',
    },
  ],
  briefingCards: [
    {
      id: 'gt-card-1',
      title: 'Monumentale Kalksteinpfeiler vor der Keramik',
      yearLabel: 'ca. 9600 v. Chr.',
      body: 'Auf einem Kalksteinrücken nahe Şanlıurfa im Südosten der Türkei errichteten Menschengruppen um 9600 v. Chr. — im sogenannten Präkeramischen Neolithikum A — runde bis ovale Großbauten mit bis zu fünfeinhalb Meter hohen T-förmigen Pfeilern. Sie entstanden ohne Metallwerkzeuge, Töpferwaren oder domestizierte Zugtiere: Bearbeitet wurden sie mit Steinschlegeln und Feuersteingeräten. 2018 nahm die UNESCO die Fundstätte in die Welterbeliste auf.',
      keyTakeaway:
        'Göbekli Tepe zeigt, dass hoch organisierte Monumentalarchitektur bereits von Gemeinschaften ohne Metall und Keramik geschaffen wurde.',
      sourceIds: ['src-gt-unesco', 'src-gt-schmidt'],
    },
    {
      id: 'gt-card-2',
      title: 'Menschengestaltete Säulen und Tierreliefs',
      yearLabel: 'ca. 9600–8200 v. Chr.',
      body: 'Viele T-Pfeiler tragen fein herausgearbeitete Flach- und Hochreliefs wilder Tiere: Füchse, Wildschweine, Schlangen, Geier, Kraniche oder Raubkatzen. Auf mehreren zentralen Pfeilern deuten seitlich eingemeißelte Arme, Hände und Gürtel mit Lendenschurz darauf hin, dass die T-Form selbst eine stilisierte Menschengestalt verkörpert. Gesichtszüge fehlen bewusst.',
      keyTakeaway:
        'Die Reliefs zeigen vor allem Wildtiere und stilisierte Menschengestalten — Ausdruck einer komplexen Symbolwelt am Übergang zur Jungsteinzeit.',
      uncertainty: {
        summary: 'Die genaue Bedeutung der Tiere und Symbole ist unbekannt.',
        details:
          'Mangels Schriftquellen lässt sich nicht klären, ob die Reliefs Mythen, Ahnen, Schutzmächte, Jahreszeiten oder Gruppenzugehörigkeiten darstellten. Deutungen als Sternkarten oder exakte Kalendersysteme bleiben in der Fachforschung umstritten.',
        sourceIds: ['src-gt-schmidt', 'src-gt-clare'],
      },
      sourceIds: ['src-gt-schmidt', 'src-gt-clare'],
    },
    {
      id: 'gt-card-3',
      title: 'Vom „reinen Tempel“ zum Versammlungs- und Wohnort',
      yearLabel: 'Forschungswandel seit 2015',
      body: 'Nach Grabungsbeginn 1994 deutete Klaus Schmidt den Hügel als reinen, unbewohnten Kulthügel („erster Tempel der Menschheit“), zu dem nomadisierende Jäger-und-Sammler-Gruppen nur saisonal pilgerten. Neuere Ausgrabungen unter Leitung von Lee Clare (DAI) ab 2015 stellten dieses Bild teilweise infrage: Neben den monumentalen Sondergebäuden wurden rechteckige Wohn- und Wirtschaftsbauten, zahlreiche Mahlsteine, Feuersteinwerkzeuge und in den Fels geschlagene Wasserzisternen freigelegt.',
      keyTakeaway:
        'Die Forschung sieht Göbekli Tepe heute differenzierter als einen multifunktionalen Siedlungs-, Werkstatt- und Ritualort.',
      uncertainty: {
        summary: 'Ob die Anlagen absichtlich zugeschüttet wurden, ist heute umstritten.',
        details:
          'Lange galt eine bewusste rituelle Verfüllung der runden Pfeilerkreise als gesichert. Jüngere stratigrafische Untersuchungen ab 2015 sprechen hingegen teils dafür, dass Hangrutsche, Erosion und spätere Umbauphasen die Bauten nach und nach überdeckten.',
        sourceIds: ['src-gt-clare', 'src-gt-schmidt'],
      },
      sourceIds: ['src-gt-clare', 'src-gt-schmidt'],
    },
    {
      id: 'gt-card-4',
      title: 'Feste, Nahrung und der Übergang zur Sesshaftigkeit',
      yearLabel: 'ca. 9000–8000 v. Chr.',
      body: 'Tausende Mahl- und Reibsteine sowie gewaltige Steintröge mit Rückständen von Wildgetreide und große Mengen Wildtierknochen (vor allem Gazelle und Auerochse) deuten auf umfangreiche Gemeinschaftsfeste hin. Lange ging man davon aus, erst der Ackerbau habe große Bauprojekte ermöglicht. Göbekli Tepe kehrte diese Debatte um: Große Versammlungen und Bauarbeiten könnten ihrerseits Druck erzeugt haben, Nahrung planbarer zu beschaffen und früher zu siedeln.',
      keyTakeaway:
        'Göbekli Tepe gehört nicht als isoliertes Rätsel in die Vorgeschichte, sondern in ein regionales Netz mehrerer Taş-Tepeler-Fundplätze.',
      sourceIds: ['src-gt-dietrich', 'src-gt-clare'],
    },
  ],
  questions: [
    {
      id: 'gt-q-1',
      lessonId: 'goebekli-tepe',
      type: 'multiple_choice',
      prompt:
        'Warum korrigierte die Forschung seit 2015 die ältere Deutung von Göbekli Tepe als rein unbewohntes Heiligtum?',
      options: [
        {
          id: 'a',
          text: 'Weil neue Grabungen neben den Pfeilerkreisen rechteckige Wohn- und Wirtschaftsbauten, Werkzeuge und Wasserzisternen nachwiesen.',
        },
        {
          id: 'b',
          text: 'Weil dort beschriftete Tontafeln mit Steuerlisten aus der Bronzezeit entdeckt wurden.',
        },
        {
          id: 'c',
          text: 'Weil die Radiokarbonanalyse das Alter der Anlage in die Eisenzeit vordatierte.',
        },
        {
          id: 'd',
          text: 'Weil alle T-Pfeiler nachweislich aus Ägypten über den Nil transportiert wurden.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Unter Lee Clare (DAI) dokumentierte das Grabungsteam seit 2015 neben den monumentalen Sondergebäuden auch Wohnstrukturen, Reibsteine, Werkzeugabfall und Regenwasserzisternen. Göbekli Tepe wird daher heute nicht mehr als ausschließlich sakraler Ort ohne Alltag gesehen.',
      sourceIds: ['src-gt-clare', 'src-gt-schmidt'],
      xpReward: 20,
    },
    {
      id: 'gt-q-2',
      lessonId: 'goebekli-tepe',
      type: 'fact_or_myth',
      prompt: 'Prüfe diese häufig verbreitete Behauptung über Göbekli Tepe:',
      statement:
        'Es ist heute archäologisch eindeutig bewiesen, dass Göbekli Tepe ein völlig unbewohnter „erster Tempel“ war und sämtliche Steinkreise am Ende in einem einmaligen Ritual absichtlich zugeschüttet wurden.',
      isFact: false,
      explanation:
        'Mythos bzw. überholte Vereinfachung. Zwar vertrat Klaus Schmidt diese Hypothese nach 1994, doch neuere Befunde des DAI (Lee Clare ab 2015) zeigen Siedlungs- und Werkspuren sowie Hinweise auf Hangrutsche und mehrphasige Überdeckungen statt einer einzelnen rituellen Verfüllung.',
      uncertainty: {
        summary: 'Beide Teilfragen — Dauerbesiedlung und Verfüllungsmechanismus — bleiben Gegenstand aktiver Grabungsforschung.',
        sourceIds: ['src-gt-clare', 'src-gt-schmidt'],
      },
      sourceIds: ['src-gt-clare', 'src-gt-schmidt'],
      xpReward: 15,
    },
    {
      id: 'gt-q-3',
      lessonId: 'goebekli-tepe',
      type: 'timeline_order',
      prompt:
        'Bringe diese vier Stationen aus Geschichte und Erforschung Göbekli Tepes in die richtige zeitliche Reihenfolge.',
      items: [
        {
          id: 'tl-gt-unesco',
          label: 'Aufnahme von Göbekli Tepe in die UNESCO-Welterbeliste',
          year: 2018,
          yearLabel: '2018 n. Chr.',
        },
        {
          id: 'tl-gt-start',
          label: 'Älteste datierte Pfeilerkreise (Präkeramisches Neolithikum A)',
          year: -9600,
          yearLabel: 'ca. 9600 v. Chr.',
        },
        {
          id: 'tl-gt-dai',
          label: 'Beginn der systematischen Ausgrabungen durch Klaus Schmidt',
          year: 1994,
          yearLabel: '1994/1995 n. Chr.',
        },
        {
          id: 'tl-gt-end',
          label: 'Allmähliches Ende der großen T-Pfeiler-Anlagen',
          year: -8000,
          yearLabel: 'ca. 8000 v. Chr.',
        },
      ],
      correctOrderIds: ['tl-gt-start', 'tl-gt-end', 'tl-gt-dai', 'tl-gt-unesco'],
      explanation:
        'Die ältesten Kreise entstanden um 9600 v. Chr. und liefen um 8000 v. Chr. aus. Die modernen Ausgrabungen unter Klaus Schmidt begannen 1994/1995; 2018 folgte der UNESCO-Welterbestatus.',
      uncertainty: {
        summary: 'Die frühneolithischen Daten beruhen auf C-14-Spannen.',
        sourceIds: ['src-gt-unesco', 'src-gt-clare'],
      },
      sourceIds: ['src-gt-unesco', 'src-gt-schmidt', 'src-gt-clare'],
      xpReward: 25,
    },
    {
      id: 'gt-q-4',
      lessonId: 'goebekli-tepe',
      type: 'year_slider',
      prompt:
        'In welchem Jahr wurde Göbekli Tepe in die Liste des UNESCO-Welterbes aufgenommen?',
      minYear: 1990,
      maxYear: 2025,
      correctYear: 2018,
      exactTolerance: 2,
      partialTolerance: 8,
      step: 1,
      explanation:
        'Im Juli 2018 nahm das UNESCO-Welterbekomitee Göbekli Tepe (Referenz 1572) in die Welterbeliste auf — rund 24 Jahre nach Beginn der systematischen Ausgrabungen.',
      sourceIds: ['src-gt-unesco'],
      xpReward: 25,
    },
    {
      id: 'gt-q-5',
      lessonId: 'goebekli-tepe',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-gt-1',
          cause: 'Errichtung mehrerer Meter hoher Pfeiler ohne Metallwerkzeuge',
          effect: 'Hoher Arbeitsaufwand spricht für überregionale Kooperation',
        },
        {
          id: 'ce-gt-2',
          cause: 'Fehlende Schriftüberlieferung aus dem 10. Jahrtausend v. Chr.',
          effect: 'Sinn der Tierreliefs lässt sich nicht eindeutig bestimmen',
        },
        {
          id: 'ce-gt-3',
          cause: 'Fund zahlreicher Mahlsteine und großer Steintröge',
          effect: 'Hinweis auf gemeinsame Verarbeitung von Wildgetreide und Festmähler',
        },
        {
          id: 'ce-gt-4',
          cause: 'Nachweis von Zisternen und Wohnhäusern ab 2015',
          effect: 'Abschied von der These eines völlig menschenleeren Kulthügels',
        },
      ],
      explanation:
        'Bauaufwand, Quellenmangel, Ernährungsfunde und jüngere Siedlungsbefunde erklären zusammen, warum Göbekli Tepe heute so vielschichtig beurteilt wird.',
      sourceIds: ['src-gt-clare', 'src-gt-dietrich', 'src-gt-schmidt'],
      xpReward: 30,
    },
    {
      id: 'gt-q-6',
      lessonId: 'goebekli-tepe',
      type: 'image_choice',
      prompt:
        'Welches Merkmal zeigt dieser T-förmige Kalksteinpfeiler (Pfeiler 27, Anlage C) in Göbekli Tepe besonders deutlich?',
      imageSrc: 'images/goebekli-tepe-relief.webp',
      imageAlt:
        'T-förmiger Kalksteinpfeiler in einer runden Steinmauer in Göbekli Tepe mit einem plastisch herausgearbeiteten Raubtier-Hochrelief auf der Schmalseite',
      imageCaption: 'Pfeiler 27 in Anlage C von Göbekli Tepe (Südosttürkei).',
      imageAttribution: {
        credit: 'Kerimove',
        license: 'CC0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:G%C3%B6bekli_Tepe_Enclosure_C_Pillar_27_relief.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Ein aus dem vollen Stein gemeißeltes Hochrelief eines Raubtiers ohne Metallspuren.',
        },
        {
          id: 'b',
          text: 'Einen eingemeißelten Keilschriftvertrag über Kupferlieferungen.',
        },
        {
          id: 'c',
          text: 'Eiserne Klammern aus römischer Zeit zur Stabilisierung der Mauer.',
        },
        {
          id: 'd',
          text: 'Eine glasierte Keramikverkleidung aus dem Neuen Reich Ägyptens.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Pfeiler 27 in Anlage C ist bekannt für das plastisch aus dem massiven Kalkstein gearbeitete Relief eines nach unten kletternden Raubtiers. Es entstand im Präkeramischen Neolithikum — Jahrtausende vor Keilschrift und Eisenverarbeitung.',
      sourceIds: ['src-gt-schmidt', 'src-gt-unesco'],
      xpReward: 20,
    },
    {
      id: 'gt-q-7',
      lessonId: 'goebekli-tepe',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zur zeitlichen und baulichen Einordnung.',
      segments: [
        'Die ältesten Kreise von Göbekli Tepe entstanden im ',
        ' Neolithikum nahe dem heutigen ',
        ' in Südostanatolien.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-ppn' },
        { id: 'gap-2', correctChipId: 'chip-urfa' },
      ],
      chips: [
        { id: 'chip-ppn', text: 'präkeramischen' },
        { id: 'chip-urfa', text: 'Şanlıurfa' },
        { id: 'chip-bronze', text: 'bronzezeitlichen' },
        { id: 'chip-theben', text: 'Theben' },
        { id: 'chip-mykene', text: 'Mykene' },
      ],
      explanation:
        'Göbekli Tepe liegt nahe Şanlıurfa (Südosttürkei) und datiert in das Präkeramische Neolithikum (PPNA/PPNB) — also vor dem Aufkommen gebrannter Tongefäße.',
      sourceIds: ['src-gt-unesco', 'src-gt-clare'],
      xpReward: 20,
    },
    {
      id: 'gt-q-8',
      lessonId: 'goebekli-tepe',
      type: 'two_bucket_sort',
      prompt: 'Trenne belegte Befunde von offenen Deutungen zu Göbekli Tepe.',
      buckets: [
        { id: 'befund', label: 'Archäologischer Befund' },
        { id: 'hypothese', label: 'Offene Deutung' },
      ],
      items: [
        { id: 'gt-s1', text: 'T-Pfeiler mit Reliefs aus Kalkstein', bucketId: 'befund' },
        { id: 'gt-s2', text: 'In den Fels geschlagene Zisternen', bucketId: 'befund' },
        { id: 'gt-s3', text: 'UNESCO-Welterbestatus seit 2018', bucketId: 'befund' },
        { id: 'gt-s4', text: 'Anlagen dienten als exakte Sternkarte', bucketId: 'hypothese' },
        { id: 'gt-s5', text: 'Alle Kreise wurden rituell zugeschüttet', bucketId: 'hypothese' },
      ],
      explanation:
        'Architektur, Zisternen und moderne UNESCO-Anerkennung sind klar belegt. Astronomische Sternkarten-Theorien und eine durchweg bewusste Verfüllung aller Anlagen sind in der Forschung umstritten.',
      sourceIds: ['src-gt-clare', 'src-gt-unesco'],
      xpReward: 20,
    },
    {
      id: 'gt-q-9',
      lessonId: 'goebekli-tepe',
      type: 'pair_matching',
      prompt: 'Verbinde jeden Begriff aus dem Thema Göbekli Tepe mit seiner Bedeutung.',
      leftLabel: 'Begriff / Person',
      rightLabel: 'Einordnung',
      pairs: [
        { id: 'pm-gt-1', left: 'Klaus Schmidt', right: 'Grabungsleiter ab 1994/1995' },
        { id: 'pm-gt-2', left: 'Lee Clare', right: 'Neubewertung als Wohn- und Ritualort' },
        { id: 'pm-gt-3', left: 'Pfeiler 27', right: 'Kalkstein-Hochrelief in Anlage C' },
        { id: 'pm-gt-4', left: 'Taş Tepeler', right: 'Regionales Netz früher Fundplätze' },
      ],
      explanation:
        'Die vier Zuordnungen fassen Forschungsgeschichte (Schmidt und Clare), das Relief in Anlage C sowie den regionalen Verbund frühneolithischer Stätten zusammen.',
      sourceIds: ['src-gt-schmidt', 'src-gt-clare'],
      xpReward: 25,
    },
  ],
};
