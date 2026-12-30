import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Wiener Kongress und 1848 (1814–1849).
 */
export const WIENER_KONGRESS_1848_LESSON: Lesson = {
  id: 'wiener-kongress-1848',
  civilizationId: 'europa_1815_1848',
  epochId: 'jh19',
  themeId: 'neuzeit',
  orderInCivilization: 1,
  title: 'Wiener Kongress und 1848',
  subtitle: 'Restauration, europäische Ordnung und die gescheiterte Märzrevolution',
  periodLabel: '1814–1849',
  estimatedMinutes: 7,
  historicalFigure: {
    name: 'Klemens von Metternich',
    role: 'Österreichischer Außenminister und Staatskanzler',
    eraLabel: '1773–1859',
  },
  imageSrc: 'images/wiener-kongress-1815.webp',
  imageAlt:
    'Kupferstich nach Jean-Baptiste Isabey: Versammelte europäische Diplomaten und Gesandte beraten um einen runden Tisch auf dem Wiener Kongress',
  imageAttribution: {
    credit: 'Jean-Baptiste Isabey (Kupferstich nach Zeichnung, 1819)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wiener_Kongress.jpg',
  },
  sources: [
    {
      id: 'src-wk-akte',
      author: 'Großmächte des Wiener Kongresses',
      title: 'Wiener Kongressakte (Acte final du Congrès de Vienne) und Deutsche Bundesakte',
      passage: '8. und 9. Juni 1815',
      yearOrPeriod: '1815',
      note: 'Völkerrechtliches Grunddokument der europäischen Nachkriegsordnung nach Napoleon und Gründungsurkunde des Deutschen Bundes.',
    },
    {
      id: 'src-wk-karlsbad',
      author: 'Bundestag des Deutschen Bundes',
      title: 'Karlsbader Beschlüsse',
      passage: 'Universitäts-, Presse- und Untersuchungsgesetze vom 20. September 1819',
      yearOrPeriod: '1819',
      note: 'Zensur- und Überwachungsmaßnahmen gegen liberale und nationale Bewegungen im Deutschen Bund.',
    },
    {
      id: 'src-wk-paulskirche',
      author: 'Frankfurter Nationalversammlung',
      title: 'Verfassung des Deutschen Reiches (Paulskirchenverfassung)',
      passage: 'Abschnitt VI (Grundrechte des deutschen Volkes) und Gesamttext',
      yearOrPeriod: '28. März 1849',
      note: 'Erster gesamtdeutscher Verfassungsentwurf mit Grundrechtskatalog; politisch nicht in Kraft getreten, aber prägend für spätere deutsche Verfassungen.',
    },
  ],
  briefingCards: [
    {
      id: 'wk-card-1',
      audioSrc: 'audio/card-wk-card-1.mp3',
      title: 'Neuordnung Europas auf dem Wiener Kongress',
      yearLabel: '1814–1815',
      body: 'Nach dem Sturz Napoleons ordneten die fünf Großmächte — Österreich, Preußen, Russland, Großbritannien sowie das wieder eingebundene Frankreich — Europa neu. Leitprinzipien waren Restauration, monarchische Legitimität, europäisches Gleichgewicht und Solidarität der Monarchen gegen neue Revolutionen. An die Stelle des 1806 untergegangenen Alten Reiches trat der Deutsche Bund: ein lockerer Staatenbund aus anfangs 39 souveränen Fürstentümern und freien Städten unter österreichischem Vorsitz.',
      keyTakeaway:
        'Der Wiener Kongress schuf einen jahrzehntelangen Frieden zwischen den Großmächten, unterdrückte jedoch liberale und nationale Forderungen.',
      uncertainty: {
        summary:
          'Das Bild eines rein vergnüglichen „tanzenden Kongresses“ verdeckt die harte Diplomatenarbeit.',
        details:
          'Der oft zitierte Satz „Der Kongress tanzt, aber er kommt nicht voran“ stammt aus einer Bemerkung des Fürsten de Ligne (1814). Neben Bällen und Empfängen tagten zahlreiche Fachkommissionen intensiv zu Grenzen, Schifffahrtsrechten und dem Verbot des transatlantischen Sklavenhandels; die genaue Zahl aller angereisten Gesandten, Beobachter und Begleitpersonen ist nicht eindeutig bezifferbar.',
        sourceIds: ['src-wk-akte'],
      },
      sourceIds: ['src-wk-akte'],
    },
    {
      id: 'wk-card-2',
      audioSrc: 'audio/card-wk-card-2.mp3',
      title: 'Vormärz, Zensur und wachsender Protest',
      yearLabel: '1815–1847',
      body: 'Viele Bürgerinnen, Bürger und Studierende forderten geschriebene Verfassungen, Pressefreiheit und nationale Einheit. Nach dem Wartburgfest 1817 und der Ermordung des Schriftstellers August von Kotzebue 1819 setzte Klemens von Metternich die Karlsbader Beschlüsse durch: Sie führten Vorzensur für kürzere Schriften und Zeitungen, die Überwachung der Universitäten und das Verbot der Burschenschaften ein. Dennoch formierte sich im Vormärz — etwa beim Hambacher Fest 1832 — eine breite demokratische und liberale Opposition.',
      keyTakeaway:
        'Repression und Zensur verlangsamten die öffentliche Debatte, konnten den Aufstieg von Liberalismus und Nationalbewegung aber nicht stoppen.',
      uncertainty: {
        summary:
          'Die reale Wirksamkeit der Zensur variierte erheblich zwischen den deutschen Einzelstaaten.',
        details:
          'In den 39 Staaten des Bundes wurden die Karlsbader Vorgaben unterschiedlich streng angewandt. Autoren und Verleger wichen auf Buchformate über 20 Bogen, Druckorte im Ausland (z. B. Schweiz oder Paris), verschlüsselte Satire und Karikaturen aus — genaue Zahlen verbotener Schriften sind nur unvollständig überliefert.',
        sourceIds: ['src-wk-karlsbad'],
      },
      sourceIds: ['src-wk-karlsbad'],
    },
    {
      id: 'wk-card-3',
      audioSrc: 'audio/card-wk-card-3.mp3',
      title: 'Märzrevolution und Frankfurter Paulskirche',
      yearLabel: '1848',
      body: 'Missernten, Hungerkrisen („Kartoffelfäule“) und soziale Not trafen 1848 auf die Nachricht der Pariser Februarrevolution. In zahlreichen deutschen Staaten kam es ab März zu Barrikadenkämpfen, Massenkundgebungen und der Berufung liberaler „Märzministerien“. Am 18. Mai 1848 trat in der Frankfurter Paulskirche die erste gesamtdeutsche Nationalversammlung zusammen, um eine Verfassung und einen Nationalstaat zu beraten.',
      keyTakeaway:
        'Die Revolution von 1848 verband soziale Not, den Wunsch nach Grundrechten und die Frage der nationalen Einheit.',
      uncertainty: {
        summary:
          'Wahlrecht und Wahlbeteiligung 1848 waren uneinheitlich und schlossen große Gruppen aus.',
        details:
          'Obwohl die Bundesbeschlüsse von einem „selbstständigen“ männlichen Wähler sprachen, legten die Einzelstaaten das Kriterium sehr unterschiedlich aus — teils direkt, teils indirekt, teils unter Ausschluss abhängiger Tagelöhner oder Empfänger von Armenunterstützung. Frauen waren generell nicht wahlberechtigt. Vollständige Statistiken zur Wahlbeteiligung fehlen für viele Regionen.',
        sourceIds: ['src-wk-paulskirche'],
      },
      sourceIds: ['src-wk-paulskirche'],
    },
    {
      id: 'wk-card-4',
      audioSrc: 'audio/card-wk-card-4.mp3',
      title: 'Grundrechte, Scheitern und Langzeitwirkung',
      yearLabel: '1848–1849',
      body: 'Im Dezember 1848 verabschiedete die Paulskirche einen wegweisenden Katalog von Grundrechten. Bei der Frage nach dem Staatsgebiet entschied sich die Mehrheit für die „kleindeutsche“ Lösung (ohne die österreichischen Gebiete) und bot dem preußischen König Friedrich Wilhelm IV. am 28. März 1849 die erbliche Kaiserkrone an. Als er sie ablehnte und Truppen der Monarchen letzte Aufstände niederschlugen, scheiterte die Revolution im Sommer 1849 — ihre Verfassungsideen wirkten jedoch bis in die Weimarer Verfassung (1919) und das Grundgesetz (1949) fort.',
      keyTakeaway:
        'Politisch unterlag die Paulskirche den alten Mächten, verfassungsgeschichtlich legte sie das Fundament moderner deutscher Grundrechte.',
      uncertainty: {
        summary:
          'Ob ein anderer Kurs die Revolution hätte retten können, bleibt eine offene Forschungsfrage.',
        details:
          'In der Geschichtsschreibung wird diskutiert, ob die Nationalversammlung gegenüber den Fürsten zu zögerlich handelte oder ob sie ohne eigenes Militär und bei tiefen sozialen Gegensätzen zwischen Liberalen und Demokraten kaum Durchsetzungsmacht besaß.',
        sourceIds: ['src-wk-paulskirche'],
      },
      sourceIds: ['src-wk-paulskirche'],
    },
  ],
  questions: [
    {
      id: 'wk-q-1',
      lessonId: 'wiener-kongress-1848',
      type: 'multiple_choice',
      prompt:
        'Welches zentrale Ordnungsziel verfolgten die fünf Großmächte auf dem Wiener Kongress (1814/1815)?',
      options: [
        {
          id: 'a',
          text: 'Ein stabiles europäisches Mächtesystem auf Grundlage von Gleichgewicht, Restauration und monarchischer Legitimität',
        },
        {
          id: 'b',
          text: 'Die Gründung eines parlamentarischen deutschen Einheitsstaats mit allgemeinem Frauenwahlrecht',
        },
        {
          id: 'c',
          text: 'Die dauerhafte Abschaffung aller Monarchien in Mittel- und Osteuropa',
        },
        {
          id: 'd',
          text: 'Die vollständige Eingliederung Frankreichs in das Russische Reich',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Nach den Umwälzungen der Französischen Revolution und der Napoleonischen Kriege sollte das Prinzip der Pentarchie und des Gleichgewichts Kriege unter den Großmächten verhindern und überlieferte Herrschaftsverhältnisse absichern.',
      sourceIds: ['src-wk-akte'],
      xpReward: 20,
    },
    {
      id: 'wk-q-2',
      lessonId: 'wiener-kongress-1848',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zur Wahl der Frankfurter Nationalversammlung:',
      statement:
        'Die Abgeordneten der Paulskirche 1848 wurden nach modernem, allgemeinem und gleichem Wahlrecht für alle erwachsenen Frauen und Männer gewählt.',
      isFact: false,
      explanation:
        'Frauen waren 1848 generell vom Wahlrecht ausgeschlossen. Zudem beschränkte der Begriff des „selbstständigen“ Wählers in vielen Einzelstaaten das Wahlrecht armer Arbeiter und Tagelöhner, und mancherorts wurde indirekt über Wahlmänner abgestimmt.',
      uncertainty: {
        summary: 'Einzelstaatliche Ausführungsregeln führten zu sehr ungleichen Hürden.',
        details:
          'Wegen fehlender einheitlicher Listen liegen nicht für alle Wahlkreise genaue Daten darüber vor, welcher Anteil der erwachsenen männlichen Bevölkerung tatsächlich abstimmen durfte.',
        sourceIds: ['src-wk-paulskirche'],
      },
      sourceIds: ['src-wk-paulskirche'],
      xpReward: 15,
    },
    {
      id: 'wk-q-3',
      lessonId: 'wiener-kongress-1848',
      type: 'timeline_order',
      prompt:
        'Bringe diese vier Stationen zwischen Restauration und Revolution in die richtige zeitliche Reihenfolge.',
      items: [
        {
          id: 'tl-wk-paulskirche',
          label: 'Zusammentritt der Nationalversammlung in der Paulskirche',
          year: 1848,
          yearLabel: '1848',
        },
        {
          id: 'tl-wk-karlsbad',
          label: 'Verabschiedung der Karlsbader Beschlüsse',
          year: 1819,
          yearLabel: '1819',
        },
        {
          id: 'tl-wk-hambach',
          label: 'Hambacher Fest als Demonstration der Opposition',
          year: 1832,
          yearLabel: '1832',
        },
        {
          id: 'tl-wk-wien',
          label: 'Schlussakte des Wiener Kongresses',
          year: 1815,
          yearLabel: '1815',
        },
      ],
      correctOrderIds: [
        'tl-wk-wien',
        'tl-wk-karlsbad',
        'tl-wk-hambach',
        'tl-wk-paulskirche',
      ],
      explanation:
        'Auf die Wiener Kongressakte (1815) folgten 1819 die Karlsbader Beschlüsse, 1832 das Hambacher Fest als Höhepunkt vormärzlicher Protestkultur und am 18. Mai 1848 die Eröffnung der Frankfurter Nationalversammlung.',
      sourceIds: ['src-wk-akte', 'src-wk-karlsbad', 'src-wk-paulskirche'],
      xpReward: 25,
    },
    {
      id: 'wk-q-4',
      lessonId: 'wiener-kongress-1848',
      type: 'year_slider',
      prompt:
        'In welchem Jahr trat die erste gesamtdeutsche Nationalversammlung in der Frankfurter Paulskirche zusammen?',
      minYear: 1800,
      maxYear: 1880,
      correctYear: 1848,
      exactTolerance: 2,
      partialTolerance: 10,
      step: 1,
      explanation:
        'Die Nationalversammlung eröffnete ihre Arbeit am 18. Mai 1848 in der Frankfurter Paulskirche und verabschiedete die Reichsverfassung am 28. März 1849.',
      sourceIds: ['src-wk-paulskirche'],
      xpReward: 25,
    },
    {
      id: 'wk-q-5',
      lessonId: 'wiener-kongress-1848',
      type: 'cause_effect',
      prompt: 'Ordne jede historische Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-wk-1',
          cause: 'Ermordung August von Kotzebues durch einen Burschenschafter (1819)',
          effect: 'Karlsbader Beschlüsse mit Vorzensur und Universitätsüberwachung',
        },
        {
          id: 'ce-wk-2',
          cause: 'Missernten, Teuerung und Pariser Februarrevolution 1848',
          effect: 'Ausbruch der Märzrevolution in zahlreichen deutschen Staaten',
        },
        {
          id: 'ce-wk-3',
          cause: 'Streit über die Zugehörigkeit des vielsprachigen Habsburgerreichs',
          effect: 'Entscheidung der Paulskirche für die „kleindeutsche“ Lösung',
        },
        {
          id: 'ce-wk-4',
          cause: 'Ablehnung der angebotenen Kaiserkrone durch Friedrich Wilhelm IV.',
          effect: 'Politisches Scheitern der Paulskirchenverfassung trotz späterer Vorbildwirkung',
        },
      ],
      explanation:
        'Die Zusammenhänge zeigen den Bogen von der restaurativen Zensurpolitik über den Revolutionsausbruch bis zur Verfassungskrise von 1849.',
      sourceIds: ['src-wk-karlsbad', 'src-wk-paulskirche'],
      xpReward: 30,
    },
    {
      id: 'wk-q-6',
      lessonId: 'wiener-kongress-1848',
      type: 'image_choice',
      prompt:
        'Welches historische Gremium ist auf diesem Kupferstich nach Jean-Baptiste Isabey dargestellt?',
      imageSrc: 'images/wiener-kongress-1815.webp',
      imageAlt:
        'Schwarz-Weiß-Kupferstich nach Jean-Baptiste Isabey: Diplomaten im Arbeitszimmer um einen runden Beratungstisch',
      imageCaption: 'Kupferstich nach Jean-Baptiste Isabey (1819)',
      imageAttribution: {
        credit: 'Jean-Baptiste Isabey (Kupferstich nach Zeichnung, 1819)',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wiener_Kongress.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Die versammelten Diplomaten des Wiener Kongresses (1814/1815)',
        },
        {
          id: 'b',
          text: 'Eine Sitzung der Frankfurter Nationalversammlung in der Paulskirche (1848)',
        },
        {
          id: 'c',
          text: 'Die Unterzeichnung des Versailler Friedensvertrags (1919)',
        },
        {
          id: 'd',
          text: 'Der Reichstag zu Worms vor Kaiser Karl V. (1521)',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Stich nach Isabey zeigt führende europäische Diplomaten — darunter Metternich, Talleyrand, Wellington und Castlereagh — während der Verhandlungen des Wiener Kongresses, die Europa nach Napoleons Niederlage neu ordneten.',
      sourceIds: ['src-wk-akte'],
      xpReward: 20,
    },
    {
      id: 'wk-q-7',
      lessonId: 'wiener-kongress-1848',
      type: 'image_choice',
      prompt:
        'Welches Ereignis dokumentiert diese zeitgenössische Lithografie aus dem Jahr 1848?',
      imageSrc: 'images/paulskirche-1848.webp',
      imageAlt:
        'Kolorierte Lithografie des Innenraums der Frankfurter Paulskirche 1848 mit Abgeordneten, Empore, schwarz-rot-goldenen Fahnen und Germania-Gemälde',
      imageCaption: 'Zeitgenössische Lithografie (nach Ludwig von Elliott, 1848)',
      imageAttribution: {
        credit: 'Nach Ludwig von Elliott (Lithografie, 1848)',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Zeitgen%C3%B6ssige_Lithografie_der_Nationalversammlung_in_der_Paulskirche.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Die Frankfurter Nationalversammlung in der Paulskirche',
        },
        {
          id: 'b',
          text: 'Das Hambacher Fest auf der Burgruine in der Pfalz',
        },
        {
          id: 'c',
          text: 'Die Eröffnung des Bundestags unter dem Vorsitz Metternichs in Wien',
        },
        {
          id: 'd',
          text: 'Die Kaiserproklamation im Spiegelsaal von Versailles',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Zu sehen ist der Rundbau der Frankfurter Paulskirche mit den schwarz-rot-goldenen Fahnen, der Zuschauertribüne und dem Germania-Bild über dem Rednerpult — Schauplatz der Beratungen über Einheit und Grundrechte 1848/1849.',
      sourceIds: ['src-wk-paulskirche'],
      xpReward: 20,
    },
    {
      id: 'wk-q-8',
      lessonId: 'wiener-kongress-1848',
      type: 'quote_detective',
      prompt: 'Wem wird dieser spöttische Satz über den Wiener Kongress (1814) historisch zugeschrieben?',
      quote:
        'Le Congrès ne marche pas, il danse. (Der Kongress kommt nicht voran, er tanzt.)',
      quoteContext: 'Überliefertes Bonmot, Ende 1814',
      options: [
        { id: 'a', text: 'Fürst Charles-Joseph de Ligne (oft falsch Metternich zugeschrieben)' },
        { id: 'b', text: 'Otto von Bismarck bei der Berliner Konferenz 1884' },
        { id: 'c', text: 'Heinrich von Gagern in der Frankfurter Paulskirche 1848' },
        { id: 'd', text: 'Napoleon Bonaparte nach seinem Staatsstreich 1799' },
      ],
      correctOptionId: 'a',
      explanation:
        'Das Bonmot wird dem österreichischen Feldmarschall und Beobachter Charles-Joseph de Ligne zugeschrieben, der Ende 1814 in Wien starb. Es verspottete die zahllosen Bälle neben zähen Verhandlungen.',
      uncertainty: {
        summary: 'Ein exakter stenografischer Erstbeleg fehlt; Fehlzuschreibungen sind häufig.',
        details:
          'Im populären Gedächtnis wird der Satz teils verkürzt („Der Kongress tanzt“) oder fälschlich Klemens von Metternich bzw. Charles-Maurice de Talleyrand in den Mund gelegt.',
        sourceIds: ['src-wk-akte'],
      },
      sourceIds: ['src-wk-akte'],
      xpReward: 20,
    },
  ],
};
