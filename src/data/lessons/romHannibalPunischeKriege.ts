import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Hannibal und die Punischen Kriege (264–146 v. Chr.).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const ROM_HANNIBAL_PUNISCHE_KRIEGE_LESSON: Lesson = {
  id: 'rom-hannibal-punische-kriege',
  civilizationId: 'rom_fruehzeit_republik',
  epochId: 'antike',
  themeId: 'rom',
  orderInCivilization: 2,
  title: 'Hannibal & die Punischen Kriege',
  subtitle: 'Alpenüberquerung, Cannae und der Aufstieg Roms zur Mittelmeermacht',
  periodLabel: '264–146 v. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/rom-karthago-hafen.webp',
  imageAlt:
    'Ruinenanlage der römischen Antoninus-Thermen in Karthago direkt an der Mittelmeerküste Tunesiens mit aufragenden Säulen',
  imageAttribution: {
    credit: 'Institute for the Study of the Ancient World',
    license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Antonine_Baths_at_Carthage.jpg',
  },
  historicalFigure: {
    name: 'Hannibal Barkas',
    role: 'Karthagischer Feldherr im Zweiten Punischen Krieg',
    eraLabel: 'ca. 247–183 v. Chr.',
  },
  sources: [
    {
      id: 'src-pun-polybios',
      author: 'Polybios',
      title: 'Historien',
      passage: 'Bücher 1, 3 und 15 (Punische Kriege, Alpenzug, Cannae, Zama)',
      yearOrPeriod: '2. Jh. v. Chr.',
      note: 'Wichtigste erhaltene antike Quelle zum Ersten und Zweiten Punischen Krieg; zeitnah verfasst, aber mit prorömischer Perspektive.',
    },
    {
      id: 'src-pun-plutarch',
      author: 'Plutarch',
      title: 'Parallelbiografien: Cato der Ältere',
      passage: 'Kap. 27',
      yearOrPeriod: 'um 100–120 n. Chr.',
      note: 'Überliefert Catos wiederholte Forderung im Senat nach der Zerstörung Karthagos (griechisch überliefert; die lateinische Kurzformel „Ceterum censeo…“ ist neuzeitlich verdichtet).',
    },
    {
      id: 'src-pun-ridley',
      author: 'Ronald T. Ridley',
      title: 'To Be Taken with a Pinch of Salt: The Destruction of Carthage',
      passage: 'Classical Philology 81 (1986), S. 140–146',
      yearOrPeriod: '1986',
      note: 'Weist nach, dass das angebliche Bestreuen Karthagos mit Salz 146 v. Chr. in keiner antiken Quelle belegt ist.',
    },
  ],
  briefingCards: [
    {
      id: 'pun-card-1',
      title: 'Zwei Großmächte um das westliche Mittelmeer',
      yearLabel: '264–241 v. Chr.',
      body: 'Im 3. Jahrhundert v. Chr. traf die junge Landmacht Rom auf die phönizisch geprägte Handels- und Seemacht Karthago. Im Ersten Punischen Krieg (264–241 v. Chr.) um Sizilien baute Rom erstmals in großem Stil eine eigene Kriegsflotte auf. Der römische Sieg verschob das Gleichgewicht — und zwang Karthago zur Expansion in Spanien.',
      keyTakeaway:
        'Der Konflikt um Sizilien machte Rom zur Seemacht und legte den Grundstein für den noch härteren zweiten Krieg.',
      sourceIds: ['src-pun-polybios'],
    },
    {
      id: 'pun-card-2',
      title: 'Hannibal überquert die Alpen',
      yearLabel: '218 v. Chr.',
      body: 'Als der Zweite Punische Krieg (218–201 v. Chr.) ausbrach, wählte Hannibal den riskanten Landweg von Spanien durch Südgallien über die Alpen nach Italien, um Rom im eigenen Kernland zu überraschen. Sein Heer verlor auf dem Marsch viele Männer und den Großteil der Kriegselefanten — dennoch errang er auf italienischem Boden sensationelle Siege.',
      keyTakeaway:
        'Hannibals Zug durchbrach die strategischen Erwartungen Roms, doch das Fehlen einer Belagerungsbasis in Italien blieb sein Problem.',
      uncertainty: {
        summary: 'Welchen Alpenpass Hannibal genau nahm, ist bis heute nicht endgültig geklärt.',
        details:
          'Diskutiert werden unter anderem der Col de la Traversette, der Col du Clapier und der Col du Montgenèvre. Auch die überlieferten Zahlen seiner Truppen und Elefanten schwanken zwischen den antiken Autoren stark.',
        sourceIds: ['src-pun-polybios'],
      },
      sourceIds: ['src-pun-polybios'],
    },
    {
      id: 'pun-card-3',
      title: 'Cannae, Ermattungsstrategie und Zama',
      yearLabel: '216–202 v. Chr.',
      body: 'Bei Cannae (216 v. Chr.) kesselte Hannibal eine numerisch überlegene römische Armee mit einer Doppelumfassung ein und fügte Rom eine seiner schwersten Niederlagen zu. Doch Rom gab nicht auf: Quintus Fabius Maximus setzte auf vorsichtiges Hinhalten statt offener Schlacht, bevor Publius Cornelius Scipio den Krieg nach Nordafrika trug und Hannibal 202 v. Chr. bei Zama besiegte.',
      keyTakeaway:
        'Rom gewann weniger durch eine einzelne Brillanzleistung als durch Ausdauer, hohe Mobilisierbarkeit und Verlagerung des Kriegsschauplatzes.',
      sourceIds: ['src-pun-polybios'],
    },
    {
      id: 'pun-card-4',
      title: '146 v. Chr. — und der Mythos vom Salz',
      yearLabel: '146 v. Chr.',
      body: 'Nach dem Dritten Punischen Krieg (149–146 v. Chr.) eroberten römische Truppen Karthago vollständig, zerstörten die Stadt und versklavten die Überlebenden; später entstand an gleicher Stelle eine römische Kolonie (zu sehen etwa in den jüngeren Antoninus-Thermen). Das populäre Bild, Rom habe den Boden mit Salz unfruchtbar gemacht, stammt jedoch erst aus der Neuzeit.',
      keyTakeaway:
        'Die Zerstörung Karthagos 146 v. Chr. war real und grausam — die Erzählung vom ausgestreuten Salz ist ein späterer Mythos.',
      uncertainty: {
        summary: 'Die bekannte lateinische Formel „Ceterum censeo…“ ist nicht wörtlich antik überliefert.',
        details:
          'Plutarch (Cato 27) gibt Catos Redeschluss auf Griechisch wieder; die eingängige lateinische Kurzformel „Ceterum censeo Carthaginem esse delendam“ prägten erst spätere Jahrhunderte.',
        sourceIds: ['src-pun-plutarch', 'src-pun-ridley'],
      },
      sourceIds: ['src-pun-plutarch', 'src-pun-ridley'],
    },
  ],
  questions: [
    {
      id: 'pun-q-1',
      lessonId: 'rom-hannibal-punische-kriege',
      type: 'multiple_choice',
      xpReward: 10,
      prompt:
        'Welche Strategie setzte der römische Feldherr Quintus Fabius Maximus nach den schweren Niederlagen gegen Hannibal ein?',
      options: [
        {
          id: 'a',
          text: 'Vorsichtiges Hinhalten und Stören der Versorgung statt offener Feldschlachten',
        },
        {
          id: 'b',
          text: 'Sofortiger Friedensvertrag unter Abtretung Italiens an Karthago',
        },
        {
          id: 'c',
          text: 'Frontalangriff auf die Alpenpässe mitten im Hochwinter',
        },
        {
          id: 'd',
          text: 'Auflösung der Legionen zugunsten reiner Söldnerflotten',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die sogenannte „Fabianische Taktik“ vermied offene Schlachten gegen den taktisch überlegenen Hannibal und zermürbte stattdessen seine Versorgungslinien.',
      sourceIds: ['src-pun-polybios'],
    },
    {
      id: 'pun-q-2',
      lessonId: 'rom-hannibal-punische-kriege',
      type: 'fact_or_myth',
      xpReward: 10,
      prompt: 'Prüfe die folgende Aussage zur Zerstörung Karthagos 146 v. Chr.:',
      statement:
        'Nach der Eroberung Karthagos 146 v. Chr. ließ der römische Senat die Ruinen mit großen Mengen Salz bestreuen, damit dort nie wieder etwas wachsen könne.',
      isFact: false,
      explanation:
        'Mythos: Antike Berichte zu 146 v. Chr. erwähnen kein Versalzen des Bodens. Der Historiker Ronald T. Ridley (1986) zeigte, dass diese Geschichte erst im 19./20. Jahrhundert populär wurde.',
      sourceIds: ['src-pun-ridley'],
    },
    {
      id: 'pun-q-3',
      lessonId: 'rom-hannibal-punische-kriege',
      type: 'timeline_order',
      xpReward: 15,
      prompt: 'Bringe diese vier Stationen der Punischen Kriege in die richtige Reihenfolge.',
      items: [
        { id: 'zama', label: 'Schlacht bei Zama (Sieg Scipios)', year: -202, yearLabel: '202 v. Chr.' },
        { id: 'alpen', label: 'Hannibals Alpenüberquerung', year: -218, yearLabel: '218 v. Chr.' },
        { id: 'ende', label: 'Zerstörung Karthagos', year: -146, yearLabel: '146 v. Chr.' },
        { id: 'cannae', label: 'Schlacht bei Cannae', year: -216, yearLabel: '216 v. Chr.' },
      ],
      correctOrderIds: ['alpen', 'cannae', 'zama', 'ende'],
      explanation:
        'Hannibal überquerte 218 v. Chr. die Alpen, siegte 216 v. Chr. bei Cannae, unterlag 202 v. Chr. bei Zama; 146 v. Chr. fiel Karthago endgültig.',
      sourceIds: ['src-pun-polybios'],
    },
    {
      id: 'pun-q-4',
      lessonId: 'rom-hannibal-punische-kriege',
      type: 'year_slider',
      xpReward: 15,
      prompt:
        'In welchem Jahr vor Christus fügte Hannibal den römischen Legionen bei Cannae eine vernichtende Einkesselung zu?',
      minYear: -265,
      maxYear: -140,
      correctYear: -216,
      exactTolerance: 3,
      partialTolerance: 12,
      step: 1,
      explanation:
        'Die Schlacht bei Cannae fand im Sommer 216 v. Chr. statt und gilt bis heute als klassisches Beispiel einer Doppelumfassung.',
      sourceIds: ['src-pun-polybios'],
    },
    {
      id: 'pun-q-5',
      lessonId: 'rom-hannibal-punische-kriege',
      type: 'cause_effect',
      xpReward: 15,
      prompt: 'Ordne Ereignis und Folge in den Punischen Kriegen einander zu.',
      pairs: [
        {
          id: 'p1',
          cause: 'Erster Punischer Krieg um die Insel Sizilien',
          effect: 'Rom baut erstmals eine große Kriegsflotte auf',
        },
        {
          id: 'p2',
          cause: 'Scipio setzt mit römischen Truppen nach Nordafrika über',
          effect: 'Karthago ruft Hannibal aus Italien zurück (Zama 202 v. Chr.)',
        },
        {
          id: 'p3',
          cause: 'Roms Siege im Ersten und Zweiten Punischen Krieg',
          effect: 'Rom steigt zur führenden Macht im westlichen Mittelmeer auf',
        },
      ],
      explanation:
        'Die drei Kriege gegen Karthago verwandelten den italischen Stadtstaat in ein mediterranes Großreich.',
      sourceIds: ['src-pun-polybios'],
    },
    {
      id: 'pun-q-6',
      lessonId: 'rom-hannibal-punische-kriege',
      type: 'image_choice',
      xpReward: 15,
      prompt:
        'Diese Silbermünze (213–210 v. Chr., heute British Museum) zeigt einen afrikanischen Elefanten auf einem punischen Gepräge. Worauf verweist sie historisch?',
      imageSrc: 'images/rom-punische-muenze.webp',
      imageAlt:
        'Antike karthagische Silbermünze (Schekel) vor blauem Textilgrund mit einem deutlich geprägten afrikanischen Elefanten im Profil',
      imageCaption: 'Karthagischer Silberschekel (ca. 213–210 v. Chr., British Museum)',
      imageAttribution: {
        credit: 'ArchaiOptix',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Carthago_-_213-210_BC_-_silver_shekel_-_head_of_Melqart_-_elefant_-_London_BM_TC-p74-42-Pan.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Auf die finanzielle und militärische Kriegsführung Karthagos während des Zweiten Punischen Kriegs',
        },
        {
          id: 'b',
          text: 'Auf den Bau der Pyramiden von Gizeh im Alten Reich',
        },
        {
          id: 'c',
          text: 'Auf die Münzreform Karls des Großen im Jahr 794 n. Chr.',
        },
        {
          id: 'd',
          text: 'Auf eine britische Eisenbahnmedaille des 19. Jahrhunderts',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die karthagische Silberschekel-Prägung aus der Zeit des Zweiten Punischen Kriegs nutzte den afrikanischen Elefanten als markantes Herrschafts- und Militärsymbol.',
      sourceIds: ['src-pun-polybios'],
    },
    {
      id: 'pun-q-7',
      lessonId: 'rom-hannibal-punische-kriege',
      type: 'cloze_chips',
      xpReward: 15,
      prompt: 'Ergänze die beiden entscheidenden Schlachtorte des Zweiten Punischen Kriegs.',
      segments: [
        'Hannibals größter Triumph gelang 216 v. Chr. bei ',
        ', doch 202 v. Chr. siegte Scipio in Nordafrika bei ',
        '.',
      ],
      gaps: [
        { id: 'g1', correctChipId: 'cannae' },
        { id: 'g2', correctChipId: 'zama' },
      ],
      chips: [
        { id: 'cannae', text: 'Cannae' },
        { id: 'zama', text: 'Zama' },
        { id: 'marathon', text: 'Marathon' },
        { id: 'actium', text: 'Actium' },
      ],
      explanation:
        'Cannae (216 v. Chr.) war Roms schwerste Niederlage, Zama (202 v. Chr.) brachte die Entscheidung gegen Hannibal.',
      sourceIds: ['src-pun-polybios'],
    },
    {
      id: 'pun-q-8',
      lessonId: 'rom-hannibal-punische-kriege',
      type: 'odd_one_out',
      xpReward: 10,
      prompt: 'Welcher Begriff passt NICHT zu den Punischen Kriegen?',
      categoryHint: 'Rom vs. Karthago (264–146 v. Chr.)',
      options: [
        { id: 'o1', text: 'Hannibal Barkas' },
        { id: 'o2', text: 'Scipio Africanus' },
        { id: 'o3', text: 'Fabianische Taktik' },
        { id: 'o4', text: 'Ostrakismos (Scherbengericht)' },
      ],
      oddOptionId: 'o4',
      explanation:
        'Das Scherbengericht (Ostrakismos) gehörte zur klassischen Demokratie Athens im 5. Jahrhundert v. Chr., nicht zu den Punischen Kriegen.',
      sourceIds: ['src-pun-polybios'],
    },
    {
      id: 'pun-q-9',
      lessonId: 'rom-hannibal-punische-kriege',
      type: 'quote_detective',
      xpReward: 15,
      prompt: 'Wie ist der berühmte Satz „Ceterum censeo Carthaginem esse delendam“ quellenkritisch einzuordnen?',
      quote: '„Im Übrigen bin ich der Meinung, dass Karthago zerstört werden muss.“',
      options: [
        {
          id: 'a',
          text: 'Spätere lateinische Verdichtung von Catos bei Plutarch auf Griechisch überlieferter Forderung',
        },
        {
          id: 'b',
          text: 'Wörtlicher Satz aus einem erhaltenen Tagebuch Hannibals',
        },
        {
          id: 'c',
          text: 'Inschrift auf den Antoninus-Thermen nach dem Ersten Weltkrieg',
        },
        {
          id: 'd',
          text: 'Fehlzitat aus den Briefen Plinius’ des Jüngeren über Pompeji',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Catos beharrliche Forderung im Senat ist bei Plutarch (Cato 27) belegt — die heute gängige knappe lateinische Formel entstand jedoch erst als spätere Verdichtung.',
      uncertainty: {
        summary: 'Der exakte historische Wortlaut im Senat ist nicht wörtlich überliefert.',
        sourceIds: ['src-pun-plutarch'],
      },
      sourceIds: ['src-pun-plutarch'],
    },
  ],
};
