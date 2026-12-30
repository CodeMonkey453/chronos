import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion 1: Caesar und der Rubikon (49 v. Chr.).
 * Alle Jahresangaben v. Chr. sind negative Ganzzahlen; Jahr 0 existiert nicht.
 */
export const CAESAR_RUBIKON_LESSON: Lesson = {
  id: 'caesar-rubikon',
  civilizationId: 'rom_republik',
  epochId: 'antike',
  themeId: 'rom',
  orderInCivilization: 1,
  title: 'Caesar und der Rubikon',
  subtitle: 'Grenzübertritt, Bürgerkrieg und die Grenzen unserer Quellen',
  periodLabel: '49 v. Chr.',
  estimatedMinutes: 6,
  historicalFigure: {
    name: 'Gaius Iulius Caesar',
    role: 'Feldherr, Politiker und späterer Diktator',
    eraLabel: '100–44 v. Chr.',
  },
  imageSrc: 'images/caesar-tusculum.webp',
  imageAlt:
    'Römisches Marmorporträt (sogenannter Typus Tusculum) eines älteren Mannes mit zurückweichendem Haar, Falten auf Stirn und Hals, gedeutet als zeitnahes Bildnis Gaius Iulius Caesars',
  imageAttribution: {
    credit: 'Ángel M. Felicísimo from Mérida, España',
    license: 'Public domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Retrato_de_Julio_C%C3%A9sar_(26724093101)_(cropped).jpg',
  },
  sources: [
    {
      id: 'src-caesar-sueton',
      author: 'Sueton (Gaius Suetonius Tranquillus)',
      title: 'Divus Iulius',
      passage: 'Kap. 32',
      yearOrPeriod: 'ca. 120 n. Chr.',
      note: 'Kaiserbiografie; überliefert die Zögernszene am Rubikon und das lateinische Zitat „iacta alea est“ bzw. im gängigen Wortlaut „Alea iacta est“.',
    },
    {
      id: 'src-caesar-plutarch',
      author: 'Plutarch',
      title: 'Parallelbiografien: Caesar / Pompeius',
      passage: 'Caesar 32; Pompeius 60,2',
      yearOrPeriod: 'um 100–120 n. Chr.',
      note: 'Überliefert den Ausspruch vor dem Übergang auf Griechisch („anerriphthō kybos“), als Anspielung auf den Komödiendichter Menander.',
    },
    {
      id: 'src-caesar-bc',
      author: 'Gaius Iulius Caesar',
      title: 'Bellum Civile (Der Bürgerkrieg)',
      passage: '1,7–8',
      yearOrPeriod: 'ca. 49–45 v. Chr.',
      note: 'Zeitgenössische Eigendarstellung Caesars; genaue Abfassungs- und Publikationszeit sind in der Forschung diskutiert. Erwähnt weder den Rubikon noch den berühmten Ausspruch.',
    },
    {
      id: 'src-caesar-crawford',
      author: 'Michael H. Crawford',
      title: 'Roman Republican Coinage',
      passage: 'Nr. 443/1 (Elefanten-Denar Caesars, 49/48 v. Chr.)',
      yearOrPeriod: '1974',
      note: 'Standardkatalog der republikanischen Münzprägung Roms; dokumentiert die mobile Feldprägung zu Beginn des Bürgerkriegs.',
    },
  ],
  briefingCards: [
    {
      id: 'caesar-card-1',
      title: 'Machtkampf in der späten Republik',
      yearLabel: '50–49 v. Chr.',
      body: 'Nach acht Jahren Krieg in Gallien verfügte Gaius Iulius Caesar über erfahrene Legionen und großen politischen Rückhalt. Eine Senatsmehrheit um seinen früheren Verbündeten Gnaeus Pompeius fürchtete seine Rückkehr als unantastbarer Feldherr. Anfang Januar 49 v. Chr. verabschiedete der Senat den Notstandsbeschluss (senatus consultum ultimum) und forderte Caesar auf, sein Kommando niederzulegen. Für Caesar drohte eine Rückkehr als Privatmann mit politischen Anklagen und dem Verlust seiner Stellung.',
      keyTakeaway:
        'Der Konflikt eskalierte zwischen einem bewaffneten Statthalter und einer Senatsmehrheit, die ihre republikanische Kontrolle bedroht sah.',
      audioSrc: 'audio/caesar-card-1.mp3',
      sourceIds: ['src-caesar-bc', 'src-caesar-plutarch'],
    },
    {
      id: 'caesar-card-2',
      title: 'Der Grenzfluss und die Nacht des Übergangs',
      yearLabel: 'Januar 49 v. Chr.',
      body: 'Der Rubikon markierte die Nordostgrenze des römischen Kernlands Italien zur Provinz Gallia cisalpina. Ein Feldherr durfte seine Provinz nicht ohne Auftrag des Senats bewaffnet verlassen. Als Caesar in der Nacht vom 10. auf den 11. Januar 49 v. Chr. den Fluss mit einer Legion überquerte, überschritt er eine rechtliche und politische Grenze: Dieser Schritt eröffnete den offenen Bürgerkrieg und führte direkt nach Ariminum (Rimini).',
      keyTakeaway:
        'Militärisch war der Rubikon unbedeutend; entscheidend war sein Status als rechtliche Grenze Italiens.',
      audioSrc: 'audio/caesar-card-2.mp3',
      uncertainty: {
        summary: 'Flusslauf und Kalenderdatum sind nicht so eindeutig, wie es spätere Darstellungen nahelegen.',
        details:
          'Welcher heutige Bach genau dem antiken Rubikon entsprach, ist bis heute umstritten; erst ein Dekret unter Benito Mussolini benannte 1933 den Fluss Fiumicino offiziell in „Rubicone“ um. Zudem wich der vor-julianische römische Kalender stark vom Sonnenjahr ab: Das überlieferte Datum Januar 49 v. Chr. lag astronomisch im Spätherbst (etwa Ende November) 50 v. Chr.',
        sourceIds: ['src-caesar-sueton', 'src-caesar-plutarch'],
      },
      sourceIds: ['src-caesar-sueton', 'src-caesar-plutarch'],
    },
    {
      id: 'caesar-card-3',
      audioSrc: 'audio/card-caesar-card-3.mp3',
      title: '„Alea iacta est“: Eigenbericht versus Biografie',
      yearLabel: 'ca. 49 v. Chr. / 2. Jh. n. Chr.',
      body: 'Die weltberühmte Szene mit dem Zögern am Ufer, einer Erscheinung und dem Satz „Der Würfel ist gefallen“ stammt erst aus deutlich späteren Kaiserbiografien. Sueton schrieb rund 170 Jahre nach dem Ereignis auf Latein, Plutarch gab den Ausspruch auf Griechisch als Verszitat des Komödiendichters Menander wieder. In Caesars eigenem Bericht Bellum Civile (1,7–8) fehlen sowohl der Flussname Rubikon als auch das Zitat vollständig — Caesar schildert seinen Einmarsch nach Ariminum sachlich als Reaktion auf die Bedrohung der Volkstribunen.',
      keyTakeaway:
        'Was wir heute für ein unmittelbares Zitat halten, prägen vor allem spätere literarische Darstellungen — nicht Caesars eigener Text.',
      uncertainty: {
        summary: 'Das berühmte Zitat ist zeitgenössisch nicht belegt.',
        details:
          'In Bellum Civile 1,7–8 erwähnt Caesar weder den Rubikon noch „Alea iacta est“. Plutarch überliefert eine griechische Wendung nach Menander, Sueton eine lateinische Fassung. Ob und was Caesar tatsächlich am Ufer sagte, lässt sich quellenkritisch nicht abschließend sichern.',
        sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch'],
      },
      sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch'],
    },
    {
      id: 'caesar-card-4',
      audioSrc: 'audio/card-caesar-card-4.mp3',
      title: 'Folgen für Republik und Zeitrechnung',
      yearLabel: '49–44 v. Chr.',
      body: 'Der Übergang löste einen mehrjährigen Bürgerkrieg aus, der von Italien über Spanien, Griechenland und Ägypten bis nach Nordafrika reichte. Pompeius unterlag und wurde 48 v. Chr. in Ägypten ermordet. Caesar ließ sich schließlich zum Diktator auf Lebenszeit ernennen und stieß Reformen an — darunter den sonnenbasierten Julianischen Kalender, um genau jene Drift zu beseitigen, die zuvor den Jahresanfang verschoben hatte. Am 15. März 44 v. Chr. wurde Caesar von einer Gruppe von Senatoren ermordet.',
      keyTakeaway:
        'Der Bürgerkrieg von 49 v. Chr. beendete die Handlungsfähigkeit der Republik und leitete den Übergang zur Monarchie ein.',
      sourceIds: ['src-caesar-bc', 'src-caesar-sueton'],
    },
  ],
  questions: [
    {
      id: 'caesar-q-1',
      lessonId: 'caesar-rubikon',
      type: 'multiple_choice',
      prompt:
        'Was berichtet Caesar selbst in seinem Werk Bellum Civile (1,7–8) über die Überschreitung des Rubikon?',
      options: [
        {
          id: 'a',
          text: 'Er erwähnt weder den Namen des Flusses noch den Ausspruch „Alea iacta est“.',
        },
        {
          id: 'b',
          text: 'Er zitiert ausführlich eine göttliche Erscheinung am Flussufer.',
        },
        {
          id: 'c',
          text: 'Er nennt ausdrücklich den griechischen Vers Menanders als Grund seines Angriffs.',
        },
        {
          id: 'd',
          text: 'Er datiert das Ereignis exakt nach dem neuen Julianischen Sonnenkalender.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'In Bellum Civile 1,7–8 schildert Caesar den politischen Konflikt mit dem Senat und den Marsch nach Ariminum, ohne den Rubikon oder das berühmte Würfelzitat zu nennen. Erst spätere Autoren wie Sueton und Plutarch formen die bekannte Szene.',
      uncertainty: {
        summary: 'Caesars Eigenbericht ist eine politische Rechtfertigungsschrift.',
        details:
          'Das Schweigen über den Grenzfluss und das Zitat kann sowohl literarische Nüchternheit als auch bewusste politische Zurückhaltung sein, um den Vorwurf des Verfassungsbruchs nicht selbst hervorzuheben.',
        sourceIds: ['src-caesar-bc'],
      },
      sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch'],
      xpReward: 20,
    },
    {
      id: 'caesar-q-2',
      lessonId: 'caesar-rubikon',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zur Geografie des Rubikon:',
      statement:
        'Der heutige italienische Fluss Rubicone ist zweifelsfrei und durchgehend seit der Antike mit dem Fluss identisch, den Caesar 49 v. Chr. überquerte.',
      isFact: false,
      explanation:
        'Die genaue Lage des antiken Rubikon blieb über Jahrhunderte umstritten, weil sich Flussläufe und Ortsnamen veränderten. Erst 1933 bestimmte ein Dekret unter Benito Mussolini den bis dahin Fiumicino genannten Wasserlauf offiziell zum Rubicone.',
      uncertainty: {
        summary: 'Historische Topografie ohne endgültigen Beweis.',
        details:
          'Neben dem heutigen Rubicone (ehemals Fiumicino) wurden in der Forschung auch benachbarte Bäche wie der Uso als möglicher antiker Grenzfluss diskutiert. Die offizielle Umbenennung von 1933 war eine politische Entscheidung, kein archäologischer Beleg.',
        sourceIds: ['src-caesar-sueton', 'src-caesar-plutarch'],
      },
      sourceIds: ['src-caesar-sueton', 'src-caesar-plutarch'],
      xpReward: 15,
    },
    {
      id: 'caesar-q-3',
      lessonId: 'caesar-rubikon',
      type: 'timeline_order',
      prompt: 'Ordne diese vier Stationen aus dem Umfeld Caesars chronologisch vom frühesten zum spätesten Ereignis.',
      items: [
        {
          id: 'tl-caesar-rubikon',
          label: 'Überschreitung des Rubikon (Beginn des Bürgerkriegs)',
          year: -49,
          yearLabel: '49 v. Chr.',
        },
        {
          id: 'tl-caesar-tod',
          label: 'Ermordung Caesars an den Iden des März',
          year: -44,
          yearLabel: '44 v. Chr.',
        },
        {
          id: 'tl-caesar-gallien',
          label: 'Beginn des Gallischen Krieges',
          year: -58,
          yearLabel: '58 v. Chr.',
        },
        {
          id: 'tl-caesar-alesia',
          label: 'Belagerung und Fall von Alesia',
          year: -52,
          yearLabel: '52 v. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-caesar-gallien',
        'tl-caesar-alesia',
        'tl-caesar-rubikon',
        'tl-caesar-tod',
      ],
      explanation:
        'Der Gallische Krieg begann 58 v. Chr. und fand mit der Belagerung von Alesia 52 v. Chr. seinen militärischen Höhepunkt. Nach dem Übergang über den Rubikon 49 v. Chr. folgte der Bürgerkrieg bis zu Caesars Ermordung am 15. März 44 v. Chr.',
      uncertainty: {
        summary: 'Abweichung zwischen römischem und astronomischem Jahr bei 49 v. Chr.',
        details:
          'Das überlieferte Amtsdatum Januar 49 v. Chr. entspricht durch den Versatz des vor-julianischen Kalenders jahreszeitlich etwa dem Spätherbst 50 v. Chr.',
        sourceIds: ['src-caesar-bc', 'src-caesar-sueton'],
      },
      sourceIds: ['src-caesar-bc', 'src-caesar-sueton'],
      xpReward: 25,
    },
    {
      id: 'caesar-q-4',
      lessonId: 'caesar-rubikon',
      type: 'year_slider',
      prompt:
        'In welchem Jahr wird Caesars Überschreitung des Rubikon nach der historischen Überlieferung angesetzt?',
      minYear: -100,
      maxYear: 50,
      correctYear: -49,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        'Die historische Überlieferung setzt den Übergang auf die Nacht vom 10. auf den 11. Januar 49 v. Chr. an. Beachte: Die Skala überspringt das nicht existierende Jahr 0 — auf 1 v. Chr. folgt unmittelbar 1 n. Chr.',
      uncertainty: {
        summary: 'Vor-julianischer Kalender verschob das tatsächliche Jahreszeitdatum.',
        details:
          'Wegen fehlender Schaltmonate eilte der römische Kalender dem Sonnenjahr Anfang 49 v. Chr. um rund zwei Monate voraus. Astronomisch fand der Übergang daher im Spätherbst (ca. Ende November) 50 v. Chr. statt.',
        sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch'],
      },
      sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch'],
      xpReward: 25,
    },
    {
      id: 'caesar-q-5',
      lessonId: 'caesar-rubikon',
      type: 'cause_effect',
      prompt: 'Ordne jede historische Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-caesar-1',
          cause: 'Senat verhängt Anfang 49 v. Chr. den Notstandsbeschluss gegen Caesar',
          effect: 'Caesar überschreitet mit bewaffneten Truppen die Grenze nach Italien',
        },
        {
          id: 'ce-caesar-2',
          cause: 'Eigenmächtiger Einmarsch eines Statthalters mit Legion in römisches Kernland',
          effect: 'Ausbruch des offenen Bürgerkriegs gegen Pompeius und den Senat',
        },
        {
          id: 'ce-caesar-3',
          cause: 'Versatz des vor-julianischen Kalenders gegenüber dem Sonnenjahr',
          effect: 'Einführung des sonnenbasierten Julianischen Kalenders ab 46/45 v. Chr.',
        },
        {
          id: 'ce-caesar-4',
          cause: 'Caesars Bellum Civile spart Flussname und Würfelzitat aus',
          effect: 'Spätere Biografien (Sueton, Plutarch) prägen das Bild der Szene',
        },
      ],
      explanation:
        'Die vier Paare verknüpfen politische Eskalation, Kriegsausbruch, Kalenderreform und Überlieferungsgeschichte rund um den Januar 49 v. Chr.',
      sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch'],
      xpReward: 30,
    },
    {
      id: 'caesar-q-6',
      lessonId: 'caesar-rubikon',
      type: 'image_choice',
      prompt:
        'Diese Silbermünze (RRC 443/1) wurde 49/48 v. Chr. in großer Zahl zur Besoldung von Caesars Truppen geprägt. Was zeigt die Rückseite rechts?',
      imageSrc: 'images/caesar-elefanten-denar.webp',
      imageAlt:
        'Beide Seiten eines römischen Silberdenars Caesars (RRC 443/1): links ein nach rechts schreitender Elefant über dem Schriftzug CAESAR, rechts vier Priestergeräte (Schöpfkelle, Wedel, Opferbeil und Priestermütze)',
      imageCaption:
        'Elefanten-Denar Caesars (RRC 443/1, 49/48 v. Chr.), Vorder- und Rückseite.',
      imageAttribution: {
        credit: 'The Other 95%',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Caesar_Agustus_Silver_Elephant_Denarius_Reverse_and_Inverse.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Vier Kultgeräte des Pontifex maximus — Symbol von Caesars oberpriesterlicher Autorität.',
        },
        {
          id: 'b',
          text: 'Eine maßstabsgetreue Karte des Flusses Rubikon und der Stadt Ariminum.',
        },
        {
          id: 'c',
          text: 'Die Waffen der römischen Senatoren nach den Iden des März.',
        },
        {
          id: 'd',
          text: 'Das Monogramm eines späteren karolingischen Kaisers.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Auf der Rückseite erscheinen simpulum (Schöpfkelle), aspergillum (Wedel), securis (Opferbeil) und apex (Priestermütze) — die Insignien des Oberpriesteramts (Pontifex maximus), das Caesar seit 63 v. Chr. bekleidete. Ohne sein eigenes Porträt zu zeigen, verbindet die Münze seinen Namen mit religiöser Legitimation und militärischer Macht.',
      uncertainty: {
        summary: 'Die Deutung des vom Elefanten zertretenen Objekts auf der Vorderseite ist umstritten.',
        details:
          'Numismatiker interpretieren das gekrümmte Gebilde unter den Füßen des Elefanten meist entweder als Schlange bzw. Drache oder als keltische Kriegstrompete (Carnyx), die auf Siege in Gallien verweist.',
        sourceIds: ['src-caesar-crawford'],
      },
      sourceIds: ['src-caesar-crawford', 'src-caesar-bc'],
      xpReward: 20,
    },
    {
      id: 'caesar-q-7',
      lessonId: 'caesar-rubikon',
      type: 'image_choice',
      prompt:
        'Dieses Marmorporträt wurde 1825 in Tusculum entdeckt (heute in Turin). Warum gilt es in der Forschung als besonders wichtiges Bildnis Caesars?',
      imageSrc: 'images/caesar-tusculum.webp',
      imageAlt:
        'Marmorbüste des sogenannten Typus Tusculum mit realistischen Alterszügen, markanter Stirn- und Halspartie vor dunklem Hintergrund',
      imageCaption:
        'Marmorporträt Caesars (Typus Tusculum, ca. 50–40 v. Chr.), Musei Reali Turin.',
      imageAttribution: {
        credit: 'Ángel M. Felicísimo from Mérida, España',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Retrato_de_Julio_C%C3%A9sar_(26724093101)_(cropped).jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Es gehört zu den wenigen erhaltenen Porträts, die Caesars Gesichtszüge vermutlich noch zu Lebzeiten oder kurz nach seinem Tod im realistischen Stil der späten Republik überliefern.',
        },
        {
          id: 'b',
          text: 'Es trägt eine von Caesar selbst signierte Inschrift mit dem Satz „Alea iacta est“.',
        },
        {
          id: 'c',
          text: 'Es entstand erst im 19. Jahrhundert als freie Phantasiearbeit nach Sueton.',
        },
        {
          id: 'd',
          text: 'Es wurde nachweislich direkt im Flussbett des heutigen Rubicone geborgen.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Das 1825 in Tusculum ausgegrabene und 1940 wieder als Caesar identifizierte Porträt stimmt in entscheidenden Merkmalen (Kopfform, Haaransatz, Stirn- und Nasenprofil) mit den Münzbildnissen seiner letzten Lebensjahre überein und unterscheidet sich deutlich von später idealisierten Kaiserporträts.',
      uncertainty: {
        summary: 'Ob die konkrete Marmorfassung noch vor 44 v. Chr. entstand, ist nicht völlig sicher.',
        details:
          'Einige Fachleute datieren die erhaltene Büste in die Zeit unmittelbar nach Caesars Tod als Kopie eines zeitgenössischen Bronzeoriginals; zudem ist die Identifikation nicht mit einer Inschrift am Sockel gesichert, sondern beruht auf dem Münzvergleich.',
        sourceIds: ['src-caesar-sueton', 'src-caesar-crawford'],
      },
      sourceIds: ['src-caesar-sueton', 'src-caesar-crawford'],
      xpReward: 20,
    },
    {
      id: 'caesar-q-8',
      lessonId: 'caesar-rubikon',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zur Quellenlage rund um den Rubikon.',
      segments: [
        'In seinem eigenen Bericht ',
        ' erwähnt Caesar weder den Rubikon noch das Zitat „Alea iacta est“; die bekannte Szene erscheint erst deutlich später unter anderem bei ',
        '.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-bc' },
        { id: 'gap-2', correctChipId: 'chip-sueton' },
      ],
      chips: [
        { id: 'chip-bc', text: 'Bellum Civile' },
        { id: 'chip-sueton', text: 'Sueton' },
        { id: 'chip-einhard', text: 'Einhard' },
        { id: 'chip-historien', text: 'Historien' },
        { id: 'chip-herodot', text: 'Herodot' },
      ],
      explanation:
        'In Bellum Civile 1,7–8 nennt Caesar nur den Einmarsch nach Ariminum ohne Flussnamen und ohne Ausspruch. Erst spätere Biografien wie Sueton (Divus Iulius 32, um 120 n. Chr.) und Plutarch formen die dramatische Uferszene.',
      uncertainty: {
        summary: 'Ob Caesar tatsächlich einen Ausspruch am Ufer tat, ist nicht zeitgenössisch belegt.',
        details:
          'Plutarch zitiert die Wendung auf Griechisch nach Menander, Sueton auf Latein — die Quellenkritik kann den genauen Wortlaut nicht abschließend sichern.',
        sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch'],
      },
      sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch'],
      xpReward: 20,
    },
    {
      id: 'caesar-q-9',
      lessonId: 'caesar-rubikon',
      type: 'two_bucket_sort',
      prompt: 'Unterscheide zeitgenössische Belege von späterer Überlieferung.',
      buckets: [
        { id: 'zeitgenoessisch', label: 'Zeitgenössisch belegt' },
        { id: 'spaeter', label: 'Spätere Überlieferung' },
      ],
      items: [
        { id: 'cs-1', text: 'Einmarsch Caesars nach Ariminum', bucketId: 'zeitgenoessisch' },
        { id: 'cs-2', text: 'Notstandsbeschluss des Senats 49 v. Chr.', bucketId: 'zeitgenoessisch' },
        { id: 'cs-3', text: 'Elefanten-Denar (RRC 443/1)', bucketId: 'zeitgenoessisch' },
        { id: 'cs-4', text: 'Ausspruch „Alea iacta est“ bei Sueton', bucketId: 'spaeter' },
        { id: 'cs-5', text: 'Zögernszene am Fluss bei Plutarch', bucketId: 'spaeter' },
      ],
      explanation:
        'Ariminum, der Notstandsbeschluss und der Feldmünztyp RRC 443/1 sind zeitgenössisch belegt. Die berühmte Würfelszene und das Zögern am Ufer stammen erst aus Biografien des frühen 2. Jahrhunderts n. Chr.',
      sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch', 'src-caesar-crawford'],
      xpReward: 20,
    },
    {
      id: 'caesar-q-10',
      lessonId: 'caesar-rubikon',
      type: 'pair_matching',
      prompt: 'Ordne jede Quelle oder Ortsangabe richtig zu.',
      leftLabel: 'Quelle / Begriff',
      rightLabel: 'Einordnung',
      pairs: [
        { id: 'pm-c-1', left: 'Bellum Civile', right: 'Eigener Bericht ohne Rubikon-Zitat' },
        { id: 'pm-c-2', left: 'Sueton (Divus Iulius)', right: 'Lateinische Fassung um 120 n. Chr.' },
        { id: 'pm-c-3', left: 'Plutarch', right: 'Griechisches Zitat nach Menander' },
        { id: 'pm-c-4', left: 'Fiumicino (1933)', right: 'Amtliche Umbenennung in Rubicone' },
      ],
      explanation:
        'Gerade der Vergleich der drei antiken Texte mit der modernen Namensfestlegung von 1933 zeigt, wie vorsichtig man mit berühmten Schlüsselszenen umgehen sollte.',
      uncertainty: {
        summary: 'Der antike Flusslauf bleibt umstritten.',
        details:
          'Welcher heutige Bach exakt dem Rubikon von 49 v. Chr. entsprach, ist archäologisch bis heute nicht völlig gesichert.',
        sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch'],
      },
      sourceIds: ['src-caesar-bc', 'src-caesar-sueton', 'src-caesar-plutarch'],
      xpReward: 25,
    },
  ],
};
