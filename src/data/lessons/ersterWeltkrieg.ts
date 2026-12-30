import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Der Erste Weltkrieg (1914–1919).
 * Enthält 8 Fragen inklusive aller 6 Fragetypen (2× multiple_choice, 2× image_choice).
 */
export const ERSTER_WELTKRIEG_LESSON: Lesson = {
  id: 'erster-weltkrieg',
  civilizationId: 'weltkriege_europa',
  epochId: 'jh20',
  themeId: 'moderne',
  orderInCivilization: 1,
  title: 'Der Erste Weltkrieg',
  subtitle: 'Julikrise, Stellungskrieg, globale Eskalation und die Ordnung von 1919',
  periodLabel: '1914–1919',
  estimatedMinutes: 8,
  historicalFigure: {
    name: 'Georges Clemenceau',
    role: 'Französischer Ministerpräsident und Vorsitzender der Pariser Friedenskonferenz',
    eraLabel: '1841–1929',
  },
  imageSrc: 'images/ww1-schuetzengraben.webp',
  imageAlt:
    'Schwarz-Weiß-Fotografie von 1916: Ein britischer Soldat im Stahlhelm beobachtet aus einem Schützengraben an der Somme, weitere Soldaten ruhen im engen Graben',
  imageAttribution: {
    credit: 'John Warwick Brooke',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cheshire_Regiment_trench_Somme_1916.jpg',
  },
  sources: [
    {
      id: 'src-ww1-fischer',
      author: 'Fritz Fischer',
      title: 'Griff nach der Weltmacht. Die Kriegszielpolitik des kaiserlichen Deutschland 1914/18',
      passage: 'Kap. 1–2 (Julikrise und deutsche Kriegsziele)',
      yearOrPeriod: '1961',
      note: 'Schlüsselwerk der sogenannten Fischer-Kontroverse; betont eine maßgebliche deutsche Verantwortung und offensive Risikopolitik im Juli 1914.',
    },
    {
      id: 'src-ww1-clark',
      author: 'Christopher Clark',
      title: 'Die Schlafwandler. Wie Europa in den Ersten Weltkrieg zog',
      passage: 'Einleitung und Schlusskapitel',
      yearOrPeriod: '2013',
      note: 'Neuere Gesamtdarstellung; hebt geteilte Verantwortung und verschränkte Entscheidungsketten mehrerer europäischer Großmächte hervor.',
    },
    {
      id: 'src-ww1-versailles',
      author: 'Alliierte und Assoziierte Mächte / Deutsches Reich',
      title: 'Friedensvertrag von Versailles',
      passage: 'Artikel 231 sowie Bestimmungen zu Gebieten, Rüstung und Völkerbund',
      yearOrPeriod: '28. Juni 1919',
      note: 'Friedensvertrag zwischen den Entente-Mächten und Deutschland; Art. 231 bildete die juristische Grundlage der Reparationsforderungen.',
    },
    {
      id: 'src-ww1-wilson',
      author: 'Woodrow Wilson',
      title: '14-Punkte-Programm (Rede vor dem US-Kongress)',
      passage: '8. Januar 1918',
      yearOrPeriod: '1918',
      note: 'US-amerikanisches Konzept einer Nachkriegsordnung mit offener Diplomatie, Selbstbestimmungsrecht der Völker und Gründung eines Völkerbunds.',
    },
  ],
  briefingCards: [
    {
      id: 'ww1-card-1',
      audioSrc: 'audio/card-ww1-card-1.mp3',
      title: 'Die Julikrise und der Weg in den Krieg',
      yearLabel: 'Juni–August 1914',
      body: 'Nach dem Attentat von Sarajevo auf den österreichisch-ungarischen Thronfolger Franz Ferdinand am 28. Juni 1914 eskalierte ein regionaler Balkankonflikt binnen fünf Wochen zu einem europäischen Großkrieg. Der deutsche „Blankoscheck“ an Wien, das scharfe österreichische Ultimatum an Serbien, feste Bündnisverpflichtungen und die Logik rascher Mobilmachungen setzten eine Kettenreaktion in Gang, die Ende Juli und Anfang August 1914 die Mittelmächte gegen die Entente führte.',
      keyTakeaway:
        'Das Zusammenspiel aus Eskalationsbereitschaft, Bündnissystemen und Mobilmachungsplänen nahm der Diplomatie im Juli 1914 den Spielraum.',
      uncertainty: {
        summary:
          'Die Kriegsschuldfrage ist seit der Fischer-Kontroverse Gegenstand intensiver Forschung.',
        details:
          'Während Fritz Fischer (1961) dem Deutschen Reich eine Hauptverantwortung und gezielte Risikopolitik zuwies, betonten spätere Historiker wie Christopher Clark (2013) die verflochtenen Entscheidungen aller Großmächte — darunter Österreich-Ungarn, Serbien, Russland, Frankreich, Deutschland und Großbritannien. Die genaue Gewichtung der einzelnen Akteure bleibt umstritten.',
        sourceIds: ['src-ww1-fischer', 'src-ww1-clark'],
      },
      sourceIds: ['src-ww1-fischer', 'src-ww1-clark'],
    },
    {
      id: 'ww1-card-2',
      audioSrc: 'audio/card-ww1-card-2.mp3',
      title: 'Industrialisierter Stellungskrieg',
      yearLabel: '1914–1917',
      body: 'Die Erwartung eines kurzen Bewegungskriegs scheiterte schon im Herbst 1914: Nach der Marneschlacht erstarrte die Westfront zu einem Hunderte Kilometer langen Grabensystem von der Nordsee bis zur Schweizer Grenze. Maschinengewehre, schwere Artillerie, Stacheldraht, Giftgas (ab 1915), Flugzeuge, Panzer (ab 1916) und U-Boote industrialisierten das Töten. Materialschlachten wie Verdun und an der Somme 1916 brachten enorme Verluste bei minimalem Geländegewinn.',
      keyTakeaway:
        'Neue Industriewaffen begünstigten die Defensive und verwandelten den Krieg in eine zermürbende Materialschlacht.',
      uncertainty: {
        summary:
          'Die Opferzahlen von 1914 bis 1918 sind Forschungs-Näherungswerte, keine exakten Listen.',
        details:
          'Je nach Erfassung werden meist rund 9 bis 10 Millionen getötete Soldaten und etwa 6 bis 7 Millionen oder mehr zivile Todesopfer genannt. Lückenhafte Register im Osmanischen Reich, in Russland und auf dem Balkan sowie die Abgrenzung indirekter Kriegsfolgen wie Hungerblockade, Vertreibungen und der Spanischen Grippe (1918) verhindern exakte Gesamtzahlen.',
        sourceIds: ['src-ww1-clark'],
      },
      sourceIds: ['src-ww1-clark'],
    },
    {
      id: 'ww1-card-3',
      audioSrc: 'audio/card-ww1-card-3.mp3',
      title: 'Weltkrieg, Heimatfront und Kriegswende',
      yearLabel: '1917–1918',
      body: 'Gekämpft wurde längst nicht nur in Europa, sondern auch im Nahen Osten, in den Kolonien Afrikas, in Asien und auf den Weltmeeren. Das Jahr 1917 brachte die doppelte Wende: Nach den russischen Revolutionen schied Russland aus dem Krieg aus (Frieden von Brest-Litowsk, März 1918), doch die Wiederaufnahme des uneingeschränkten deutschen U-Boot-Kriegs zog die USA im April 1917 in den Krieg. Erschöpfung, Hunger infolge der Seeblockade, gescheiterte Offensiven und die Novemberrevolution führten am 11. November 1918 zum Waffenstillstand von Compiègne.',
      keyTakeaway:
        'Der Kriegseintritt der USA und die innere Erschöpfung der Mittelmächte entschieden den Abnutzungskrieg 1918 zugunsten der Alliierten.',
      uncertainty: {
        summary:
          'Die sogenannte „Dolchstoßlegende“ war eine politisch motivierte Geschichtsfälschung.',
        details:
          'Teile der deutschen Heeresleitung und Rechten behaupteten nach 1918, die Armee sei „im Felde unbesiegt“ gewesen und nur durch Revolutionäre in der Heimat gefallen. Militärhistorisch ist die strategische Niederlage der Mittelmächte im Herbst 1918 eindeutig, auch wenn das genaue Gewicht von Ressourcenmangel, amerikanischer Übermacht und sinkender Moral differenziert bewertet wird.',
        sourceIds: ['src-ww1-wilson', 'src-ww1-versailles'],
      },
      sourceIds: ['src-ww1-wilson', 'src-ww1-versailles'],
    },
    {
      id: 'ww1-card-4',
      audioSrc: 'audio/card-ww1-card-4.mp3',
      title: 'Versailles und das Ende der Kaiserreiche',
      yearLabel: '1919',
      body: 'Im Gefolge des Krieges brachen vier Imperien zusammen oder wandelten sich grundlegend: das Deutsche Reich, Österreich-Ungarn, das Russische Reich und das Osmanische Reich. Am 28. Juni 1919 unterzeichneten deutsche Vertreter im Spiegelsaal von Versailles den Friedensvertrag — unter Bedingungen, die ohne gleichberechtigte deutsche Verhandlungsbeteiligung festgelegt worden waren. Er sah Gebietsabtretungen, Rüstungsbeschränkungen, Reparationen und die Gründung des Völkerbunds vor.',
      keyTakeaway:
        'Die Pariser Friedensordnung zeichnete Europas Karte neu, schuf aber zugleich tief sitzende Konflikte für die Zwischenkriegszeit.',
      uncertainty: {
        summary:
          'Artikel 231 des Versailler Vertrags war rechtlich anders gedacht, als er politisch wahrgenommen wurde.',
        details:
          'Der Artikel begründete juristisch die Haftung Deutschlands und seiner Verbündeten für Kriegsschäden als Basis von Reparationsforderungen. In der deutschen Öffentlichkeit wurde er jedoch überwiegend als moralisches Alleinschuldurteil gelesen und als „Kriegsschuldlüge“ bekämpft — ein Streit, der die Weimarer Republik schwer belastete.',
        sourceIds: ['src-ww1-versailles', 'src-ww1-fischer'],
      },
      sourceIds: ['src-ww1-versailles', 'src-ww1-wilson'],
    },
  ],
  questions: [
    {
      id: 'ww1-q-1',
      lessonId: 'erster-weltkrieg',
      type: 'multiple_choice',
      prompt:
        'Worin unterscheidet sich Christopher Clarks Deutung der Julikrise (2013) wesentlich von Fritz Fischers These (1961)?',
      options: [
        {
          id: 'a',
          text: 'Clark betont geteilte Verantwortung und komplexe Entscheidungsketten mehrerer Großmächte statt einer primären deutschen Kriegsabsicht.',
        },
        {
          id: 'b',
          text: 'Clark macht ausschließlich die Vereinigten Staaten für das Attentat von Sarajevo verantwortlich.',
        },
        {
          id: 'c',
          text: 'Fischer bestritt jede Beteiligung des Deutschen Reiches an den Entscheidungen vom Juli 1914.',
        },
        {
          id: 'd',
          text: 'Beide Werke stimmen darin überein, dass Bündnisverpflichtungen im Sommer 1914 bedeutungslos waren.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'In der Fischer-Kontroverse rückte eine gezielte deutsche Risikopolitik ins Zentrum. Clark zeigt demgegenüber in „Die Schlafwandler“, wie mehrere europäische Regierungen — teils aus Fehleinschätzungen, teils aus eigenen Machtinteressen — gemeinsam in den Krieg glitten.',
      uncertainty: {
        summary: 'Die Gewichtung der Verantwortung von 1914 bleibt kontrovers.',
        details:
          'Auch neuere Studien widersprechen Clarks These teilweise und heben erneut die besondere Eskalationsbereitschaft Berlins und Wiens hervor. Einen endgültigen Konsens über „Anteile“ an der Kriegsschuld gibt es nicht.',
        sourceIds: ['src-ww1-fischer', 'src-ww1-clark'],
      },
      sourceIds: ['src-ww1-fischer', 'src-ww1-clark'],
      xpReward: 20,
    },
    {
      id: 'ww1-q-2',
      lessonId: 'erster-weltkrieg',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zur Statistik des Ersten Weltkriegs:',
      statement:
        'Die oft genannte Gesamtzahl der Todesopfer des Ersten Weltkriegs ist in amtlichen Registern aller kriegführenden Staaten auf einzelne Personen genau belegt.',
      isFact: false,
      explanation:
        'Tatsächlich handelt es sich um Näherungswerte (meist rund 9–10 Millionen gefallene Soldaten und ca. 6–7 Millionen oder mehr zivile Tote). Fehlende oder zerstörte Register sowie umstrittene Abgrenzungen bei Hunger- und Seuchenopfern lassen keine exakte Gesamtzahl zu.',
      uncertainty: {
        summary: 'Unterschiedliche Zählkriterien verändern die zivilen Opferzahlen erheblich.',
        details:
          'Insbesondere die Einbeziehung der Armenischen Massaker, der Seeblockade, von Flucht und Vertreibung sowie der globalen Influenza-Pandemie von 1918 führt in der Fachliteratur zu abweichenden Bandbreiten.',
        sourceIds: ['src-ww1-clark'],
      },
      sourceIds: ['src-ww1-clark'],
      xpReward: 15,
    },
    {
      id: 'ww1-q-3',
      lessonId: 'erster-weltkrieg',
      type: 'multiple_choice',
      prompt:
        'Wie ordnet die heutige Forschung Artikel 231 des Versailler Vertrags von 1919 ein?',
      options: [
        {
          id: 'a',
          text: 'Als juristische Haftungsgrundlage für Reparationen, die politisch aber als moralisches Alleinschuldurteil wahrgenommen und bekämpft wurde.',
        },
        {
          id: 'b',
          text: 'Als ausdrückliches Lob für die diplomatische Zurückhaltung des Deutschen Reiches 1914.',
        },
        {
          id: 'c',
          text: 'Als Artikel, der Deutschland sofortige Gleichberechtigung im neuen Völkerbund zusicherte.',
        },
        {
          id: 'd',
          text: 'Als wörtliches Zitat aus Woodrow Wilsons 14-Punkte-Programm vom Januar 1918.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Wortlaut und Entstehungsgeschichte zeigen, dass Artikel 231 vor allem die finanzielle Ersatzpflicht für Kriegsschäden gegenüber den Alliierten verankern sollte. Die politische Aufladung als „Kriegsschuldlüge“ bestimmte dennoch maßgeblich die Debatten der Weimarer Republik.',
      uncertainty: {
        summary: 'Rechtstext und politische Rezeption klafften weit auseinander.',
        details:
          'Dass derselbe Artikel sowohl juristische Zahlungspflichten abstützte als auch eine historische Verantwortungszuschreibung formulierte, erleichterte seine umstrittene Deutung auf beiden Seiten.',
        sourceIds: ['src-ww1-versailles', 'src-ww1-fischer'],
      },
      sourceIds: ['src-ww1-versailles', 'src-ww1-wilson'],
      xpReward: 20,
    },
    {
      id: 'ww1-q-4',
      lessonId: 'erster-weltkrieg',
      type: 'timeline_order',
      prompt:
        'Ordne diese vier Ereignisse aus der Zeit des Ersten Weltkriegs chronologisch.',
      items: [
        {
          id: 'tl-ww1-versailles',
          label: 'Unterzeichnung des Friedensvertrags von Versailles',
          year: 1919,
          yearLabel: 'Juni 1919',
        },
        {
          id: 'tl-ww1-sarajevo',
          label: 'Attentat von Sarajevo auf Erzherzog Franz Ferdinand',
          year: 1914,
          yearLabel: 'Juni 1914',
        },
        {
          id: 'tl-ww1-usa',
          label: 'Kriegseintritt der Vereinigten Staaten',
          year: 1917,
          yearLabel: 'April 1917',
        },
        {
          id: 'tl-ww1-somme',
          label: 'Materialschlachten von Verdun und an der Somme',
          year: 1916,
          yearLabel: '1916',
        },
      ],
      correctOrderIds: [
        'tl-ww1-sarajevo',
        'tl-ww1-somme',
        'tl-ww1-usa',
        'tl-ww1-versailles',
      ],
      explanation:
        'Das Attentat von Sarajevo (Juni 1914) löste die Julikrise aus. 1916 erreichte der Stellungskrieg bei Verdun und an der Somme einen traurigen Höhepunkt. Im April 1917 traten die USA ein, und am 28. Juni 1919 folgte die Unterzeichnung des Versailler Vertrags.',
      sourceIds: ['src-ww1-clark', 'src-ww1-versailles'],
      xpReward: 25,
    },
    {
      id: 'ww1-q-5',
      lessonId: 'erster-weltkrieg',
      type: 'year_slider',
      prompt: 'In welchem Jahr begann der Erste Weltkrieg?',
      minYear: 1900,
      maxYear: 1945,
      correctYear: 1914,
      exactTolerance: 1,
      partialTolerance: 5,
      step: 1,
      explanation:
        'Nach dem Attentat von Sarajevo am 28. Juni 1914 und der Julikrise eskalierten die Kriegserklärungen Ende Juli und Anfang August 1914 zum Ersten Weltkrieg.',
      sourceIds: ['src-ww1-clark', 'src-ww1-fischer'],
      xpReward: 25,
    },
    {
      id: 'ww1-q-6',
      lessonId: 'erster-weltkrieg',
      type: 'cause_effect',
      prompt: 'Verbinde jede Ursache mit der passenden historischen Folge.',
      pairs: [
        {
          id: 'ce-ww1-1',
          cause: 'Feste Bündnissysteme und Zeitdruck der Mobilmachungspläne im Juli 1914',
          effect: 'Ausweitung eines Balkankonflikts zum europäischen Großkrieg',
        },
        {
          id: 'ce-ww1-2',
          cause: 'Überlegenheit von Maschinengewehr, Artillerie und Stacheldraht',
          effect: 'Erstarrung der Westfront zu einem verlustreichen Stellungskrieg',
        },
        {
          id: 'ce-ww1-3',
          cause: 'Wiederaufnahme des uneingeschränkten deutschen U-Boot-Kriegs 1917',
          effect: 'Kriegseintritt der USA an der Seite der Entente',
        },
        {
          id: 'ce-ww1-4',
          cause: 'Militärische und wirtschaftliche Erschöpfung der Mittelmächte 1918',
          effect: 'Waffenstillstand von Compiègne und Zerfall mehrerer Kaiserreiche',
        },
      ],
      explanation:
        'Die vier Paare zeichnen die Strukturgeschichte des Krieges von der Eskalation 1914 bis zur Neuordnung Europas 1918/1919 nach.',
      sourceIds: ['src-ww1-clark', 'src-ww1-wilson', 'src-ww1-versailles'],
      xpReward: 30,
    },
    {
      id: 'ww1-q-7',
      lessonId: 'erster-weltkrieg',
      type: 'image_choice',
      prompt:
        'Welches prägende Merkmal des Ersten Weltkriegs verdeutlicht diese Fotografie von der Somme (1916)?',
      imageSrc: 'images/ww1-schuetzengraben.webp',
      imageAlt:
        'Britischer Soldat im Stahlhelm späht aus einem mit Holz abgestützten Schützengraben an der Somme, neben ihm ruhen erschöpfte Kameraden',
      imageCaption: 'Schützengraben an der Somme (1916)',
      imageAttribution: {
        credit: 'John Warwick Brooke',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Cheshire_Regiment_trench_Somme_1916.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Den zermürbenden Stellungskrieg in ausgebauten, engen Grabensystemen',
        },
        {
          id: 'b',
          text: 'Den schnellen Kavallerie-Bewegungskrieg nach napoleonischem Vorbild',
        },
        {
          id: 'c',
          text: 'Den Seekrieg zwischen Großkampfschiffen im Nordatlantik',
        },
        {
          id: 'd',
          text: 'Die Waffenstillstandsverhandlungen im Eisenbahnwaggon von Compiègne',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Aufnahme von John Warwick Brooke aus dem Sommer 1916 zeigt die Enge, Erschöpfung und den improvisierten Ausbau der Gräben an der Westfront während der Schlacht an der Somme.',
      sourceIds: ['src-ww1-clark'],
      xpReward: 20,
    },
    {
      id: 'ww1-q-8',
      lessonId: 'erster-weltkrieg',
      type: 'image_choice',
      prompt:
        'Welches historische Ereignis stellt das Gemälde von William Orpen dar?',
      imageSrc: 'images/versailles-1919.webp',
      imageAlt:
        'Gemälde von William Orpen: Unterzeichnung des Friedensvertrags von Versailles im Spiegelsaal unter hohen Bogenfenstern',
      imageCaption: 'Unterzeichnung im Spiegelsaal (Gemälde von William Orpen)',
      imageAttribution: {
        credit: 'William Orpen',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:William_Orpen_-_The_Signing_of_Peace_in_the_Hall_of_Mirrors,_Versailles.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Die Unterzeichnung des Versailler Friedensvertrags im Spiegelsaal am 28. Juni 1919',
        },
        {
          id: 'b',
          text: 'Die Beratung europäischer Gesandter auf dem Wiener Kongress (1815)',
        },
        {
          id: 'c',
          text: 'Die Proklamation des Deutschen Kaiserreiches im Jahr 1871',
        },
        {
          id: 'd',
          text: 'Die Eröffnungssitzung der Frankfurter Nationalversammlung (1848)',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Orpens Gemälde zeigt die Unterzeichnung des Friedensvertrags von Versailles am 28. Juni 1919. Die Wahl des Spiegelsaals griff bewusst auf die dortige Kaiserproklamation von 1871 zurück.',
      sourceIds: ['src-ww1-versailles'],
      xpReward: 20,
    },
    {
      id: 'ww1-q-9',
      lessonId: 'erster-weltkrieg',
      type: 'quote_detective',
      prompt: 'Aus welchem historischen Dokument stammt dieser oft als „Kriegsschuldartikel“ gedeutete Satz?',
      quote:
        'Die alliierten und assoziierten Regierungen erklären, und Deutschland erkennt an, daß Deutschland und seine Verbündeten als Urheber für alle Verluste und Schäden verantwortlich sind …',
      quoteContext: 'Vertragstext, 28. Juni 1919 (amtliche deutsche Übersetzung)',
      options: [
        { id: 'a', text: 'Artikel 231 des Friedensvertrags von Versailles' },
        { id: 'b', text: 'Woodrow Wilsons 14-Punkte-Programm (Januar 1918)' },
        { id: 'c', text: 'Schlussakte des Wiener Kongresses (1815)' },
        { id: 'd', text: 'Weimarer Reichsverfassung, Artikel 48 (August 1919)' },
      ],
      correctOptionId: 'a',
      explanation:
        'Artikel 231 begründete juristisch die alliierten Reparationsforderungen. Bemerkenswert: Der Begriff „Schuld“ kommt im eigentlichen Vertragswortlaut gar nicht vor — er entstand vor allem in der politischen Debatte in Deutschland.',
      sourceIds: ['src-ww1-versailles'],
      xpReward: 20,
    },
  ],
};
