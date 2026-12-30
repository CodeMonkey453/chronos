import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Augustus, Kaiserzeit und Alltag in Rom (27 v. Chr. – ca. 2. Jh. n. Chr.).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const ROM_AUGUSTUS_KAISERZEIT_LESSON: Lesson = {
  id: 'rom-augustus-kaiserzeit',
  civilizationId: 'rom_kaiserzeit',
  epochId: 'antike',
  themeId: 'rom',
  orderInCivilization: 1,
  title: 'Augustus, Kaiserzeit & Alltag in Rom',
  subtitle: 'Principat, Insulae, Thermopolia und das Prinzip „Brot und Spiele“',
  periodLabel: '27 v. Chr. – ca. 180 n. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/rom-augustus-prima-porta.webp',
  imageAlt:
    'Marmorstatue des römischen Kaisers Augustus von Prima Porta im Feldherrnpanzer mit ausgestrecktem rechtem Arm',
  imageAttribution: {
    credit: 'Justin Benttinen',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Augustus_of_Prima_Porta.jpg',
  },
  historicalFigure: {
    name: 'Augustus (Gaius Octavius)',
    role: 'Erster römischer Princeps (Kaiser)',
    eraLabel: '63 v. Chr. – 14 n. Chr.',
  },
  sources: [
    {
      id: 'src-aug-resgestae',
      author: 'Augustus',
      title: 'Res Gestae Divi Augusti',
      passage: 'Kap. 34 (Übertragung der res publica, Titel Augustus, auctoritas)',
      yearOrPeriod: '14 n. Chr.',
      note: 'Politische Selbstdarstellung des ersten Kaisers; betont republikanische Formen, obwohl er faktisch die Monarchie begründete.',
    },
    {
      id: 'src-aug-juvenal',
      author: 'Juvenal (Decimus Iunius Iuvenalis)',
      title: 'Satiren',
      passage: '10,81 („panem et circenses“) und 3,190–211 (Insulae)',
      yearOrPeriod: 'frühes 2. Jh. n. Chr.',
      note: 'Satirisch überspitzte Gesellschaftskritik zum Großstadtalltag, Mietskasernenbränden und öffentlicher Versorgung.',
    },
    {
      id: 'src-aug-ostia',
      author: 'Parco Archeologico di Ostia Antica',
      title: 'Dokumentation zum Thermopolium der Via di Diana',
      passage: 'Regio I, Insula II, 5 (Garküche mit Theke und Dolia)',
      yearOrPeriod: '2. Jh. n. Chr. (Grabungsbefund)',
      note: 'Zeigt die alltägliche Straßenverpflegung einfacher Haushalte ohne eigene Küche.',
    },
  ],
  briefingCards: [
    {
      id: 'aug-card-1',
      title: 'Republik auf dem Papier, Monarchie in der Praxis',
      yearLabel: '27 v. Chr.',
      body: 'Nach den Bürgerkriegen besiegte Caesars Adoptivsohn Octavian seine Gegner und inszenierte 27 v. Chr. eine kluge Neuordnung: Er gab dem Senat formal die Republik zurück, erhielt den Ehrentitel „Augustus“ („der Erhabene“) und bündelte dennoch Militärbefehl, Finanzen und Vetorechte in seiner Hand. Dieses System heißt heute Principat.',
      keyTakeaway:
        'Augustus vermied den verhassten Königstitel und sicherte seine Alleinherrschaft unter dem Mantel alter republikanischer Ämter.',
      uncertainty: {
        summary: 'Die Res Gestae sind politische Eigenwerbung, keine neutrale Chronik.',
        details:
          'Wenn Augustus schreibt, er habe ab 27 v. Chr. an Amtsgewalt (potestas) nicht mehr besessen als seine Kollegen, aber durch Ansehen (auctoritas) alle überragt, verschleiert er geschickt die reale Machtverteilung.',
        sourceIds: ['src-aug-resgestae'],
      },
      sourceIds: ['src-aug-resgestae'],
    },
    {
      id: 'aug-card-2',
      title: 'Wohnen in der Metropole: Insulae',
      yearLabel: '1.–2. Jh. n. Chr.',
      body: 'Während wohlhabende Familien ruhige Atriumhäuser bewohnten, lebte die Mehrheit der einfachen Stadtbevölkerung in mehrstöckigen Mietshäusern, den Insulae. Die oberen Stockwerke waren eng, zugig, ohne fließendes Wasser und anfällig für Brände und Einstürze — Dichter wie Juvenal spotteten bitter über wackelige Holzwände.',
      keyTakeaway:
        'Rom war nicht nur Marmor und Triumphbogen, sondern für die meisten Einwohner eine laute, dichte Mietskasernen-Stadt.',
      uncertainty: {
        summary: 'Die exakte Einwohnerzahl Roms ist nicht gezählt, sondern geschätzt.',
        details:
          'Die Forschung rechnet für die frühe Kaiserzeit meist mit etwa 800.000 bis 1 Million Menschen, gestützt auf Getreidelisten, Wasserversorgung und Wohnraumdichte.',
        sourceIds: ['src-aug-juvenal'],
      },
      sourceIds: ['src-aug-juvenal'],
    },
    {
      id: 'aug-card-3',
      title: 'Thermopolium: Die Garküche an der Ecke',
      yearLabel: 'Alltag in Ostia & Pompeji',
      body: 'Weil offenes Feuer in engen Holzmöbeln und Dachgeschossen lebensgefährlich war, besaßen viele einfache Wohnungen in den Insulae keine eigene Küche. Stattdessen holten sich Bewohner warme Speisen, Eintöpfe und Wein in Straßen-Garküchen (Thermopolia), deren gemauerte Theken mit eingelassenen Tongefäßen (Dolia) in Ostia und Pompeji erhalten sind.',
      keyTakeaway:
        'Auswärts essen war in römischen Städten kein Luxus, sondern praktische Alltagsversorgung für Menschen ohne eigene Feuerstelle.',
      sourceIds: ['src-aug-ostia', 'src-aug-juvenal'],
    },
    {
      id: 'aug-card-4',
      title: '„Panem et circenses“ und Pax Romana',
      yearLabel: '1.–2. Jh. n. Chr.',
      body: 'Um eine Millionenstadt ruhig zu halten, garantierten die Kaiser billiges oder kostenloses Getreide (annona), Wasser über Aquädukte, öffentliche Thermen und aufwendige Wagenrennen oder Arenakämpfe. Der Satiriker Juvenal prägte dafür die berühmte Wendung „panem et circenses“ — Brot und Spiele.',
      keyTakeaway:
        'Die „Pax Romana“ brachte im Kernland relative Stabilität und Handel, stützte sich aber auf Militär, Steuerdruck und gezielte Versorgungspolitik.',
      sourceIds: ['src-aug-juvenal', 'src-aug-resgestae'],
    },
  ],
  questions: [
    {
      id: 'aug-q-1',
      lessonId: 'rom-augustus-kaiserzeit',
      type: 'multiple_choice',
      xpReward: 10,
      prompt:
        'Warum wird die Herrschaftsform des Augustus als „Principat“ und nicht als offene Königsherrschaft bezeichnet?',
      options: [
        {
          id: 'a',
          text: 'Er ließ republikanische Ämter formal weiterbestehen und trat offiziell als „Erster Bürger“ (princeps) auf',
        },
        {
          id: 'b',
          text: 'Er schaffte den Senat sofort ab und ließ ein Parlament nach heutigem Muster wählen',
        },
        {
          id: 'c',
          text: 'Er regierte nur ein einzelnes Jahr und kehrte dann in den Ruhestand zurück',
        },
        {
          id: 'd',
          text: 'Er überließ die gesamte Armee dauerhaft unabhängigen Provinzräten',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Augustus mied den verhassten Königstitel (rex) und vereinte entscheidende Vollmachten faktisch hinter einer republikanischen Fassade.',
      sourceIds: ['src-aug-resgestae'],
    },
    {
      id: 'aug-q-2',
      lessonId: 'rom-augustus-kaiserzeit',
      type: 'fact_or_myth',
      xpReward: 10,
      prompt: 'Prüfe die folgende Aussage zum Alltag in römischen Großstädten:',
      statement:
        'Viele einfache Römer in mehrstöckigen Mietshäusern (Insulae) hatten keine eigene Küche und holten sich warme Mahlzeiten in Straßen-Garküchen (Thermopolia).',
      isFact: true,
      explanation:
        'Fakt: Archäologische Befunde in Ostia Antica und Pompeji zeigen gemauerte Theken mit eingelassenen Vorratsgefäßen; in engen oberen Mietwohnungen war offenes Herdfeuer wegen Brandgefahr meist nicht vorhanden.',
      sourceIds: ['src-aug-ostia', 'src-aug-juvenal'],
    },
    {
      id: 'aug-q-3',
      lessonId: 'rom-augustus-kaiserzeit',
      type: 'timeline_order',
      xpReward: 15,
      prompt: 'Ordne diese Ereignisse rund um den Übergang zur Kaiserzeit chronologisch.',
      items: [
        { id: 'tod', label: 'Tod des Augustus (Res Gestae)', year: 14, yearLabel: '14 n. Chr.' },
        { id: 'caesar', label: 'Ermordung Gaius Iulius Caesars', year: -44, yearLabel: '44 v. Chr.' },
        { id: 'titel', label: 'Octavian erhält den Ehrentitel Augustus', year: -27, yearLabel: '27 v. Chr.' },
      ],
      correctOrderIds: ['caesar', 'titel', 'tod'],
      explanation:
        'Nach Caesars Tod 44 v. Chr. setzte sich Octavian durch, begründete 27 v. Chr. das Principat und starb 14 n. Chr.',
      sourceIds: ['src-aug-resgestae'],
    },
    {
      id: 'aug-q-4',
      lessonId: 'rom-augustus-kaiserzeit',
      type: 'year_slider',
      xpReward: 15,
      prompt:
        'In welchem Jahr vor Christus erhielt Octavian vom Senat den Ehrentitel „Augustus“ — der traditionelle Beginn des Principats?',
      minYear: -60,
      maxYear: 30,
      correctYear: -27,
      exactTolerance: 3,
      partialTolerance: 10,
      step: 1,
      explanation:
        '27 v. Chr. gilt als Geburtsstunde der römischen Kaiserzeit unter dem Titel Augustus.',
      sourceIds: ['src-aug-resgestae'],
    },
    {
      id: 'aug-q-5',
      lessonId: 'rom-augustus-kaiserzeit',
      type: 'cause_effect',
      xpReward: 15,
      prompt: 'Verbinde Merkmal des römischen Alltags mit seiner praktischen Ursache.',
      pairs: [
        {
          id: 'p1',
          cause: 'Hohe Brandgefahr in engen hölzernen Mietshäusern',
          effect: 'Viele Bewohner nutzen öffentliche Garküchen (Thermopolia)',
        },
        {
          id: 'p2',
          cause: 'Sicherung von Ruhe in einer wachsenden Millionenstadt',
          effect: 'Getreideversorgung (annona) und finanzierte Großspiele',
        },
        {
          id: 'p3',
          cause: 'Erinnerung an den Hass gegen den alten Königstitel',
          effect: 'Augustus kleidet seine Alleinherrschaft in republikanische Titel',
        },
      ],
      explanation:
        'Sowohl Herrschaftssicherung als auch Stadtalltag reagierten direkt auf die Enge und Vorgeschichte Roms.',
      sourceIds: ['src-aug-juvenal', 'src-aug-ostia', 'src-aug-resgestae'],
    },
    {
      id: 'aug-q-6',
      lessonId: 'rom-augustus-kaiserzeit',
      type: 'image_choice',
      xpReward: 15,
      prompt:
        'Diese Aufnahme stammt aus Ostia Antica (2. Jh. n. Chr.). Was ist im vorderen Teil des Raums mit der Theke und dem runden Tongefäß im Boden erhalten?',
      imageSrc: 'images/rom-ostia-thermopolium.webp',
      imageAlt:
        'Innenraum eines antiken Thermopoliums in Ostia Antica mit gemauerter Ziegeltheke links und einem in den Boden eingelassenen runden Tongefäß rechts',
      imageCaption: 'Thermopolium in Ostia Antica (Via di Diana)',
      imageAttribution: {
        credit: 'sailko',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ostia,_Thermopolium_01.JPG',
      },
      options: [
        {
          id: 'a',
          text: 'Ein Thermopolium — eine römische Straßen-Garküche mit eingelassenen Vorratsgefäßen',
        },
        {
          id: 'b',
          text: 'Ein mittelalterliches Skriptorium zum Abschreiben von Pergamentbüchern',
        },
        {
          id: 'c',
          text: 'Eine frühe Dampfmaschinenhalle der Industriellen Revolution',
        },
        {
          id: 'd',
          text: 'Ein pharaonischer Grabtempel im Nildelta',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'In den gemauerten Theken und Dolia eines Thermopoliums wurden Speisen, Öl, Wein und warme Gerichte für die Stadtbevölkerung bereitgehalten.',
      sourceIds: ['src-aug-ostia'],
    },
    {
      id: 'aug-q-7',
      lessonId: 'rom-augustus-kaiserzeit',
      type: 'two_bucket_sort',
      xpReward: 15,
      prompt: 'Ordne die Begriffe dem kaiserzeitlichen Machtprinzip oder dem einfachen Stadtalltag zu.',
      buckets: [
        { id: 'macht', label: 'Principat & Macht' },
        { id: 'alltag', label: 'Stadtalltag' },
      ],
      items: [
        { id: 'i1', text: 'auctoritas (überlegenes politisches Ansehen)', bucketId: 'macht' },
        { id: 'i2', text: 'Insula (mehrstöckiges Mietshaus)', bucketId: 'alltag' },
        { id: 'i3', text: 'Thermopolium (Straßen-Garküche)', bucketId: 'alltag' },
        { id: 'i4', text: 'Ehrentitel Augustus (27 v. Chr.)', bucketId: 'macht' },
      ],
      explanation:
        'Politische Inszenierung und harter Großstadtalltag prägten die römische Kaiserzeit gleichermaßen.',
      sourceIds: ['src-aug-resgestae', 'src-aug-ostia'],
    },
    {
      id: 'aug-q-8',
      lessonId: 'rom-augustus-kaiserzeit',
      type: 'pair_matching',
      xpReward: 15,
      prompt: 'Ordne den lateinischen Fachbegriff seiner deutschen Bedeutung zu.',
      leftLabel: 'Begriff',
      rightLabel: 'Bedeutung',
      pairs: [
        { id: 'm1', left: 'Insula', right: 'Mehrstöckiges städtisches Mietshaus' },
        { id: 'm2', left: 'Thermopolium', right: 'Garküche mit gemauerter Theke' },
        { id: 'm3', left: 'annona', right: 'Staatlich organisierte Getreideversorgung' },
        { id: 'm4', left: 'princeps', right: '„Erster Bürger“ — Titel des Augustus' },
      ],
      explanation:
        'Diese vier Begriffe sind Schlüsselwörter zum Verständnis der römischen Großstadt- und Herrschaftsordnung.',
      sourceIds: ['src-aug-resgestae', 'src-aug-ostia', 'src-aug-juvenal'],
    },
    {
      id: 'aug-q-9',
      lessonId: 'rom-augustus-kaiserzeit',
      type: 'quote_detective',
      xpReward: 15,
      prompt: 'Welcher antike Autor prägte die kritische Wendung „panem et circenses“?',
      quote: '„Zwei Dinge nur wünscht sich das Volk noch sehnlich: Brot und Spiele!“',
      options: [
        {
          id: 'a',
          text: 'Juvenal in seinen Satiren (10,81, frühes 2. Jh. n. Chr.)',
        },
        {
          id: 'b',
          text: 'Augustus selbst als Gesetzestext der Res Gestae',
        },
        {
          id: 'c',
          text: 'Hannibal vor dem Alpenzug 218 v. Chr.',
        },
        {
          id: 'd',
          text: 'Martin Luther in den 95 Thesen von 1517',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Formel stammt aus Juvenals zehnter Satire — sie ist eine überspitzte Kritik an der politischen Entmachtung der römischen Bürgerschaft.',
      sourceIds: ['src-aug-juvenal'],
    },
  ],
};
