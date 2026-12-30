import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Wikingerzeit — Seefahrt, Reichsbildung und Quellenkritik (ca. 793–1066 n. Chr.).
 */
export const WIKINGER_SEEFAHRT_LESSON: Lesson = {
  id: 'wikinger-seefahrt',
  civilizationId: 'wikingerzeit',
  epochId: 'mittelalter',
  themeId: 'mittelalter',
  orderInCivilization: 1,
  title: 'Wikinger und Seefahrt',
  subtitle: 'Schiffbau, Fernreisen, Runensteine und das Bild der Nordmänner',
  periodLabel: 'ca. 793–1066 n. Chr.',
  estimatedMinutes: 7,
  historicalFigure: {
    name: 'Harald Blauzahn (Haraldr Gormsson)',
    role: 'König von Dänemark',
    eraLabel: 'ca. 958–986/987 n. Chr.',
  },
  imageSrc: 'images/oseberg-wikingerschiff.webp',
  imageAlt:
    'In Klinkerbauweise gefertigtes Oseberg-Wikingerschiff aus Eichenholz mit hochgezogenem Spiralsteven im Museum in Oslo',
  imageAttribution: {
    credit: 'Larry Lamsa',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Oseberg_Ship_-_Viking_Ship_Museum_(Oslo).jpg',
  },
  sources: [
    {
      id: 'src-wikinger-asc',
      author: 'Angelsächsische Chronik (Manuskript E / Peterborough Chronicle)',
      title: 'Anglo-Saxon Chronicle',
      passage: 'Eintrag zum Jahr 793 (Überfall auf Lindisfarne)',
      yearOrPeriod: '9.–12. Jh. n. Chr.',
      note: 'Klösterliche Annalistik; schildert Vorzeichen wie „feurige Drachen“ und den Überfall „heidnischer Männer“ auf das Inselkloster Lindisfarne.',
    },
    {
      id: 'src-wikinger-jelling',
      author: 'König Harald Blauzahn (Auftraggeber)',
      title: 'Großer Runenstein von Jelling (DR 42)',
      passage: 'Runeninschrift Seite A',
      yearOrPeriod: 'ca. 965 n. Chr.',
      note: 'Zeitgenössisches Monument in Jütland; rühmt Harald, er habe „ganz Dänemark und Norwegen gewonnen und die Dänen zu Christen gemacht“.',
    },
    {
      id: 'src-wikinger-adam',
      author: 'Adam von Bremen',
      title: 'Gesta Hammaburgensis ecclesiae pontificum',
      passage: 'Buch II (Missionierung Dänemarks und Harald Blauzahn)',
      yearOrPeriod: 'ca. 1070–1075 n. Chr.',
      note: 'Chronik des Erzbistums Hamburg-Bremen; berichtet über Haralds Taufe und Politik, betont dabei jedoch stark den Einfluss der Bremer Kirche.',
    },
    {
      id: 'src-wikinger-kuitems',
      author: 'Margot Kuitems et al.',
      title: 'Evidence for European presence in the Americas in AD 1021',
      passage: 'Nature 601 (2022, online Oktober 2021)',
      yearOrPeriod: '2021/2022',
      note: 'Naturwissenschaftliche Datierung bearbeiteter Holzstücke aus L’Anse aux Meadows (Neufundland) mithilfe des Radiokarbon-Peaks des Sonnensturms von 993 n. Chr.',
    },
  ],
  briefingCards: [
    {
      id: 'wikinger-card-1',
      audioSrc: 'audio/card-wikinger-card-1.mp3',
      title: 'Lindisfarne 793 und das einseitige Quellenbild',
      yearLabel: '793 n. Chr.',
      body: 'Als skandinavische Plünderer im Jahr 793 das reiche Inselkloster Lindisfarne vor der Nordostküste Englands angriffen, löste dies im christlichen Europa Entsetzen aus. Die Angelsächsische Chronik setzte den Überfall in Verbindung mit düsteren Vorzeichen wie Wirbelstürmen und Lichterscheinungen. Da frühe Berichte fast ausschließlich von geschädigten Mönchen stammen, erscheinen die „Wikinger“ darin primär als brutale Räuber. Archäologische Funde belegen jedoch zugleich ausgedehnte Handels-, Handwerks- und Siedlungsnetzwerke von den Britischen Inseln bis in die Kiewer Rus und nach Konstantinopel.',
      keyTakeaway:
        '„Wikinger“ bezeichnete keine geschlossene Nation, sondern eine Seefahrer- und Plünderungstätigkeit neben Handel, Landwirtschaft und Siedlung.',
      uncertainty: {
        summary: 'Der Überfall von 793 war nicht der erste skandinavische Kontakt mit Westeuropa.',
        details:
          'Die Bezeichnung von Lindisfarne als „Beginn der Wikingerzeit“ ist eine moderne Hilfsgrenze. Bereits zuvor existierten Handelsrouten über die Nordsee, und klösterliche Chronisten rahmten die Gewalt stark theologisch als Gottesstrafe.',
        sourceIds: ['src-wikinger-asc'],
      },
      sourceIds: ['src-wikinger-asc'],
    },
    {
      id: 'wikinger-card-2',
      audioSrc: 'audio/card-wikinger-card-2.mp3',
      title: 'Klinkerbauweise, Oseberg und das Bild des Kriegers',
      yearLabel: 'ca. 834 n. Chr.',
      body: 'Die technische Grundlage der weiten Fahrten bildeten flexibel gebaute Holzschiffe in Klinkerbauweise, bei der sich die Planken dachziegelartig überlappten und mit Eisennieten verbunden wurden. Der geringe Tiefgang erlaubte sowohl Hochseefahrten mit Rahsegel als auch das Einfahren in flache Flüsse und direkte Anlandungen am Strand. Das 1904 geborgene Oseberg-Schiff aus Norwegen ist das bekannteste erhaltene Beispiel dieser Bootsbaukunst; seine Grabkammer wurde dendrochronologisch in das Jahr 834 n. Chr. datiert.',
      keyTakeaway:
        'Elastische Klinkerschiffe mit geringem Tiefgang verbanden Küsten, Flüsse und offene See zu einem einheitlichen Verkehrsraum.',
      uncertainty: {
        summary: 'Das Oseberg-Schiff war wohl kein typisches Kriegsschiff — und gehörnte Helme sind ein moderner Mythos.',
        details:
          'Das Oseberg-Grab enthielt zwei bestattete Frauen und kostbare Beigaben; viele Forschende deuten das reich beschnitzte Schiff eher als repräsentatives Prunk- oder Küstenfahrzeug. Aus der gesamten Wikingerzeit gibt es zudem keinen archäologischen Beleg für gehörnte Kampfhelme; dieses Motiv verbreitete sich erst im 19. Jahrhundert durch romantische Darstellungen und Operninszenierungen.',
        sourceIds: ['src-wikinger-asc'],
      },
      sourceIds: ['src-wikinger-asc'],
    },
    {
      id: 'wikinger-card-3',
      audioSrc: 'audio/card-wikinger-card-3.mp3',
      title: 'Jelling, Reichsbildung und Christianisierung',
      yearLabel: 'ca. 965 n. Chr.',
      body: 'Neben Raubzügen und Handel entstanden im 10. Jahrhundert größere Königreiche in Skandinavien. Auf dem Großen Runenstein von Jelling in Dänemark ließ König Harald Blauzahn um 965 verkünden, er habe ganz Dänemark und Norwegen gewonnen und die Dänen zu Christen gemacht. Im Gegensatz zu den oft jahrzehntelang später verfassten Klosterchroniken liefert die Steininschrift eine unmittelbare politische Selbstdarstellung des dänischen Königtums am Übergang zum christlichen Europa.',
      keyTakeaway:
        'Runensteine dokumentieren als zeitgenössische Selbstzeugnisse den Wandel von lokalen Häuptlingstümern zu christlichen Königreichen.',
      uncertainty: {
        summary: 'Die Christianisierung verlief weder schlagartig noch allein durch das Erzbistum Hamburg-Bremen.',
        details:
          'Während Adam von Bremen (ca. 1070–1075) die Rolle Kaiser Ottos I. und der Bremer Mission stark hervorhebt, blendet Haralds Jelling-Inschrift diese Abhängigkeit aus. Zudem bedeutet eine königliche Taufe nicht, dass vorchristliche Bräuche in der Bevölkerung sofort verschwanden; selbst das genaue Errichtungsjahr des Steins wird nur als Näherungswert („um 965“) angegeben.',
        sourceIds: ['src-wikinger-jelling', 'src-wikinger-adam'],
      },
      sourceIds: ['src-wikinger-jelling', 'src-wikinger-adam'],
    },
    {
      id: 'wikinger-card-4',
      audioSrc: 'audio/card-wikinger-card-4.mp3',
      title: 'Atlantikfahrten und L’Anse aux Meadows',
      yearLabel: '1021 n. Chr.',
      body: 'Über die Färöer, Island und Grönland stießen skandinavische Seefahrer bis an die Ostküste Nordamerikas vor. Im Norden Neufundlands belegen Hausreste, Eisenschlacken und Holzspäne bei L’Anse aux Meadows eine temporäre nordische Niederlassung. Eine 2021 veröffentlichte Studie identifizierte in dort gefundenen, mit Metallwerkzeugen bearbeiteten Holzstücken den globalen Radiokarbon-Anstieg eines Sonnensturms von 993 n. Chr. und zählte exakt die verbleibenden Jahresringe bis zur Rinde.',
      keyTakeaway:
        'Skandinavier erreichten Nordamerika nachweislich fast fünf Jahrhunderte vor Kolumbus — datiert durch Baumringe auf das Jahr 1021.',
      uncertainty: {
        summary: 'Die Vinland-Chronologie der Sagas bleibt literarisch überformt.',
        details:
          'Die isländischen Vinland-Sagas wurden erst im 13. Jahrhundert verschriftlicht und sind daher keine zeitgenössischen Reiseberichte. Während die Anwesenheit im Jahr 1021 n. Chr. durch Kuitems et al. (Nature) naturwissenschaftlich gesichert ist, bleiben die exakte Dauer der Besiedlung sowie die genaue Lage des in den Sagas genannten „Vinland“ in der Forschung umstritten.',
        sourceIds: ['src-wikinger-kuitems'],
      },
      sourceIds: ['src-wikinger-kuitems'],
    },
  ],
  questions: [
    {
      id: 'wikinger-q-1',
      lessonId: 'wikinger-seefahrt',
      type: 'multiple_choice',
      prompt:
        'Wie gelang Forschenden um Margot Kuitems (Nature, 2021/2022) die exakte Datierung der skandinavischen Holzbearbeitung in L’Anse aux Meadows auf das Jahr 1021 n. Chr.?',
      options: [
        {
          id: 'a',
          text: 'Über den Radiokarbon-Ausschlag eines Sonnensturms im Jahr 993 n. Chr. und das Auszählen der anschließenden Jahresringe bis zur Baumrinde.',
        },
        {
          id: 'b',
          text: 'Anhand einer lateinischen Gründungsurkunde mit Siegel König Harald Blauzahns.',
        },
        {
          id: 'c',
          text: 'Durch den direkten Abgleich mit den Einträgen der Angelsächsischen Chronik zu Lindisfarne.',
        },
        {
          id: 'd',
          text: 'Mithilfe einer Münzschatzdatierung aus der Grabkammer des Oseberg-Schiffs.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Sonnensturm von 993 n. Chr. hinterließ weltweit ein scharfes Radiokarbon-Signal in Baumringen. In bearbeiteten Holzstücken mit Metallwerkzeugspuren aus L’Anse aux Meadows lagen jeweils exakt 28 weitere Jahresringe bis zur Rinde — was eindeutig das Fälljahr 1021 n. Chr. ergibt.',
      uncertainty: {
        summary: '1021 n. Chr. markiert ein sicher belegtes Anwesenheitsjahr, nicht zwingend Beginn oder Ende der Siedlung.',
        details:
          'Wie viele Jahre vor oder nach 1021 skandinavische Gruppen den Stützpunkt nutzten, geht aus den datierten Hölzern allein nicht hervor.',
        sourceIds: ['src-wikinger-kuitems'],
      },
      sourceIds: ['src-wikinger-kuitems'],
      xpReward: 20,
    },
    {
      id: 'wikinger-q-2',
      lessonId: 'wikinger-seefahrt',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zur Ausrüstung der Wikingerzeit:',
      statement:
        'Archäologische Gräberfunde aus Skandinavien belegen eindeutig, dass Wikingerkrieger im Gefecht regelmäßig gehörnte Eisenhelme trugen.',
      isFact: false,
      explanation:
        'Das ist ein moderner Mythos. Aus der Wikingerzeit liegt kein einziger archäologischer Fund eines gehörnten Kampfhelms vor; der einzige weitgehend vollständig erhaltene wikingerzeitliche Helm (aus Gjermundbu) ist schlicht und ohne Hörner. Das populäre Bild entstand erst im 19. Jahrhundert durch Kunst, Geschichtsromantik und Theaterkostüme.',
      sourceIds: ['src-wikinger-asc'],
      xpReward: 15,
    },
    {
      id: 'wikinger-q-3',
      lessonId: 'wikinger-seefahrt',
      type: 'timeline_order',
      prompt:
        'Ordne diese vier Stationen der Wikingerzeit chronologisch von früh nach spät.',
      items: [
        {
          id: 'tl-wik-jelling',
          label: 'Errichtung des Großen Runensteins von Jelling (ca.)',
          year: 965,
          yearLabel: 'ca. 965 n. Chr.',
        },
        {
          id: 'tl-wik-oseberg',
          label: 'Dendrochronologisch datierte Grabkammer von Oseberg',
          year: 834,
          yearLabel: '834 n. Chr.',
        },
        {
          id: 'tl-wik-lanse',
          label: 'Belegte Holzbearbeitung in L’Anse aux Meadows (Neufundland)',
          year: 1021,
          yearLabel: '1021 n. Chr.',
        },
        {
          id: 'tl-wik-lindisfarne',
          label: 'Überfall auf das Inselkloster Lindisfarne',
          year: 793,
          yearLabel: '793 n. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-wik-lindisfarne',
        'tl-wik-oseberg',
        'tl-wik-jelling',
        'tl-wik-lanse',
      ],
      explanation:
        'Der Überfall auf Lindisfarne ereignete sich 793 n. Chr. Die Grabkammer von Oseberg wurde dendrochronologisch auf 834 datiert, der Große Jelling-Stein entstand um 965 und die Holzbearbeitung in L’Anse aux Meadows lässt sich auf 1021 n. Chr. festlegen.',
      uncertainty: {
        summary: 'Der Jelling-Stein ist nur ungefähr datierbar.',
        details:
          'Während Lindisfarne (Chronik), Oseberg (834) und L’Anse aux Meadows (1021) präzise Jahre aufweisen, wird der Große Runenstein von Jelling in der Forschung meist um 965 n. Chr. eingeordnet.',
        sourceIds: [
          'src-wikinger-asc',
          'src-wikinger-jelling',
          'src-wikinger-kuitems',
        ],
      },
      sourceIds: [
        'src-wikinger-asc',
        'src-wikinger-jelling',
        'src-wikinger-kuitems',
      ],
      xpReward: 25,
    },
    {
      id: 'wikinger-q-4',
      lessonId: 'wikinger-seefahrt',
      type: 'year_slider',
      prompt:
        'In welchem Jahr überfielen skandinavische Plünderer laut Angelsächsischer Chronik das Kloster Lindisfarne?',
      minYear: 750,
      maxYear: 1050,
      correctYear: 793,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        'Der Angriff auf Lindisfarne fand im Jahr 793 n. Chr. statt und gilt in der Geschichtsschreibung häufig als symbolischer Auftakt der Wikingerzeit in Westeuropa — auch wenn Handelskontakte bereits früher bestanden.',
      sourceIds: ['src-wikinger-asc'],
      xpReward: 25,
    },
    {
      id: 'wikinger-q-5',
      lessonId: 'wikinger-seefahrt',
      type: 'cause_effect',
      prompt: 'Verbinde jede Ursache mit der passenden historischen Folge.',
      pairs: [
        {
          id: 'ce-wik-1',
          cause: 'Überlappende Planken (Klinkerbauweise) und geringer Tiefgang',
          effect: 'Navigation sowohl auf offener See als auch tief ins Binnenland über Flüsse',
        },
        {
          id: 'ce-wik-2',
          cause: 'Erhaltene Berichte stammen anfangs meist von geschädigten Klöstern',
          effect: 'Stark einseitiges Bild der Skandinavier als bloße Plünderer',
        },
        {
          id: 'ce-wik-3',
          cause: 'König Harald Blauzahns Herrschaftsausbau und Taufe',
          effect: 'Politische Selbstdarstellung auf dem Großen Runenstein von Jelling',
        },
        {
          id: 'ce-wik-4',
          cause: 'Sonnensturm-Radiokarbon-Marker von 993 n. Chr. in Holzproben',
          effect: 'Jahrgenaue Datierung von L’Anse aux Meadows auf 1021 n. Chr.',
        },
      ],
      explanation:
        'Technik, Quellenperspektive, politische Repräsentation und moderne Naturwissenschaft greifen zusammen, um ein differenziertes Bild der Wikingerzeit zu zeichnen.',
      sourceIds: [
        'src-wikinger-asc',
        'src-wikinger-jelling',
        'src-wikinger-kuitems',
      ],
      xpReward: 30,
    },
    {
      id: 'wikinger-q-6',
      lessonId: 'wikinger-seefahrt',
      type: 'image_choice',
      prompt:
        'Welches technische Konstruktionsmerkmal zeigt dieses Foto des Oseberg-Wikingerschiffs, das den Skandinaviern ihre große Reichweite ermöglichte?',
      imageSrc: 'images/oseberg-wikingerschiff.webp',
      imageAlt:
        'Ausgestelltes Oseberg-Schiff im Wikingerschiffsmuseum Oslo mit flachem Rumpf, Mastspur und hochgebogenem Spiralsteven',
      imageCaption: 'Oseberg-Schiff im Wikingerschiffsmuseum, Oslo (Grab datiert 834 n. Chr.)',
      imageAttribution: {
        credit: 'Larry Lamsa',
        license: 'CC BY 2.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Oseberg_Ship_-_Viking_Ship_Museum_(Oslo).jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Elastische Klinkerbauweise aus überlappenden Eichenplanken mit geringem Tiefgang und Mast für ein Rahsegel.',
        },
        {
          id: 'b',
          text: 'Ein tief liegender, starrer Steinkiel mit drei festen Unterdecks für schwere Kanonen.',
        },
        {
          id: 'c',
          text: 'Ein doppelwandiger Eisenrumpf mit seitlichen Schaufelrädern.',
        },
        {
          id: 'd',
          text: 'Reine Ruderkonstruktion ohne jede Möglichkeit zur Nutzung eines Segels.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Der elastische Rumpf aus überlappenden Eichenplanken (Klinkerbauweise) und der flache Tiefgang machten die Schiffe seegängig und zugleich flusstauglich. Wie im Bild erkennbar, besaß auch das Oseberg-Schiff eine zentrale Mastaufnahme für ein Segel.',
      uncertainty: {
        summary: 'Seetüchtigkeit im offenen Nordatlantik ist beim Oseberg-Typ begrenzt.',
        details:
          'Obwohl die Bauweise prinzipiell Hochseefahrten erlaubte, gilt das prachtvoll beschnitzte Oseberg-Schiff selbst eher als repräsentatives Küsten- oder Zeremonialfahrzeug.',
        sourceIds: ['src-wikinger-asc'],
      },
      sourceIds: ['src-wikinger-asc'],
      xpReward: 20,
    },
    {
      id: 'wikinger-q-7',
      lessonId: 'wikinger-seefahrt',
      type: 'image_choice',
      prompt:
        'Welche politische und religiöse Botschaft lässt die hier sichtbare Runeninschriftenseite des Großen Steins von Jelling überliefern?',
      imageSrc: 'images/jelling-runenstein.webp',
      imageAlt:
        'Großer Runenstein von Jelling in Dänemark mit waagerechten Zeilen eingeritzter Runen',
      imageCaption: 'Großer Runenstein von Jelling (DR 42), ca. 965 n. Chr.',
      imageAttribution: {
        credit: 'Ljunie',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jelling_stone.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'König Harald Blauzahn beansprucht, Dänemark und Norwegen geeint und die Dänen christianisiert zu haben.',
        },
        {
          id: 'b',
          text: 'Ein Verzeichnis sämtlicher Schiffe, die beim Überfall auf Lindisfarne 793 beteiligt waren.',
        },
        {
          id: 'c',
          text: 'Die erste schriftliche Seekarte für die Atlantiküberquerung nach L’Anse aux Meadows.',
        },
        {
          id: 'd',
          text: 'Ein päpstlicher Bannbrief gegen das Erzbistum Hamburg-Bremen.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die in waagerechten Bändern eingemeißelte Runeninschrift ist ein Gedenk- und Herrschaftsstein für Haralds Eltern Gorm und Thyra und verkündet zugleich seinen Anspruch über Dänemark, Norwegen und die Christianisierung der Dänen.',
      uncertainty: {
        summary: 'Politische Inschrift darf nicht ungeprüft als flächendeckende Realität gelesen werden.',
        details:
          'Der Stein formuliert den Herrschaftsanspruch des Königs und weicht in der Gewichtung der Christianisierung deutlich von Adam von Bremens späterem Bericht über den Einfluss von Hamburg-Bremen ab.',
        sourceIds: ['src-wikinger-jelling', 'src-wikinger-adam'],
      },
      sourceIds: ['src-wikinger-jelling', 'src-wikinger-adam'],
      xpReward: 20,
    },
    {
      id: 'wikinger-q-8',
      lessonId: 'wikinger-seefahrt',
      type: 'quote_detective',
      prompt: 'Auf welchem Monument ist diese Inschrift (sinngemäß übersetzt) überliefert?',
      quote:
        'König Harald ließ diese Denkmäler errichten für Gorm, seinen Vater, und für Thyra, seine Mutter — jener Harald, der sich ganz Dänemark und Norwegen unterwarf und die Dänen zu Christen machte.',
      quoteContext: 'Runeninschrift des 10. Jahrhunderts (DR 42)',
      options: [
        { id: 'a', text: 'Großer Runenstein von Jelling (ca. 965 n. Chr.)' },
        { id: 'b', text: 'Angelsächsische Chronik zum Überfall auf Lindisfarne (793)' },
        { id: 'c', text: 'Capitulare Francofurtense Karls des Großen (794)' },
        { id: 'd', text: 'Bauhüttenbuch des Villard de Honnecourt (13. Jh.)' },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Inschrift stammt vom Großen Runenstein in Jelling (Dänemark) im Auftrag von König Harald Blauzahn. Sie verknüpft Ahnengedenken mit herrscherlicher Selbstdarstellung.',
      uncertainty: {
        summary: 'Herrschafts- und Christianisierungsanspruch sind politisch stilisiert.',
        details:
          'Eine monumentale Königsinschrift belegt vor allem den Anspruch Haralds, nicht automatisch eine sofortige und vollständige Durchsetzung in allen Landesteilen.',
        sourceIds: ['src-wikinger-jelling', 'src-wikinger-adam'],
      },
      sourceIds: ['src-wikinger-jelling', 'src-wikinger-adam'],
      xpReward: 20,
    },
    {
      id: 'wikinger-q-9',
      lessonId: 'wikinger-seefahrt',
      type: 'odd_one_out',
      prompt: 'Was passt nicht zu den archäologischen Befunden der Wikingerzeit?',
      categoryHint: 'Beleg vs. späterer Mythos',
      options: [
        { id: 'a', text: 'Klinkerbauweise bei Schiffen' },
        { id: 'b', text: 'L’Anse aux Meadows (1021 n. Chr.)' },
        { id: 'c', text: 'Runenstein von Jelling' },
        { id: 'd', text: 'Gehörnte Kampfhelme in Gräbern' },
      ],
      oddOptionId: 'd',
      explanation:
        'Klinkerschiffe, die Holzdatierung von L’Anse aux Meadows (1021) und der Jelling-Stein sind gesicherte Befunde. Gehörnte Kampfhelme sind hingegen eine Erfindung der Romantik und des Operntheaters des 19. Jahrhunderts.',
      sourceIds: ['src-wikinger-jelling', 'src-wikinger-kuitems'],
      xpReward: 20,
    },
  ],
};
