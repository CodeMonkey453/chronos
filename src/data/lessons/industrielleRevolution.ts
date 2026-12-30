import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Die Industrielle Revolution (ca. 1760–1850).
 */
export const INDUSTRIELLE_REVOLUTION_LESSON: Lesson = {
  id: 'industrielle-revolution',
  civilizationId: 'industrialisierung_europa',
  epochId: 'jh19',
  themeId: 'neuzeit',
  orderInCivilization: 1,
  title: 'Die Industrielle Revolution',
  subtitle: 'Dampfkraft, Eisenbahn und der Umbruch von Arbeit und Gesellschaft',
  periodLabel: 'ca. 1760–1850',
  estimatedMinutes: 7,
  historicalFigure: {
    name: 'James Watt',
    role: 'Instrumentenbauer und Weiterentwickler der Dampfmaschine',
    eraLabel: '1736–1819',
  },
  imageSrc: 'images/watt-dampfmaschine.webp',
  imageAlt:
    'Stationäre Boulton-&-Watt-Balancier-Dampfmaschine mit holzverkleidetem Dampfzylinder in einer Museumshalle',
  imageAttribution: {
    credit: 'David Maciulaitis from Auckland, New Zealand',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Boulton_%26_Watt_steam_engine,_Sydney_Powerhouse_Museum,_2014_(15243331353).jpg',
  },
  sources: [
    {
      id: 'src-ind-allen',
      author: 'Robert C. Allen',
      title: 'The British Industrial Revolution in Global Perspective',
      passage: 'Kap. 6–7 (Dampfmaschine, Kohle und britische Lohnstruktur)',
      yearOrPeriod: '2009',
      note: 'Wirtschaftshistorische Analyse, warum frühe Mechanisierung und Kohle-Energiewirtschaft zuerst in Großbritannien rentabel wurden.',
    },
    {
      id: 'src-ind-engels',
      author: 'Friedrich Engels',
      title: 'Die Lage der arbeitenden Klasse in England',
      passage: 'Abschnitte „Die großen Städte“ und „Die einzelnen Arbeitszweige“',
      yearOrPeriod: '1845',
      note: 'Zeitgenössische Sozialreportage aus Manchester und anderen Industriezentren; quellenkritisch als politisch zugespitzte Anklage einzuordnen.',
    },
    {
      id: 'src-ind-factory',
      author: 'Britisches Parlament',
      title: 'Factory Act 1833 (3 & 4 Will. 4. c. 103)',
      passage: 'Arbeitszeitgrenzen für Kinder und Einsetzung bezahlter Fabrikinspektoren',
      yearOrPeriod: '1833',
      note: 'Erstmalig durchsetzbare staatliche Schutzregelung für Kinderarbeit in britischen Textilfabriken (anfänglich mit Ausnahmen, z. B. Seidenmühlen).',
    },
  ],
  briefingCards: [
    {
      id: 'ind-card-1',
      audioSrc: 'audio/card-ind-card-1.mp3',
      title: 'Warum die Fabrik zuerst in Großbritannien entstand',
      yearLabel: 'ca. 1760–1800',
      body: 'Ab der Mitte des 18. Jahrhunderts verlagerte sich die Produktion in Teilen Großbritanniens — vor allem im Baumwoll- und Eisensektor — aus Werkstätten und Heimarbeit in zentralisierte Fabriken. Günstige, oberflächennahe Steinkohle, relativ hohe Arbeitslöhne, ein leistungsfähiger Kapitalmarkt, globale Handelsnetze und Erfindungen in der Textilmechanisierung begünstigten diese Entwicklung. Erst das Zusammenspiel von Energiequelle, Maschine und Absatzmarkt erzeugte anhaltendes Wachstum.',
      keyTakeaway:
        'Die Industrialisierung begann nicht wegen einer einzelnen Erfindung, sondern durch das Zusammentreffen von Kohle, Kapital, Lohnniveau und Märkten.',
      uncertainty: {
        summary:
          'Der Begriff „Revolution“ und der genaue Beginn um 1760 sind in der Forschung umstritten.',
        details:
          'Wirtschaftshistorische Studien zeigen, dass sich Produktivität und Volkseinkommen in den ersten Jahrzehnten langsamer steigerten, als das Wort „Revolution“ nahelegt. Zudem verlief der Umbruch stark regional: Während Lancashire bereits mechanisierte Spinnereien prägten, blieben große Teile Europas noch lange agrarisch und handwerklich bestimmt.',
        sourceIds: ['src-ind-allen'],
      },
      sourceIds: ['src-ind-allen'],
    },
    {
      id: 'ind-card-2',
      audioSrc: 'audio/card-ind-card-2.mp3',
      title: 'Dampfkraft und Eisenbahn verändern Raum und Zeit',
      yearLabel: '1712–1830',
      body: 'Die erste praxistaugliche atmosphärische Dampfmaschine zur Grubenentwässerung entwickelte Thomas Newcomen um 1712. James Watt erfand sie nicht neu, steigerte aber ihre Effizienz drastisch durch einen separaten Kondensator (Patent 1769) und baute ab 1775 gemeinsam mit Matthew Boulton Maschinen, die auch Drehbewegungen für Fabriken lieferten. Mit der Kopplung von Dampfkraft und Eisenschiene gelang der nächste Schub: 1829 siegte Robert und George Stephensons Lokomotive „Rocket“ bei den Rainhill-Versuchen, 1830 eröffnete die Bahnstrecke Liverpool–Manchester.',
      keyTakeaway:
        'Erst der separate Kondensator machte Dampfmaschinen sparsam genug für den breiten Einsatz jenseits von Kohlegruben.',
      uncertainty: {
        summary:
          'Der Anteil der Dampfkraft an der Gesamtenergie wird populär häufig überschätzt.',
        details:
          'Selbst in Großbritannien blieben Wasserräder, Zugtiere und menschliche Arbeitskraft bis weit ins 19. Jahrhundert unverzichtbar. Der schnelle wirtschaftliche Durchbruch der Dampfkraft konzentrierte sich zunächst auf Bergbau, Schwerindustrie und ausgewählte Textilregionen; statistische Gesamtschätzungen zur Pferdestärken-Verteilung beruhen auf Näherungen.',
        sourceIds: ['src-ind-allen'],
      },
      sourceIds: ['src-ind-allen'],
    },
    {
      id: 'ind-card-3',
      audioSrc: 'audio/card-ind-card-3.mp3',
      title: 'Urbanisierung und die „soziale Frage“',
      yearLabel: 'ca. 1800–1850',
      body: 'Fabriken zogen Millionen Menschen vom Land in rasant wachsende Städte wie Manchester, Birmingham oder Glasgow. Häufig fehlten ausreichender Wohnraum, Trinkwasserversorgung und Kanalisation; Schichten von zwölf bis sechzehn Stunden sowie Frauen- und Kinderarbeit waren verbreitet. Auf wachsende öffentliche Kritik reagierte das britische Parlament 1833 mit dem Factory Act: Er verbot Arbeit unter neun Jahren in den meisten Textilmühlen, begrenzte Arbeitszeiten für Jugendliche und schuf erstmals bezahlte staatliche Fabrikinspektoren.',
      keyTakeaway:
        'Wirtschaftlicher Produktivitätssprung und soziale Verelendung traten gleichzeitig auf und zwangen Staaten zu ersten Arbeitsschutzgesetzen.',
      uncertainty: {
        summary:
          'Wie sich der Lebensstandard der Arbeiterschaft vor 1850 entwickelte, ist Gegenstand einer langen Debatte.',
        details:
          'Während Zeitzeugenberichte wie Friedrich Engels’ „Lage der arbeitenden Klasse in England“ (1845) bewusst zugespitzte Anklagen gegen unmenschliche Stadt- und Fabrikbedingungen liefern, wägen neuere Studien steigende Durchschnittslöhne gegen schlechtere Gesundheit, Kindersterblichkeit, Arbeitsintensität und Umweltbelastung ab. Ein einheitliches Urteil über alle Berufe und Regionen ist kaum möglich.',
        sourceIds: ['src-ind-engels', 'src-ind-factory'],
      },
      sourceIds: ['src-ind-engels', 'src-ind-factory'],
    },
    {
      id: 'ind-card-4',
      audioSrc: 'audio/card-ind-card-4.mp3',
      title: 'Zeitversetzte Ausbreitung nach Kontinentaleuropa',
      yearLabel: 'ca. 1815–1870',
      body: 'Nach dem Ende der Napoleonischen Kriege übernahmen zunächst Belgien (Kohle, Textil, Maschinenbau), dann Frankreich und schrittweise die deutschen Staaten britische Technik und Ingenieurwissen. Die Gründung des Deutschen Zollvereins 1834 baute Binnenzölle ab; 1835 fuhr mit der Strecke Nürnberg–Fürth die erste deutsche Dampfeisenbahn. Ab den 1840er Jahren wuchsen im Ruhrgebiet, in Sachsen und in Schlesien neue industrielle Zentren.',
      keyTakeaway:
        'Industrialisierung war kein gleichzeitiger europäischer Prozess, sondern breitete sich über Jahrzehnte entlang von Rohstoffen und Verkehrswegen aus.',
      uncertainty: {
        summary:
          'Frühe Vergleiche zwischen europäischen Regionen stützen sich auf unvollständige Statistiken.',
        details:
          'Vor dem Aufbau moderner nationaler Statistikämter wurden Beschäftigungszahlen, Kohleförderung und Einkommen mit stark unterschiedlichen Methoden erhoben. Historische Wachstumsreihen für das frühe 19. Jahrhundert sind daher begründete Schätzwerte und keine exakt gemessenen Volkszahlen.',
        sourceIds: ['src-ind-allen'],
      },
      sourceIds: ['src-ind-allen', 'src-ind-engels'],
    },
  ],
  questions: [
    {
      id: 'ind-q-1',
      lessonId: 'industrielle-revolution',
      type: 'multiple_choice',
      prompt:
        'Warum greift die verbreitete Aussage zu kurz, James Watt habe die Dampfmaschine „aus dem Nichts erfunden“?',
      options: [
        {
          id: 'a',
          text: 'Er entwickelte die bereits vorhandene atmosphärische Maschine Thomas Newcomens entscheidend weiter, vor allem durch den separaten Kondensator (Patent 1769).',
        },
        {
          id: 'b',
          text: 'Er übernahm lediglich den fertigen Entwurf der Lokomotive „Rocket“ aus dem Jahr 1829.',
        },
        {
          id: 'c',
          text: 'Er entwickelte ausschließlich Wasserräder für ländliche Kornmühlen in Schottland.',
        },
        {
          id: 'd',
          text: 'Seine Maschinen wurden erst nach dem Ersten Weltkrieg erstmals in einer Fabrik eingesetzt.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Thomas Newcomen hatte bereits um 1712 eine arbeitsfähige Dampfmaschine für den Bergbau gebaut. Watts Verdienst war der separate Kondensator, der den Kohleverbrauch massiv senkte und — zusammen mit Matthew Boultons Unternehmertum — die Dampfkraft für Fabriken wirtschaftlich machte.',
      sourceIds: ['src-ind-allen'],
      xpReward: 20,
    },
    {
      id: 'ind-q-2',
      lessonId: 'industrielle-revolution',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zur Energienutzung im 18. und 19. Jahrhundert:',
      statement:
        'Selbst Jahrzehnte nach James Watts Dampfmaschinen-Patent von 1769 blieb Wasserkraft in vielen europäischen Textil- und Gewerberegionen eine zentrale Energiequelle.',
      isFact: true,
      explanation:
        'Richtig. Die Ablösung älterer Energieformen verlief schrittweise über viele Jahrzehnte: Wasserräder blieben wegen lokaler Kosten- und Standortvorteile weit bis ins 19. Jahrhundert hinein unverzichtbar.',
      uncertainty: {
        summary: 'Anteilsschätzungen zur frühen Energienutzung variieren stark nach Region.',
        details:
          'Wirtschaftshistorische Vergleiche zeigen erhebliche Unterschiede zwischen britischen Kohlerevieren und kontinentaleuropäischen Agrar- oder Gebirgsregionen.',
        sourceIds: ['src-ind-allen'],
      },
      sourceIds: ['src-ind-allen'],
      xpReward: 15,
    },
    {
      id: 'ind-q-3',
      lessonId: 'industrielle-revolution',
      type: 'timeline_order',
      prompt:
        'Ordne diese vier Schlüsselstationen der Industrialisierung chronologisch vom frühesten zum spätesten Ereignis.',
      items: [
        {
          id: 'tl-ind-rocket',
          label: 'Rainhill-Versuche mit Stephensons Lokomotive „Rocket“',
          year: 1829,
          yearLabel: '1829',
        },
        {
          id: 'tl-ind-newcomen',
          label: 'Atmosphärische Dampfmaschine von Thomas Newcomen',
          year: 1712,
          yearLabel: 'ca. 1712',
        },
        {
          id: 'tl-ind-factory',
          label: 'Britischer Factory Act mit staatlichen Fabrikinspektoren',
          year: 1833,
          yearLabel: '1833',
        },
        {
          id: 'tl-ind-watt',
          label: 'James Watts Patent auf den separaten Kondensator',
          year: 1769,
          yearLabel: '1769',
        },
      ],
      correctOrderIds: [
        'tl-ind-newcomen',
        'tl-ind-watt',
        'tl-ind-rocket',
        'tl-ind-factory',
      ],
      explanation:
        'Auf Newcomens Maschine (um 1712) folgte 1769 Watts Patent für den separaten Kondensator. 1829 setzte sich Stephensons „Rocket“ bei Rainhill durch, und 1833 erließ das britische Parlament den Factory Act zur Begrenzung von Kinderarbeit.',
      sourceIds: ['src-ind-allen', 'src-ind-factory'],
      xpReward: 25,
    },
    {
      id: 'ind-q-4',
      lessonId: 'industrielle-revolution',
      type: 'year_slider',
      prompt:
        'In welchem Jahr erhielt James Watt das britische Patent für den separaten Kondensator?',
      minYear: 1700,
      maxYear: 1850,
      correctYear: 1769,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        'James Watt ließ den separaten Kondensator 1769 patentieren. Die Partnerschaft mit Matthew Boulton (ab 1775) sicherte eine Patentverlängerung und brachte den Typ in die industrielle Serienfertigung.',
      sourceIds: ['src-ind-allen'],
      xpReward: 25,
    },
    {
      id: 'ind-q-5',
      lessonId: 'industrielle-revolution',
      type: 'cause_effect',
      prompt: 'Verbinde jede Ursache mit der passenden Folge der Industrialisierung.',
      pairs: [
        {
          id: 'ce-ind-1',
          cause: 'Separater Kondensator senkt den Brennstoffbedarf der Dampfmaschine',
          effect: 'Wirtschaftlicher Fabrikbetrieb auch abseits von Flüssen und Kohlezechen',
        },
        {
          id: 'ce-ind-2',
          cause: 'Rasantes Wachstum von Fabrikstädten ohne Infrastrukturausbau',
          effect: 'Überfüllte Wohnviertel, Krankheiten und Verschärfung der sozialen Frage',
        },
        {
          id: 'ce-ind-3',
          cause: 'Verbreitete Kinderarbeit und überlange Schichten in Textilmühlen',
          effect: 'Factory Act von 1833 mit Altersgrenzen und bezahlten Fabrikinspektoren',
        },
        {
          id: 'ce-ind-4',
          cause: 'Kombination aus Dampflokomotive, Eisenschiene und Kohleenergie',
          effect: 'Sinkende Transportkosten und engere Vernetzung regionaler Märkte',
        },
      ],
      explanation:
        'Die vier Paare zeigen, wie technische Effizienzgewinne, Urbanisierung, staatliche Sozialgesetzgebung und Verkehrsrevolution unmittelbar ineinandergriffen.',
      sourceIds: ['src-ind-allen', 'src-ind-engels', 'src-ind-factory'],
      xpReward: 30,
    },
    {
      id: 'ind-q-6',
      lessonId: 'industrielle-revolution',
      type: 'image_choice',
      prompt:
        'Welche Art von technischer Anlage zeigt diese Museumsaufnahme aus der Werkstatt von Boulton & Watt?',
      imageSrc: 'images/watt-dampfmaschine.webp',
      imageAlt:
        'Hohe, mehrstöckige Boulton-&-Watt-Dampfmaschine mit holzverkleidetem Dampfzylinder und Balkengestell im Powerhouse Museum Sydney',
      imageCaption: 'Boulton-&-Watt-Dampfmaschine (Powerhouse Museum, Sydney)',
      imageAttribution: {
        credit: 'David Maciulaitis from Auckland, New Zealand',
        license: 'CC BY 2.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Boulton_%26_Watt_steam_engine,_Sydney_Powerhouse_Museum,_2014_(15243331353).jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Eine stationäre Balancier-Dampfmaschine, deren hoher Wirkungsgrad den Antrieb industrieller Betriebe ermöglichte',
        },
        {
          id: 'b',
          text: 'Einen vollautomatischen Webstuhl für Seidenwebereien des 17. Jahrhunderts',
        },
        {
          id: 'c',
          text: 'Einen frühen Elektromotor zur Speisung städtischer Straßenbahnen',
        },
        {
          id: 'd',
          text: 'Eine Druckpresse mit dampfbetriebenem Rotationszylinder für Tageszeitungen',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Aufnahme zeigt eine stationäre Balancier-Dampfmaschine von Boulton & Watt (ursprünglich aus einer Londoner Brauerei). Ihr hölzern ummantelter Dampfzylinder hielt Wärmeverluste gering; im Inneren erhöhte das Prinzip des separaten Kondensators die Effizienz.',
      sourceIds: ['src-ind-allen'],
      xpReward: 20,
    },
    {
      id: 'ind-q-7',
      lessonId: 'industrielle-revolution',
      type: 'image_choice',
      prompt:
        'Welche historische Bedeutung hatte die hier abgebildete Lokomotive „Rocket“ (1829)?',
      imageSrc: 'images/stephenson-rocket.webp',
      imageAlt:
        'Historische Dampflokomotive Stephensons Rocket mit hohem Schornstein, schrägem Zylinder und hölzernen Speichenrädern im Museum',
      imageCaption: 'Stephensons „Rocket“ (Science Museum, London)',
      imageAttribution: {
        credit: 'William M. Connolley',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Stephenson%27s_Rocket.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Sie gewann die Rainhill-Versuche 1829 und setzte konstruktive Maßstäbe für den Dampfeisenbahnbau',
        },
        {
          id: 'b',
          text: 'Sie zog 1835 die erste deutsche Eisenbahn zwischen Nürnberg und Fürth',
        },
        {
          id: 'c',
          text: 'Sie diente ausschließlich als stationäre Pumpe in schottischen Steinkohlegruben',
        },
        {
          id: 'd',
          text: 'Sie wurde als erste elektrische U-Bahn-Lokomotive für London entwickelt',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Bei den Rainhill-Versuchen im Oktober 1829 setzte sich die „Rocket“ von Robert und George Stephenson gegen konkurrierende Lokomotiven durch. Ihr Heizröhrenkessel und das Blasrohr im Schornstein wurden prägend für Generationen von Dampflokomotiven. Die erste deutsche Eisenbahn Nürnberg–Fürth 1835 zog hingegen der „Adler“.',
      uncertainty: {
        summary: 'Der heutige Museumszustand weicht vom Original von 1829 ab.',
        details:
          'Die Lokomotive wurde ab 1830 mehrfach technisch umgebaut (u. a. flachere Zylinderanordnung) und wird im Science Museum ohne ihren ursprünglichen Tender gezeigt.',
        sourceIds: ['src-ind-allen'],
      },
      sourceIds: ['src-ind-allen'],
      xpReward: 20,
    },
    {
      id: 'ind-q-8',
      lessonId: 'industrielle-revolution',
      type: 'odd_one_out',
      prompt: 'Welches Merkmal passt nicht zu den Kernfaktoren der frühen britischen Industrialisierung?',
      categoryHint: 'Wirtschaftlicher Umbruch ab ca. 1760',
      options: [
        { id: 'a', text: 'Günstige Steinkohle' },
        { id: 'b', text: 'Dampfmaschinen von Boulton & Watt' },
        { id: 'c', text: 'Mechanische Spinnmaschinen' },
        { id: 'd', text: 'Leibeigenschaft des Frühmittelalters' },
      ],
      oddOptionId: 'd',
      explanation:
        'Billige Steinkohle, Dampfkraft und mechanisierte Textiltechnik trieben die Industrialisierung Großbritanniens an. Die frühmittelalterliche Leibeigenschaft gehörte zu einer grundherrschaftlichen Agrarordnung.',
      sourceIds: ['src-ind-allen', 'src-ind-engels'],
      xpReward: 20,
    },
  ],
};
