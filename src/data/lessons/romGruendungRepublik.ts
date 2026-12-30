import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Gründung Roms und die frühe Republik (ca. 753–450 v. Chr.).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const ROM_GRUENDUNG_REPUBLIK_LESSON: Lesson = {
  id: 'rom-gruendung-republik',
  civilizationId: 'rom_fruehzeit_republik',
  epochId: 'antike',
  themeId: 'rom',
  orderInCivilization: 1,
  title: 'Gründung & Republik',
  subtitle: 'Romulus-Mythos, archäologische Hügel und das frühe Recht Roms',
  periodLabel: 'ca. 753–450 v. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/rom-lupa-capitolina.webp',
  imageAlt:
    'Bronzeskulptur der Kapitolinischen Wölfin mit den darunter sitzenden Zwillingen Romulus und Remus auf einem Steinsockel',
  imageAttribution: {
    credit: 'Wilfredo Rodríguez (Wilfredor)',
    license: 'CC0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lupa_Capitolina,_Rome.jpg',
  },
  historicalFigure: {
    name: 'Titus Livius',
    role: 'Römischer Geschichtsschreiber der frühen Republik',
    eraLabel: '59 v. Chr. – 17 n. Chr.',
  },
  sources: [
    {
      id: 'src-romgr-livius',
      author: 'Titus Livius',
      title: 'Ab urbe condita (Seit Gründung der Stadt)',
      passage: 'Bücher 1–3 (Romulus, 509 v. Chr., Zwölftafelgesetz)',
      yearOrPeriod: 'ca. 27–25 v. Chr. begonnen',
      note: 'Literarische Überlieferung, Jahrhunderte nach den geschilderten Ereignissen entstanden; unterscheidet selbst zwischen Sage und Geschichte.',
    },
    {
      id: 'src-romgr-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb)',
      title: 'Römische Republik: Verfassung, Senat und Ständekämpfe',
      passage: 'Überblick zur frühen Republik und zum Zwölftafelgesetz',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Ordnet Konsulat, Volkstribunat, Senat und den Konflikt zwischen Patriziern und Plebejern ein.',
    },
    {
      id: 'src-romgr-lupa',
      author: 'Musei Capitolini, Rom',
      title: 'Sammlungshinweise zur Kapitolinischen Wölfin (MC 1181)',
      passage: 'Forschungsdebatte um Gussdatum (etruskisch vs. mittelalterlich)',
      yearOrPeriod: 'seit 2006/2008 diskutiert',
      note: 'Naturwissenschaftliche Radiokarbon- und Thermolumineszenz-Analysen stützen eine Entstehung der Wölfin im Mittelalter; die Zwillinge wurden in der Renaissance ergänzt.',
    },
  ],
  briefingCards: [
    {
      id: 'romgr-card-1',
      title: 'Mythos 753 v. Chr. vs. Befund am Tiber',
      yearLabel: 'ca. 10.–8. Jh. v. Chr.',
      body: 'Der römische Gelehrte Varro legte die Gründung Roms durch Romulus später exakt auf das Jahr 753 v. Chr. Archäologische Grabungen auf dem Palatin und den Nachbarhügeln zeigen hingegen keinen plötzlichen Gründungsakt an einem Tag, sondern ein allmähliches Zusammenwachsen kleiner Dörfer an einer günstigen Tiberfurt mit Salzhandel und etruskischem Einfluss.',
      keyTakeaway:
        'Rom entstand über Generationen aus Hügelsiedlungen — 753 v. Chr. ist eine spätere gelehrte Datierung, kein nachgewiesener Gründungstag.',
      uncertainty: {
        summary: 'Auch die berühmte Kapitolinische Wölfin ist wahrscheinlich nicht antik.',
        details:
          'Die Zwillingsfiguren stammen sicher aus der Renaissance (spätes 15. Jh., oft Antonio del Pollaiuolo zugeschrieben). Für die Bronze-Wölfin selbst deuten Radiokarbon- und Thermolumineszenz-Tests seit 2006/2008 auf einen mittelalterlichen Guss hin; ein Teil der Forschung hält dennoch eine ältere antike Tradition für möglich.',
        sourceIds: ['src-romgr-lupa', 'src-romgr-livius'],
      },
      sourceIds: ['src-romgr-livius', 'src-romgr-lupa'],
    },
    {
      id: 'romgr-card-2',
      title: 'Die junge Republik und die Angst vor Königen',
      yearLabel: 'trad. 509 v. Chr.',
      body: 'Nach der Überlieferung stürzten römische Adlige 509 v. Chr. den letzten König Tarquinius Superbus und errichteten die res publica („öffentliche Sache“). Statt eines Monarchen auf Lebenszeit führten nun zwei jährlich gewählte Konsuln den Staat gemeinsam an — sie konnten sich gegenseitig blockieren und wurden vom Senat beraten.',
      keyTakeaway:
        'Annuität (ein Jahr Amtszeit) und Kollegialität (zwei Konsuln) sollten verhindern, dass wieder ein Einzelner alle Macht übernahm.',
      uncertainty: {
        summary: 'Der Übergang zur Republik verlief vermutlich schrittweiser als die Sage von 509 v. Chr. erzählt.',
        details:
          'Zeitgenössische Chroniken fehlen; Livius schrieb rund 500 Jahre später. Einige Althistoriker vermuten, dass sich die doppelte Führungsspitze erst im frühen 5. Jahrhundert v. Chr. festigte.',
        sourceIds: ['src-romgr-livius', 'src-romgr-bpb'],
      },
      sourceIds: ['src-romgr-livius', 'src-romgr-bpb'],
    },
    {
      id: 'romgr-card-3',
      title: 'Ständekämpfe: Patrizier und Plebejer',
      yearLabel: '5. Jh. v. Chr.',
      body: 'In der frühen Republik monopolisierten wenige adlige Familien (Patrizier) die höchsten Ämter und Priestertümer. Die breite Bevölkerung (Plebejer) — von Bauern bis zu wohlhabenden Händlern — erzwang über rund zwei Jahrhunderte Mitsprache: u. a. durch Auszüge aus der Stadt (secessio plebis) und die Schaffung eigener Schutzbeamter, der Volkstribunen.',
      keyTakeaway:
        'Die römische Republik war keine moderne Gleichheitsdemokratie, sondern ein hart erstrittener Kompromiss zwischen Adel und Bürgerschaft.',
      sourceIds: ['src-romgr-bpb', 'src-romgr-livius'],
    },
    {
      id: 'romgr-card-4',
      title: 'Das Zwölftafelgesetz auf dem Forum',
      yearLabel: '451/450 v. Chr.',
      body: 'Einen zentralen Erfolg der Plebejer markierte die Aufzeichnung des Rechts auf zwölf Bronzetafeln um 451/450 v. Chr., die auf dem Forum Romanum öffentlich aufgestellt wurden. Auch wenn die Inhalte oft hart blieben, konnten sich Richter nun nicht mehr einfach auf mündliches Geheimwissen berufen.',
      keyTakeaway:
        'Schriftlich fixiertes, öffentlich zugängliches Recht schränkte Willkür spürbar ein und wurde zur Grundlage des römischen Rechts.',
      sourceIds: ['src-romgr-bpb', 'src-romgr-livius'],
    },
  ],
  questions: [
    {
      id: 'romgr-q-1',
      lessonId: 'rom-gruendung-republik',
      type: 'multiple_choice',
      xpReward: 10,
      prompt:
        'Welche beiden Prinzipien sollten beim Amt der Konsuln die Rückkehr einer Königsherrschaft verhindern?',
      options: [
        {
          id: 'a',
          text: 'Einjährige Amtszeit (Annuität) und doppelte Besetzung mit gegenseitigem Veto (Kollegialität)',
        },
        {
          id: 'b',
          text: 'Lebenslange Amtszeit und Erbfolge innerhalb des Senats',
        },
        {
          id: 'c',
          text: 'Auslosung unter allen Einwohnern einschließlich Versklavter',
        },
        {
          id: 'd',
          text: 'Alleinige Ernennung durch die benachbarten Etruskerstädte',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Zwei gleichzeitig amtierende Konsuln auf jeweils ein Jahr (Annuität und Kollegialität) begrenzten Machtfülle und Amtsmissbrauch in der Römischen Republik.',
      sourceIds: ['src-romgr-bpb'],
    },
    {
      id: 'romgr-q-2',
      lessonId: 'rom-gruendung-republik',
      type: 'fact_or_myth',
      xpReward: 10,
      prompt: 'Prüfe die folgende Aussage zur Gründung Roms:',
      statement:
        'Rom wurde im Jahr 753 v. Chr. an einem einzigen Tag als fertige Großstadt von Romulus gegründet.',
      isFact: false,
      explanation:
        'Mythos: Archäologische Befunde auf dem Palatin und den Nachbarhügeln belegen ein schrittweises Zusammenwachsen kleiner Siedlungen über Generationen. Das Datum 753 v. Chr. ist eine spätere Berechnung Varros.',
      uncertainty: {
        summary: 'Die frühe Königszeit ist fast ausschließlich durch späte literarische Erzählungen überliefert.',
        sourceIds: ['src-romgr-livius'],
      },
      sourceIds: ['src-romgr-livius'],
    },
    {
      id: 'romgr-q-3',
      lessonId: 'rom-gruendung-republik',
      type: 'timeline_order',
      xpReward: 15,
      prompt: 'Ordne diese Meilensteine der frühen römischen Geschichte chronologisch.',
      items: [
        {
          id: 'zwoelf',
          label: 'Aufzeichnung des Zwölftafelgesetzes',
          year: -450,
          yearLabel: 'ca. 451/450 v. Chr.',
        },
        {
          id: 'varro',
          label: 'Traditionelles Gründungsdatum Roms (Varro)',
          year: -753,
          yearLabel: '753 v. Chr. (trad.)',
        },
        {
          id: 'republik',
          label: 'Traditioneller Beginn der Römischen Republik',
          year: -509,
          yearLabel: '509 v. Chr. (trad.)',
        },
      ],
      correctOrderIds: ['varro', 'republik', 'zwoelf'],
      explanation:
        'Die traditionelle Reihenfolge reicht vom mythischen Gründungsdatum 753 v. Chr. über den Republikbeginn 509 v. Chr. bis zum Zwölftafelgesetz um 451/450 v. Chr.',
      sourceIds: ['src-romgr-livius', 'src-romgr-bpb'],
    },
    {
      id: 'romgr-q-4',
      lessonId: 'rom-gruendung-republik',
      type: 'year_slider',
      xpReward: 15,
      prompt:
        'In welchem Jahr vor Christus setzte die spätere römische Tradition den Beginn der Republik nach dem Sturz des letzten Königs an?',
      minYear: -650,
      maxYear: -350,
      correctYear: -509,
      exactTolerance: 5,
      partialTolerance: 25,
      step: 1,
      explanation:
        'Die römische Tradition datierte den Sturz des Tarquinius Superbus und die Einrichtung des Konsulats auf 509 v. Chr.',
      uncertainty: {
        summary: 'Die exakte Jahreszahl ist quellenkritisch unsicher.',
        details:
          'Die erhaltenen Darstellungen wurden Jahrhunderte später verfasst; die frühe Fastenliste ist in den ersten Jahrzehnten umstritten.',
        sourceIds: ['src-romgr-livius'],
      },
      sourceIds: ['src-romgr-livius', 'src-romgr-bpb'],
    },
    {
      id: 'romgr-q-5',
      lessonId: 'rom-gruendung-republik',
      type: 'cause_effect',
      xpReward: 15,
      prompt: 'Verbinde Ursache und politische Folge in der frühen Republik.',
      pairs: [
        {
          id: 'p1',
          cause: 'Forderung der Plebejer nach öffentlichem Recht',
          effect: 'Aufzeichnung des Zwölftafelgesetzes (451/450 v. Chr.)',
        },
        {
          id: 'p2',
          cause: 'Monopol der Patrizier auf Ämter und Schutz',
          effect: 'Einrichtung des Volkstribunats nach Protestauszügen',
        },
        {
          id: 'p3',
          cause: 'Abwehr gegen eine neue Alleinherrschaft',
          effect: 'Zwei Konsuln mit begrenzter einjähriger Amtszeit',
        },
      ],
      explanation:
        'Verfassung und Rechtsaufzeichnung wuchsen aus konkreten Machtkonflikten innerhalb der Bürgerschaft.',
      sourceIds: ['src-romgr-bpb'],
    },
    {
      id: 'romgr-q-6',
      lessonId: 'rom-gruendung-republik',
      type: 'image_choice',
      xpReward: 15,
      prompt:
        'Dieses Ausgrabungsareal war das politische, juristische und religiöse Zentrum des republikanischen Roms. Wofür diente es in der frühen Republik unter anderem?',
      imageSrc: 'images/rom-forum-romanum.webp',
      imageAlt:
        'Blick über Säulenreste, Tempelruinen und den Triumphbogen im Tal des Forum Romanum in Rom bei Abendsonne',
      imageCaption: 'Forum Romanum in Rom (heutige Ruinenlandschaft)',
      imageAttribution: {
        credit: 'Stefan Bauer, http://www.ferras.at',
        license: 'CC BY-SA 2.5',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Forum_Romanum_Rom.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Als zentraler Markt-, Versammlungs- und Gerichtsplatz mit dem aufgestellten Zwölftafelgesetz',
        },
        {
          id: 'b',
          text: 'Als befestigter Kriegshafen für die römische Mittelmeerflotte',
        },
        {
          id: 'c',
          text: 'Als abgesperrter Palastbezirk der ägyptischen Pharaonen',
        },
        {
          id: 'd',
          text: 'Als unterirdische Grabanlage der karthagischen Feldherren',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Das Tal des Forum Romanum lag zwischen den Hügeln Roms und vereinte Politik, Rechtsprechung, Handel und Kult; dort wurden auch die zwölf Gesetzestafeln zugänglich gemacht.',
      sourceIds: ['src-romgr-bpb', 'src-romgr-livius'],
    },
    {
      id: 'romgr-q-7',
      lessonId: 'rom-gruendung-republik',
      type: 'cloze_chips',
      xpReward: 15,
      prompt: 'Ergänze die beiden Schlüsselbegriffe der römischen Ständekämpfe.',
      segments: [
        'In der frühen Republik hielten die adligen ',
        ' die Spitzenämter, während die ',
        ' mithilfe eigener Volkstribunen politische Rechte erstritten.',
      ],
      gaps: [
        { id: 'g1', correctChipId: 'patrizier' },
        { id: 'g2', correctChipId: 'plebejer' },
      ],
      chips: [
        { id: 'patrizier', text: 'Patrizier' },
        { id: 'plebejer', text: 'Plebejer' },
        { id: 'heloten', text: 'Heloten' },
        { id: 'vasallen', text: 'Vasallen' },
      ],
      explanation:
        'Die Ständekämpfe zwischen Patriziern und Plebejern prägten die Verfassungsentwicklung der frühen Römischen Republik.',
      sourceIds: ['src-romgr-bpb'],
    },
    {
      id: 'romgr-q-8',
      lessonId: 'rom-gruendung-republik',
      type: 'two_bucket_sort',
      xpReward: 15,
      prompt: 'Ordne jede Aussage dem Gründungsmythos oder dem Forschungsbefund zu.',
      buckets: [
        { id: 'mythos', label: 'Mythos / Tradition' },
        { id: 'befund', label: 'Forschungsbefund' },
      ],
      items: [
        { id: 'i1', text: 'Wölfin säugt die Zwillinge Romulus und Remus', bucketId: 'mythos' },
        { id: 'i2', text: 'Zusammenwachsen kleiner Hügelsiedlungen am Tiber', bucketId: 'befund' },
        { id: 'i3', text: 'Gründungstag exakt im Jahr 753 v. Chr.', bucketId: 'mythos' },
        { id: 'i4', text: 'Bronzestatue der Wölfin wohl mittelalterlich gegossen', bucketId: 'befund' },
      ],
      explanation:
        'Archäologie und Materialanalysen trennen klar zwischen späteren Ursprungserzählungen und greifbaren Befunden.',
      sourceIds: ['src-romgr-livius', 'src-romgr-lupa'],
    },
    {
      id: 'romgr-q-9',
      lessonId: 'rom-gruendung-republik',
      type: 'pair_matching',
      xpReward: 15,
      prompt: 'Verbinde jedes römische Amt oder Gremium mit seiner Aufgabe.',
      leftLabel: 'Institution',
      rightLabel: 'Funktion',
      pairs: [
        { id: 'm1', left: 'Konsuln', right: 'Zwei jährlich gewählte Spitzenbeamte' },
        { id: 'm2', left: 'Senat', right: 'Beratendes Gremium erfahrener Amtsträger' },
        { id: 'm3', left: 'Volkstribunen', right: 'Schutz- und Vetorecht zugunsten der Plebejer' },
        { id: 'm4', left: 'Zwölftafelgesetz', right: 'Erste schriftliche Fixierung des römischen Rechts' },
      ],
      explanation:
        'Das Zusammenspiel von Beamten, Senat, Volksversammlungen und geschriebenem Recht stabilisierte die Republik über Jahrhunderte.',
      sourceIds: ['src-romgr-bpb'],
    },
  ],
};
