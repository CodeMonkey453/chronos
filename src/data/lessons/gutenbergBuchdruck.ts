import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Gutenberg und die Medienrevolution des Buchdrucks mit beweglichen Lettern.
 */
export const GUTENBERG_BUCHDRUCK_LESSON: Lesson = {
  id: 'gutenberg-buchdruck',
  civilizationId: 'renaissance_buchdruck',
  epochId: 'fruehe_neuzeit',
  themeId: 'neuzeit',
  orderInCivilization: 1,
  title: 'Gutenberg und der Buchdruck',
  subtitle: 'Bewegliche Lettern, Werkstattökonomie und Wissensverbreitung',
  periodLabel: 'ca. 1450–1568 n. Chr.',
  estimatedMinutes: 7,
  historicalFigure: {
    name: 'Johannes Gutenberg',
    role: 'Goldschmied, Erfinder und Drucker',
    eraLabel: 'ca. 1397/1400–1468 n. Chr.',
  },
  imageSrc: 'images/gutenberg-bibel.webp',
  imageAlt:
    'Aufgeschlagenes Exemplar der 42-zeiligen Gutenberg-Bibel (Lenox Copy) mit zweispaltigem Drucksatz und von Hand kolorierten Initialen',
  imageAttribution: {
    credit: 'NYC Wanderer (Kevin Eng)',
    license: 'CC BY-SA 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Gutenberg_Bible,_Lenox_Copy,_New_York_Public_Library,_2009._Pic_01.jpg',
  },
  sources: [
    {
      id: 'src-gutenberg-piccolomini',
      author: 'Enea Silvio Piccolomini (später Papst Pius II.)',
      title: 'Brief an Kardinal Juan de Carvajal',
      passage: 'Wiener Neustadt, 12. März 1455',
      yearOrPeriod: '1455 n. Chr.',
      note: 'Frühestes bekanntes Augenzeugenzeugnis zur 42-zeiligen Bibel nach Vorführung gedruckter Bögen auf der Frankfurter Messe im Herbst 1454; berichtet vom Hörensagen über 158 bzw. 180 Exemplare.',
    },
    {
      id: 'src-gutenberg-helmasperger',
      author: 'Ulrich Helmasperger (Notar)',
      title: 'Helmasperger-Notariatsinstrument',
      passage: 'Mainz, 6. November 1455',
      yearOrPeriod: '1455 n. Chr.',
      note: 'Gerichts- und Notarsurkunde im Finanzstreit zwischen Geldgeber Johann Fust und Johannes Gutenberg über Darlehen für das „Werk der Bücher“.',
    },
    {
      id: 'src-gutenberg-amman',
      author: 'Jost Amman (Verse: Hans Sachs)',
      title: 'Eygentliche Beschreibung aller Stände auff Erden (Ständebuch)',
      passage: 'Blatt „Der Buchdrucker“, Frankfurt am Main',
      yearOrPeriod: '1568 n. Chr.',
      note: 'Über ein Jahrhundert nach Gutenbergs Bibel erschienener Holzschnitt; dokumentiert anschaulich Arbeitsteilung, Setzkästen, Druckerballen und Spindelpresse einer frühneuzeitlichen Offizin.',
    },
  ],
  briefingCards: [
    {
      id: 'gutenberg-card-1',
      audioSrc: 'audio/card-gutenberg-card-1.mp3',
      title: 'Vom Goldschmied zum Systemerfinder',
      yearLabel: 'ca. 1397/1400–1450 n. Chr.',
      body: 'Johannes Gensfleisch, genannt Gutenberg, entstammte einer Mainzer Patrizierfamilie und nutzte metallurgisches Handwerkswissen für ein neues Produktionsverfahren. In Straßburg und später in Mainz entwickelte er kein einzelnes Gerät, sondern ein abgestimmtes Gesamtsystem: ein verstellbares Handgießinstrument für identisch hohe Metalllettern, eine geeignete Legierung aus Blei, Zinn und Antimon, fetthaltige Druckfarbe auf Ölbasis und eine angepasste Holzspindelpresse.',
      keyTakeaway:
        'Gutenbergs Durchbruch in Europa lag im kombinierten, seriell nutzbaren Drucksystem — nicht nur in einer einzelnen Idee.',
      uncertainty: {
        summary: 'Gutenbergs genaues Geburtsjahr ist nicht urkundlich überliefert — und bewegliche Lettern waren weltweit nicht völlig neu.',
        details:
          'Die Forschung schätzt Gutenbergs Geburt meist zwischen 1394 und 1404 (häufig „um 1397“ oder „um 1400“). Zudem wurden bewegliche Lettern bereits Jahrhunderte früher in Ostasien eingesetzt (etwa im 11. Jh. aus Keramik durch Bi Sheng in China und im 13. Jh. aus Metall in Korea). Ein direkter Technologietransfer nach Mainz ist bislang nicht belegt.',
        sourceIds: ['src-gutenberg-helmasperger'],
      },
      sourceIds: ['src-gutenberg-helmasperger'],
    },
    {
      id: 'gutenberg-card-2',
      audioSrc: 'audio/card-gutenberg-card-2.mp3',
      title: 'Die 42-zeilige Bibel und die Messe von Frankfurt',
      yearLabel: '1454/1455 n. Chr.',
      body: 'Gutenberg zielte auf ein Buch, das an Eleganz mit kostbaren Handschriften konkurrieren konnte. Die 42-zeilige Bibel (B42) setzte er zweispaltig in einer gleichmäßigen gotischen Buchschrift (Textura); freie Felder blieben für Rubrizierung und farbige Initialen, die weiterhin von Hand eingefügt wurden. Im Herbst 1454 wurden gedruckte Bögen in Frankfurt gezeigt; im März 1455 lobte Enea Silvio Piccolomini in einem Brief die außergewöhnliche Klarheit der Schrift.',
      keyTakeaway:
        'Frühe Drucke imitierten zunächst das Aussehen von Handschriften und kombinierten mechanischen Satz mit Handarbeit.',
      uncertainty: {
        summary: 'Die ursprüngliche Gesamtauflage von rund 180 Exemplaren ist nur als Näherungswert belegt.',
        details:
          'Piccolomini berichtete am 12. März 1455 ausdrücklich vom Hörensagen, es seien „158 Exemplare“ fertiggestellt, manche sprächen jedoch von „180“. Die Forschung geht heute meist von etwa 180 Exemplaren (überwiegend Papier, ein kleinerer Teil Pergament) aus. Rund 49 Exemplare sind ganz oder fragmentarisch erhalten, davon etwa 21 vollständig.',
        sourceIds: ['src-gutenberg-piccolomini'],
      },
      sourceIds: ['src-gutenberg-piccolomini'],
    },
    {
      id: 'gutenberg-card-3',
      audioSrc: 'audio/card-gutenberg-card-3.mp3',
      title: 'Kapitalbedarf und der Rechtsstreit mit Johann Fust',
      yearLabel: '6. November 1455',
      body: 'Der Bau von Pressen, der Typenguss und vor allem die riesigen Mengen Papier und Pergament verschlangen enormes Kapital. Gutenberg lieh sich daher hohe Geldsummen vom Mainzer Geldgeber Johann Fust. Als die Bibeln gerade fertiggestellt wurden, klagte Fust auf Rückzahlung von Kapital und Zinsen. Das Helmasperger-Notariatsinstrument vom 6. November 1455 protokolliert diese Auseinandersetzung, infolgedessen Fust wesentliche Teile der Werkstatt und Produktion übernahm und sie mit Peter Schöffer fortführte.',
      keyTakeaway:
        'Technischer Erfolg bedeutete nicht automatisch wirtschaftlichen Gewinn: Der frühe Buchdruck war ein kapitalintensives Risiko.',
      uncertainty: {
        summary: 'Das Helmasperger-Instrument lässt einzelne Folgen der Übernahme offen.',
        details:
          'Obwohl die Urkunde die wichtigste zeitgenössische Rechtsquelle zur Erfindung des Buchdrucks ist, dokumentiert sie nur einen Teilabschnitt des Verfahrens (Fusts Eid). Wie exakt Bestände, Geräte und Schulden danach zwischen Gutenberg, Fust und Schöffer aufgeteilt wurden, muss die Forschung aus Indizien rekonstruieren.',
        sourceIds: ['src-gutenberg-helmasperger'],
      },
      sourceIds: ['src-gutenberg-helmasperger'],
    },
    {
      id: 'gutenberg-card-4',
      audioSrc: 'audio/card-gutenberg-card-4.mp3',
      title: 'Arbeitsteilung in der Druckwerkstatt und Folgen',
      yearLabel: 'ab ca. 1460 / 1568 n. Chr.',
      body: 'Innerhalb weniger Jahrzehnte verbreiteten sich Druckereien über den Rhein, Italien, Frankreich und ganz Europa. Im Gegensatz zur Einzelabschrift im Skriptorium entstand ein arbeitsteiliger Betrieb: Setzer fügten Typen aus Setzkästen zu Druckformen zusammen, Drucker schwärzten die Form mit ledernen Druckerballen ein und zogen den Pressbengel der Spindelpresse herab. Die Verbreitung identischer Texte erleichterte Humanismus, Naturforschung, Flugschriftenkultur und spätere Reformation — ebenso aber neue Formen obrigkeitlicher Zensur.',
      keyTakeaway:
        'Der Buchdruck standardisierte Texte und senkte Vervielfältigungskosten drastisch, verstärkte zugleich aber auch Kontrolle und Zensur.',
      uncertainty: {
        summary: 'Bekannte Werkstattbilder wie Jost Ammans Holzschnitt entstanden über 100 Jahre nach Gutenberg.',
        details:
          'Amman zeichnete seine Buchdruckerwerkstatt erst für das Frankfurter Ständebuch von 1568. Sie zeigt ein bereits ausgereiftes, größeres Gewerbe des 16. Jahrhunderts — nicht die konkrete Mainzer Werkstatt Gutenbergs um 1455 im Detail.',
        sourceIds: ['src-gutenberg-amman'],
      },
      sourceIds: ['src-gutenberg-amman'],
    },
  ],
  questions: [
    {
      id: 'gutenberg-q-1',
      lessonId: 'gutenberg-buchdruck',
      type: 'multiple_choice',
      prompt:
        'Was belegt das Helmasperger-Notariatsinstrument vom 6. November 1455 unmittelbar?',
      options: [
        {
          id: 'a',
          text: 'Den finanziellen Rechtsstreit zwischen Geldgeber Johann Fust und Johannes Gutenberg über Darlehen für das gemeinsame Druckprojekt.',
        },
        {
          id: 'b',
          text: 'Die Verleihung eines weltweiten kaiserlichen Patents an Gutenberg auf Lebenszeit.',
        },
        {
          id: 'c',
          text: 'Die genaue Auflagenhöhe von exakt 1.800 verkauften Papierexemplaren der Gutenberg-Bibel.',
        },
        {
          id: 'd',
          text: 'Den vollständigen Nachweis von Gutenbergs Geburt im Jahr 1397.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Notarsurkunde von Ulrich Helmasperger hält den Darlehensstreit zwischen Johann Fust und Gutenberg fest. Sie zeigt eindrücklich den hohen Kapitalbedarf des frühen Buchdrucks und belegt den Verlust eines Großteils des Projekts für Gutenberg.',
      sourceIds: ['src-gutenberg-helmasperger'],
      xpReward: 20,
    },
    {
      id: 'gutenberg-q-2',
      lessonId: 'gutenberg-buchdruck',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zur Technikgeschichte des Druckens:',
      statement:
        'In Ostasien wurden bewegliche Lettern — zunächst aus Keramik in China (11. Jh.) und später aus Metall in Korea (13. Jh.) — bereits Jahrhunderte vor Johannes Gutenberg verwendet.',
      isFact: true,
      explanation:
        'Richtig. Bewegliche Lettern waren keine erstmalige Erfindung des 15. Jahrhunderts in Europa. Gutenbergs bahnbrechende Leistung war das für die lateinische Alphabetschrift optimierte Gesamtsystem aus Handgießinstrument, Legierung, Ölfarbe und Spindelpresse.',
      sourceIds: ['src-gutenberg-helmasperger'],
      xpReward: 15,
    },
    {
      id: 'gutenberg-q-3',
      lessonId: 'gutenberg-buchdruck',
      type: 'timeline_order',
      prompt:
        'Sortiere diese vier Quellen und Ereignisse der Druckgeschichte chronologisch.',
      items: [
        {
          id: 'tl-gut-tod',
          label: 'Tod Johannes Gutenbergs in Mainz',
          year: 1468,
          yearLabel: '1468 n. Chr.',
        },
        {
          id: 'tl-gut-amman',
          label: 'Jost Ammans Ständebuch („Der Buchdrucker“)',
          year: 1568,
          yearLabel: '1568 n. Chr.',
        },
        {
          id: 'tl-gut-messe',
          label: 'Vorführung gedruckter Bibelbögen in Frankfurt (Herbst)',
          year: 1454,
          yearLabel: '1454 n. Chr.',
        },
        {
          id: 'tl-gut-helmasperger',
          label: 'Helmasperger-Notariatsinstrument (November)',
          year: 1455,
          yearLabel: '1455 n. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-gut-messe',
        'tl-gut-helmasperger',
        'tl-gut-tod',
        'tl-gut-amman',
      ],
      explanation:
        'Im Herbst 1454 sah man die ersten Druckbögen in Frankfurt (bezeugt im Brief vom März 1455). Am 6. November 1455 entstand das Helmasperger-Instrument. Gutenberg starb 1468, und über ein Jahrhundert später zeichnete Jost Amman 1568 die frühneuzeitliche Druckwerkstatt.',
      sourceIds: [
        'src-gutenberg-piccolomini',
        'src-gutenberg-helmasperger',
        'src-gutenberg-amman',
      ],
      xpReward: 25,
    },
    {
      id: 'gutenberg-q-4',
      lessonId: 'gutenberg-buchdruck',
      type: 'year_slider',
      prompt:
        'In welchem Jahr entstanden sowohl Piccolominis Brief über die Gutenberg-Bibel (März) als auch das Helmasperger-Notariatsinstrument (November)?',
      minYear: 1420,
      maxYear: 1500,
      correctYear: 1455,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        'Beide Schlüsseldokumente datieren in das Jahr 1455 n. Chr.: Piccolominis Brief vom 12. März beschreibt den Eindruck der 42-zeiligen Bibel, das Helmasperger-Instrument vom 6. November den Rechtsstreit zwischen Fust und Gutenberg.',
      sourceIds: ['src-gutenberg-piccolomini', 'src-gutenberg-helmasperger'],
      xpReward: 25,
    },
    {
      id: 'gutenberg-q-5',
      lessonId: 'gutenberg-buchdruck',
      type: 'cause_effect',
      prompt: 'Verbinde jede Ursache mit der passenden Folge im frühen Buchdruck.',
      pairs: [
        {
          id: 'ce-gut-1',
          cause: 'Verwendung identisch hoher Metalllettern aus dem Handgießinstrument',
          effect: 'Gleichmäßiges Schriftbild und schnelle Wiederverwendung des Satzes',
        },
        {
          id: 'ce-gut-2',
          cause: 'Enorme Kosten für Papier, Pergament, Metall und Werkstattbetrieb',
          effect: 'Abhängigkeit von Geldgebern wie Fust und wirtschaftlicher Druck auf Gutenberg',
        },
        {
          id: 'ce-gut-3',
          cause: 'Wettbewerb mit kostbaren illuminierten Handschriften',
          effect: 'Nachahmung der Textura-Schrift und manuelles Einfügen farbiger Initialen',
        },
        {
          id: 'ce-gut-4',
          cause: 'Serielle Herstellung identischer Texte in deutlich höherer Auflage',
          effect: 'Rasche Verbreitung von Wissen, Debatten und Flugschriften — sowie neue Zensur',
        },
      ],
      explanation:
        'Technik, Finanzierung, Buchgestaltung und gesellschaftliche Wirkung bedingten einander beim Übergang von der Handschriften- zur Druckkultur.',
      sourceIds: [
        'src-gutenberg-piccolomini',
        'src-gutenberg-helmasperger',
        'src-gutenberg-amman',
      ],
      xpReward: 30,
    },
    {
      id: 'gutenberg-q-6',
      lessonId: 'gutenberg-buchdruck',
      type: 'image_choice',
      prompt:
        'Welches typische Merkmal der frühen Gutenberg-Bibel (ca. 1454/1455) lässt sich an diesem aufgeschlagenen Exemplar erkennen?',
      imageSrc: 'images/gutenberg-bibel.webp',
      imageAlt:
        'Aufgeschlagenes Exemplar der Gutenberg-Bibel mit zwei Textspalten, Goldschnitt und nachträglich rot und blau gemalten Initialen',
      imageCaption: 'Gutenberg-Bibel (Lenox Copy, New York Public Library)',
      imageAttribution: {
        credit: 'NYC Wanderer (Kevin Eng)',
        license: 'CC BY-SA 2.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Gutenberg_Bible,_Lenox_Copy,_New_York_Public_Library,_2009._Pic_01.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Die Verbindung von mechanischem, zweispaltigem Drucksatz mit nachträglich von Hand eingefügten farbigen Initialen und Rubrizierungen.',
        },
        {
          id: 'b',
          text: 'Ein vollständig einspaltiger Farbfotodruck ohne jeden handschriftlichen Schmuck.',
        },
        {
          id: 'c',
          text: 'Eine reine Handschrift auf Papyrus ohne Einsatz einer Druckpresse.',
        },
        {
          id: 'd',
          text: 'Moderne serifenlose Typografie, wie sie erst im 20. Jahrhundert entstand.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Gutenberg-Bibel orientierte sich bewusst an prachtvollen Handschriften: Der schwarze Fließtext in zwei Spalten wurde gedruckt, während farbige Überschriften (Rubrizierungen) und verzierte Initialen in Rot und Blau weiterhin von Hand nachgetragen wurden.',
      uncertainty: {
        summary: 'Die Zahl der ursprünglich gedruckten Exemplare ist nicht exakt gesichert.',
        details:
          'Ausgehend von Piccolominis Brief (158 bzw. 180 Exemplare) schätzt die Forschung etwa 180 Exemplare, von denen heute rund 49 bekannt sind (etwa 21 vollständig).',
        sourceIds: ['src-gutenberg-piccolomini'],
      },
      sourceIds: ['src-gutenberg-piccolomini'],
      xpReward: 20,
    },
    {
      id: 'gutenberg-q-7',
      lessonId: 'gutenberg-buchdruck',
      type: 'image_choice',
      prompt:
        'Welche Arbeitsorganisation dokumentiert Jost Ammans Holzschnitt „Der Buchdrucker“ aus dem Jahr 1568?',
      imageSrc: 'images/druckerpresse-holzschnitt.webp',
      imageAlt:
        'Schwarz-Weiß-Holzschnitt von Jost Amman (1568): Hinten zwei Setzer an Setzkästen, vorne Drucker mit Druckerballen und Abheben eines Bogens neben einer Spindelpresse',
      imageCaption: 'Jost Amman, „Der Buchdrucker“ (Ständebuch, Frankfurt am Main 1568)',
      imageAttribution: {
        credit: 'Jost Amman',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Buchdrucker-1568.png',
      },
      options: [
        {
          id: 'a',
          text: 'Arbeitsteilung zwischen Setzern an schrägen Setzkästen (hinten) sowie Druckern mit Druckerballen, Rahmen und hölzerner Spindelpresse (vorne).',
        },
        {
          id: 'b',
          text: 'Ein einzelner Mönch, der allein mit Gänsefeder ein Buch aus dem Gedächtnis abschreibt.',
        },
        {
          id: 'c',
          text: 'Eine dampfgetriebene Rotationspresse aus Gusseisen.',
        },
        {
          id: 'd',
          text: 'Das ausschließliche Ritzen von Texten in feuchte Tontafeln.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Holzschnitt zeigt präzise die frühneuzeitliche Werkstattorganisation: Im Hintergrund entnehmen zwei Setzer einzelne Lettern aus Setzkästen, während vorne ein Geselle die Druckform mit Druckerballen einfärbt und ein zweiter einen frisch bedruckten Bogen vom Rahmen abhebt.',
      uncertainty: {
        summary: 'Der Holzschnitt stammt erst aus dem Jahr 1568 — über ein Jahrhundert nach Gutenbergs Bibel.',
        details:
          'Er belegt den etablierten Arbeitsablauf einer Offizin des 16. Jahrhunderts, erlaubt aber keinen unmittelbaren Rückschluss auf jedes technische Detail in Gutenbergs Mainzer Werkstatt um 1455.',
        sourceIds: ['src-gutenberg-amman'],
      },
      sourceIds: ['src-gutenberg-amman'],
      xpReward: 20,
    },
    {
      id: 'gutenberg-q-8',
      lessonId: 'gutenberg-buchdruck',
      type: 'quote_detective',
      prompt: 'Über welches Druckwerk urteilte der spätere Papst Pius II. im März 1455 so begeistert?',
      quote:
        'Die Schrift war überaus sauber und fehlerfrei … Euer Hochwürden könnten sie ganz ohne Mühe und ohne Brille lesen.',
      quoteContext: 'Enea Silvio Piccolomini an Kardinal Carvajal, 12. März 1455 (sinngemäß)',
      options: [
        { id: 'a', text: 'Lagen von Gutenbergs 42-zeiliger Bibel' },
        { id: 'b', text: 'Eine Ausgabe der Schedelschen Weltchronik (1493)' },
        { id: 'c', text: 'Ein Wittenberger Druck von Luthers 95 Thesen (1522)' },
        { id: 'd', text: 'Die Erstausgabe von Waldseemüllers Weltkarte (1507)' },
      ],
      correctOptionId: 'a',
      explanation:
        'Am 12. März 1455 berichtete Enea Silvio Piccolomini aus Wiener Neustadt an Kardinal Juan de Carvajal über gedruckte Lagen einer lateinischen Bibel — der früheste sicher datierte Bericht zur Mainzer 42-zeiligen Bibel.',
      sourceIds: ['src-gutenberg-piccolomini'],
      xpReward: 20,
    },
  ],
};
