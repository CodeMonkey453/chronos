import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion 2: Karl der Große (747/748–814 n. Chr.).
 */
export const KARL_DER_GROSSE_LESSON: Lesson = {
  id: 'karl-der-grosse',
  civilizationId: 'frankenreich',
  epochId: 'mittelalter',
  themeId: 'mittelalter',
  orderInCivilization: 1,
  title: 'Karl der Große',
  subtitle: 'Expansion, Reformen, Kaiserkrönung und kritische Quellenlektüre',
  periodLabel: '747/748–814 n. Chr.',
  estimatedMinutes: 6,
  historicalFigure: {
    name: 'Karl der Große (Carolus Magnus)',
    role: 'König der Franken und römischer Kaiser',
    eraLabel: '747/748–814 n. Chr.',
  },
  imageSrc: 'images/aachen-pfalzkapelle.webp',
  imageAlt:
    'Achteckiger Zentralbau der karolingischen Pfalzkapelle im Aachener Dom, umgeben von späteren gotischen und neuzeitlichen Anbauten',
  imageAttribution: {
    credit: 'Lokilech',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aachener_Dom_Oktogon.jpg',
  },
  sources: [
    {
      id: 'src-karl-einhard',
      author: 'Einhard',
      title: 'Vita Karoli Magni (Leben Karls des Großen)',
      passage: 'Kap. 4, 25 und 28',
      yearOrPeriod: 'ca. 817–830 n. Chr.',
      note: 'Hofnahe Biografie nach dem Tod Karls; betont die fehlende Überlieferung zu Geburt/Kindheit (Kap. 4), schildert Bildungsbemühungen und Schreibversuche (Kap. 25) sowie Karls angebliche Überraschung bei der Kaiserkrönung (Kap. 28).',
    },
    {
      id: 'src-karl-frankfurt',
      author: 'Karl der Große (Hofkanzlei)',
      title: 'Capitulare Francofurtense',
      passage: 'Kap. 5 (zu den novi denarii)',
      yearOrPeriod: 'Juni 794 n. Chr.',
      note: 'Kapitular im Zusammenhang mit der Synode von Frankfurt; schreibt die Annahme der neuen Silberdenare reichsweit unter Strafandrohung vor.',
    },
    {
      id: 'src-karl-arf',
      author: 'Fränkische Reichsannalen (Annales regni Francorum)',
      title: 'Annales regni Francorum',
      passage: 'Eintrag zum Jahr 782',
      yearOrPeriod: 'spätes 8. / frühes 9. Jh. n. Chr.',
      note: 'Hofnahe Annalistik; berichtet über den Aufstand der Sachsen, die Niederlage am Süntelgebirge und die Hinrichtung von angeblich 4.500 Sachsen bei Verden.',
    },
  ],
  briefingCards: [
    {
      id: 'karl-card-1',
      title: 'Herkunft und Aufstieg zur Herrschaft',
      yearLabel: '747/748–768 n. Chr.',
      body: 'Als ältester Sohn Pippins des Jüngeren übernahm Karl nach dessen Tod 768 gemeinsam mit seinem Bruder Karlmann die Herrschaft im Frankenreich. Nach Karlmanns frühem Tod 771 wurde Karl Alleinherrscher. In mehr als vier Jahrzehnten Regierungszeit dehnte er das Reich von den Pyrenäen bis nach Norditalien und an die Elbe aus. Über seine frühen Lebensjahre existieren jedoch kaum verlässliche zeitgenössische Angaben.',
      keyTakeaway:
        'Selbst bei einer der berühmtesten Gestalten des Mittelalters beginnt die gesicherte Quellenlage erst spät.',
      audioSrc: 'audio/karl-card-1.mp3',
      uncertainty: {
        summary: 'Das genaue Geburtsjahr Karls ist nicht gesichert.',
        details:
          'Die Forschung nennt meist 747 oder 748 n. Chr. (vereinzelt wurde auch früheres diskutiert). Einhard erklärt in seiner Vita Karoli Magni (Kap. 4) ausdrücklich, dass über Geburt und Kindheit nichts Schriftliches überliefert sei und niemand mehr lebe, der darüber Auskunft geben könne.',
        sourceIds: ['src-karl-einhard'],
      },
      sourceIds: ['src-karl-einhard'],
    },
    {
      id: 'karl-card-2',
      audioSrc: 'audio/card-karl-card-2.mp3',
      title: 'Die Sachsenkriege und Verden 782',
      yearLabel: '772–804 n. Chr.',
      body: 'Über drei Jahrzehnte zog Karl immer wieder gegen die Sachsen, um sie militärisch zu unterwerfen und in die christliche Kirche einzugliedern. Nach einer schweren fränkischen Niederlage am Süntelgebirge im Jahr 782 ließ Karl laut den Fränkischen Reichsannalen ausgelieferte Beteiligte des Aufstands bei Verden an der Aller enthaupten. Die gewaltsame Unterwerfung stieß auf anhaltenden Widerstand unter Anführern wie Widukind und endete erst nach weiteren Feldzügen und Umsiedlungen.',
      keyTakeaway:
        'Die Expansion des Frankenreichs beruhte nicht nur auf Diplomatie und Verwaltung, sondern auch auf massiver Gewalt.',
      uncertainty: {
        summary: 'Die Opferzahl von 4.500 Hingerichteten bei Verden ist in der Forschung umstritten.',
        details:
          'Die Annales regni Francorum (Eintrag 782) nennen 4.500 Enthauptete. Historikerinnen und Historiker diskutieren sowohl die tatsächliche Größenordnung als auch den genauen Ablauf des Verfahrens — darunter die Frage, ob hofnahe Chronisten die Zahl überhöhten, um königliche Härte zu betonen.',
        sourceIds: ['src-karl-arf'],
      },
      sourceIds: ['src-karl-arf'],
    },
    {
      id: 'karl-card-3',
      audioSrc: 'audio/card-karl-card-3.mp3',
      title: 'Münzreform, Bildung und Karls Verhältnis zur Schrift',
      yearLabel: '793/794 n. Chr.',
      body: 'Ab 793/794 vereinheitlichte Karl das Münzwesen: Das Capitulare Francofurtense (794) verpflichtete alle Untertanen, die neuen, reinen Silberdenare (novi denarii) anzunehmen. Parallel förderte der Hof Schulen, Gelehrte und eine einheitliche Buchschrift, die karolingische Minuskel. Ein oft vereinfachtes Urteil betrifft Karls eigene Bildung: Einhard schildert ihn als sprachbegabten Förderer des Wissens, der sich gern vorlesen ließ und sich im höheren Alter selbst um die Schreibkunst bemühte.',
      keyTakeaway:
        'Karl reformierte Währung und Schriftkultur systematisch — das Etikett „Analphabet“ greift für ihn zu kurz.',
      uncertainty: {
        summary: 'Lesen und Schreiben sind bei Karl getrennt zu bewerten.',
        details:
          'Nach Einhard (Kap. 25) legte sich Karl Wachstafeln und Schreibblätter unter das Kopfkissen, um seine Hand im Alter im Buchstabenzeichnen zu üben, hatte damit aber wenig Erfolg. Er war jedoch kein ungebildeter Analphabet: Zeitgenössische Hinweise sprechen dafür, dass er vorgetragene Texte kritisch verfolgte und wohl auch selbst lesen konnte.',
        sourceIds: ['src-karl-einhard', 'src-karl-frankfurt'],
      },
      sourceIds: ['src-karl-frankfurt', 'src-karl-einhard'],
    },
    {
      id: 'karl-card-4',
      title: 'Die Kaiserkrönung in Rom',
      yearLabel: '25. Dezember 800 n. Chr.',
      body: 'Als Papst Leo III. in Rom von Gegnern bedrängt und angegriffen wurde, sicherte Karl ihm Schutz zu und reiste im Winter 800 nach Italien. Während des Weihnachtsgottesdienstes am 25. Dezember 800 setzte ihm der Papst in Alt-St. Peter die Kaiserkrone auf, während die Anwesenden ihn als römischen Kaiser und Augustus akklamierten. Damit knüpfte das westliche Großreich symbolisch an das antike Kaisertum an — ein Schritt, der zugleich Spannungen mit dem oströmischen Kaiser in Konstantinopel auslöste.',
      keyTakeaway:
        'Die Krönung von 800 begründete die westliche Kaiseridee neu und band sie eng an das Papsttum.',
      audioSrc: 'audio/karl-card-4.mp3',
      uncertainty: {
        summary: 'War Karl von der Krönung wirklich überrascht?',
        details:
          'Einhard behauptet in Kap. 28, Karl habe die Kirche an jenem Tag nicht betreten, hätte er den Plan des Papstes gekannt. Viele Forschende deuten diese Darstellung heute nicht als faktische Überrumpelung, sondern als klassischen Bescheidenheitstopos oder Teil einer abgestimmten politischen Inszenierung.',
        sourceIds: ['src-karl-einhard'],
      },
      sourceIds: ['src-karl-einhard'],
    },
  ],
  questions: [
    {
      id: 'karl-q-1',
      lessonId: 'karl-der-grosse',
      type: 'multiple_choice',
      prompt:
        'Wie ordnet die moderne Geschichtswissenschaft Einhards Bericht (Vita Karoli Magni, Kap. 28) ein, Karl sei von der Kaiserkrönung am 25. Dezember 800 überrascht worden?',
      options: [
        {
          id: 'a',
          text: 'Meist als literarischen Bescheidenheitstopos oder Teil einer abgestimmten Inszenierung, nicht als Beleg völliger Unkenntnis.',
        },
        {
          id: 'b',
          text: 'Als unumstrittene Tatsache, weil Karl erst im Sommer 801 von der Krönung erfuhr.',
        },
        {
          id: 'c',
          text: 'Als Beweis dafür, dass der Papst Karl gegen seinen Willen absetzen wollte.',
        },
        {
          id: 'd',
          text: 'Als späteren Zusatz aus dem Capitulare Francofurtense von 794.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Einhard schrieb seine Biografie nach Karls Tod aus der Sicht des Hofes. Die Beteuerung, ein Herrscher habe die höchste Würde nur widerwillig angenommen, entsprach antiken Herrschertugenden (Bescheidenheitstopos) und schonte zugleich das Verhältnis zu Byzanz.',
      uncertainty: {
        summary: 'Die genauen Absprachen vor dem 25. Dezember 800 sind nicht im Protokoll überliefert.',
        details:
          'Während der Grundkonsens über den Titel als wahrscheinlich gilt, diskutiert die Forschung weiterhin, ob Karl mit Form, Ort oder Ablauf der Krönung durch den Papst tatsächlich unzufrieden war.',
        sourceIds: ['src-karl-einhard'],
      },
      sourceIds: ['src-karl-einhard'],
      xpReward: 20,
    },
    {
      id: 'karl-q-2',
      lessonId: 'karl-der-grosse',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zur Bildung Karls des Großen:',
      statement:
        'Nach zeitgenössischen Quellen war Karl der Große ein völliger Analphabet, der weder lesen noch gelehrte Texte verfolgen konnte.',
      isFact: false,
      explanation:
        'Diese pauschale Behauptung ist nicht haltbar. Laut Einhard (Kap. 25) ließ sich Karl regelmäßig vorlesen, beherrschte mehrere Sprachen und bemühte sich im Alter auf Wachstafeln um das Schreiben. Seine Lesefähigkeit gilt in der Forschung als wahrscheinlich; lediglich das kalligrafische Schreiben blieb ihm schwer.',
      uncertainty: {
        summary: 'Einhard bezeugt den fehlenden Erfolg beim Schreiben, nicht aber Leseschwäche.',
        details:
          'Wie flüssig Karl lateinische oder fränkische Texte tatsächlich selbst las, lässt sich aus Kap. 25 nicht exakt ablesen — Lesen und Schreiben waren im Frühmittelalter jedoch getrennte Fertigkeiten.',
        sourceIds: ['src-karl-einhard'],
      },
      sourceIds: ['src-karl-einhard'],
      xpReward: 15,
    },
    {
      id: 'karl-q-3',
      lessonId: 'karl-der-grosse',
      type: 'timeline_order',
      prompt: 'Bringe vier Stationen aus der Regierungszeit Karls des Großen in die richtige zeitliche Reihenfolge.',
      items: [
        {
          id: 'tl-karl-kroenung',
          label: 'Kaiserkrönung in Rom (25. Dezember)',
          year: 800,
          yearLabel: '800 n. Chr.',
        },
        {
          id: 'tl-karl-verden',
          label: 'Hinrichtungen bei Verden laut Reichsannalen',
          year: 782,
          yearLabel: '782 n. Chr.',
        },
        {
          id: 'tl-karl-antritt',
          label: 'Herrschaftsantritt als König der Franken',
          year: 768,
          yearLabel: '768 n. Chr.',
        },
        {
          id: 'tl-karl-frankfurt',
          label: 'Synode und Capitulare Francofurtense (Münzreform)',
          year: 794,
          yearLabel: '794 n. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-karl-antritt',
        'tl-karl-verden',
        'tl-karl-frankfurt',
        'tl-karl-kroenung',
      ],
      explanation:
        'Karl wurde 768 König der Franken (zunächst neben Karlmann). 782 eskalierte der Sachsenkrieg bei Verden, 794 verpflichtete das Frankfurter Kapitular auf die neuen Silberdenare, und am 25. Dezember 800 erfolgte die Kaiserkrönung in Rom.',
      uncertainty: {
        summary: 'Bewusster Verzicht auf ein exaktes Geburtsjahr in der Zeitleiste.',
        details:
          'Da Karls Geburt (747/748 n. Chr.) nicht zeitgenössisch belegt ist, sind hier nur datierte Ereignisse seiner Regierungszeit eingereiht; bei Verden 782 bleibt zudem die genannte Opferzahl von 4.500 umstritten.',
        sourceIds: ['src-karl-einhard', 'src-karl-arf', 'src-karl-frankfurt'],
      },
      sourceIds: ['src-karl-einhard', 'src-karl-arf', 'src-karl-frankfurt'],
      xpReward: 25,
    },
    {
      id: 'karl-q-4',
      lessonId: 'karl-der-grosse',
      type: 'year_slider',
      prompt: 'In welchem Jahr wurde Karl der Große in Rom zum römischen Kaiser gekrönt?',
      minYear: 740,
      maxYear: 850,
      correctYear: 800,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        'Die Kaiserkrönung fand am 25. Dezember 800 n. Chr. in der Peterskirche in Rom statt (nach mittelalterlichem Weihnachtsstil galt der 25. Dezember vielerorts bereits als Beginn des Jahres 801; die moderne Zählung ordnet das Ereignis 800 n. Chr. zu).',
      uncertainty: {
        summary: 'Ablauf und Deutung der Krönung sind von höfischen Deutungsmustern geprägt.',
        details:
          'Während das Ereignis zu Weihnachten 800 n. Chr. sicher datiert ist, bleibt die von Einhard (Kap. 28) berichtete Ablehnung bzw. Überraschung Karls Gegenstand historischer Quellenkritik.',
        sourceIds: ['src-karl-einhard'],
      },
      sourceIds: ['src-karl-einhard'],
      xpReward: 25,
    },
    {
      id: 'karl-q-5',
      lessonId: 'karl-der-grosse',
      type: 'cause_effect',
      prompt: 'Verbinde jede Ursache mit der passenden historischen Folge.',
      pairs: [
        {
          id: 'ce-karl-1',
          cause: 'Niederlage fränkischer Truppen am Süntelgebirge im Sachsenkrieg (782)',
          effect: 'Hinrichtung aufständischer Sachsen bei Verden laut Reichsannalen',
        },
        {
          id: 'ce-karl-2',
          cause: 'Uneinheitliche Münzen und Akzeptanzprobleme im fränkischen Handel',
          effect: 'Capitulare Francofurtense (794) schreibt die neuen Silberdenare verbindlich vor',
        },
        {
          id: 'ce-karl-3',
          cause: 'Schutz und Wiedereinsetzung Papst Leos III. in Rom',
          effect: 'Kaiserkrönung Karls am 25. Dezember 800 in Alt-St. Peter',
        },
        {
          id: 'ce-karl-4',
          cause: 'Verspätetes Üben des Schreibens mit Wachstafeln im Alter',
          effect: 'Geringer Schreibfortschritt trotz gezielter Förderung von Schulen und Schriftkultur',
        },
      ],
      explanation:
        'Die Zuordnung zeigt das Zusammenspiel aus militärischer Durchsetzung, Verwaltungs- und Münzreformen, Papstpolitik und frühmittelalterlicher Bildungskultur.',
      sourceIds: ['src-karl-arf', 'src-karl-frankfurt', 'src-karl-einhard'],
      xpReward: 30,
    },
    {
      id: 'karl-q-6',
      lessonId: 'karl-der-grosse',
      type: 'image_choice',
      prompt:
        'Welche Reform Karls des Großen dokumentiert dieser Silberdenar mit Kreuz und „CARLVS REX FR“ auf der Vorderseite sowie dem KAROLVS-Monogramm auf der Rückseite?',
      imageSrc: 'images/karl-silberdenar.webp',
      imageAlt:
        'Vorder- und Rückseite eines karolingischen Silberdenars mit Kreuz und Umschrift CARLVS REX FR sowie KAROLVS-Monogramm',
      imageCaption: 'Reformdenar Karls des Großen (Vorder- und Rückseite)',
      imageAttribution: {
        credit: 'CNG',
        license: 'CC BY-SA 2.5',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Charlemagne_denier_78001907.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Die reichsweite Münzreform von 793/794 (Capitulare Francofurtense), die den neuen Silberdenar verbindlich vorschrieb.',
        },
        {
          id: 'b',
          text: 'Die Einführung einer reinen Goldwährung als Ablösung des Silberhandels im Frankenreich.',
        },
        {
          id: 'c',
          text: 'Eine Gedenkprägung zur Kaiserkrönung in Rom im Jahr 800 n. Chr.',
        },
        {
          id: 'd',
          text: 'Eine Soldmünze zur Bezahlung oströmischer Truppen in den Sachsenkriegen.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Vorderseite nennt Karl als König der Franken („CARLVS REX FR“) um ein Kreuz, die Rückseite zeigt das charakteristische KAROLVS-Monogramm. Das Capitulare Francofurtense von Juni 794 schrieb die Annahme dieser neuen, reinen Silberdenare (novi denarii) unter Strafandrohung reichsweit vor.',
      uncertainty: {
        summary: 'Einzelne Münzstätten und die tatsächliche Akzeptanz im Alltag sind nur lückenhaft dokumentiert.',
        details:
          'Gerade die Strafandrohung im Capitulare Francofurtense lässt erkennen, dass sich die neuen Silberdenare im täglichen Handel nicht überall sofort und reibungslos durchsetzten; auch das genaue Prägejahr einzelner Stücke lässt sich meist nur innerhalb eines Zeitraums nach 793/794 eingrenzen.',
        sourceIds: ['src-karl-frankfurt'],
      },
      sourceIds: ['src-karl-frankfurt'],
      xpReward: 20,
    },
    {
      id: 'karl-q-7',
      lessonId: 'karl-der-grosse',
      type: 'image_choice',
      prompt:
        'Welcher baugeschichtliche Befund lässt sich an dieser Außenansicht des Aachener Doms unmittelbar ablesen?',
      imageSrc: 'images/aachen-pfalzkapelle.webp',
      imageAlt:
        'Außenansicht des Aachener Doms mit dem achteckigen Oktogon der karolingischen Pfalzkapelle und deutlich höheren gotischen Kapellen- und Chorbauten',
      imageCaption: 'Aachener Dom: Oktogon der ehemaligen Pfalzkapelle mit späteren Anbauten',
      imageAttribution: {
        credit: 'Lokilech',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aachener_Dom_Oktogon.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Der achteckige karolingische Zentralbau (Oktogon) ist von deutlich späteren gotischen und neuzeitlichen Anbauten umgeben.',
        },
        {
          id: 'b',
          text: 'Die Fassade zeigt unverändert den vollständigen Bauzustand des Jahres 800 n. Chr.',
        },
        {
          id: 'c',
          text: 'Es handelt sich um ein umfunktioniertes antikes Amphitheater mit Rundtribüne.',
        },
        {
          id: 'd',
          text: 'Der gesamte Bau wurde erst nach der Aufhebung der Pfalz im 19. Jahrhundert errichtet.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Im Hintergrund links erhebt sich das Oktogon der karolingischen Pfalzkapelle, das Karl als geistliches Zentrum seiner Aachener Pfalz errichten ließ (erwähnt auch bei Einhard). Davor stehen deutlich jüngere gotische Bauteile mit Maßwerkfenstern und Fialen; auch der geschweifte Dachhelm des Oktogons stammt aus späterer Zeit.',
      uncertainty: {
        summary: 'Der Baubeginn der Pfalzkapelle ist nicht taggenau urkundlich gesichert.',
        details:
          'Die Forschung datiert den Bau meist ab etwa 793–795 n. Chr. und die Weihe traditionell auf 805 n. Chr. Die heute sichtbare Silhouette verbindet diesen karolingischen Kern mit jahrhundertelangen Um- und Anbauten.',
        sourceIds: ['src-karl-einhard'],
      },
      sourceIds: ['src-karl-einhard'],
      xpReward: 20,
    },
    {
      id: 'karl-q-8',
      lessonId: 'karl-der-grosse',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zur karolingischen Münzreform.',
      segments: [
        'Mit dem ',
        ' vom Juni 794 schrieb Karl der Große die Annahme des neuen ',
        ' im gesamten Frankenreich verbindlich vor.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-frankfurt' },
        { id: 'gap-2', correctChipId: 'chip-denar' },
      ],
      chips: [
        { id: 'chip-frankfurt', text: 'Capitulare Francofurtense' },
        { id: 'chip-denar', text: 'Silberdenars' },
        { id: 'chip-solidus', text: 'Goldsolidus' },
        { id: 'chip-taler', text: 'Silbertalers' },
        { id: 'chip-vita', text: 'Vita Karoli Magni' },
      ],
      explanation:
        'Das Frankfurter Kapitular (794) setzte reichsweit einen reinen, standardisierten Silberdenar durch und drohte bei Zurückweisung ausdrücklich Strafen an.',
      sourceIds: ['src-karl-frankfurt'],
      xpReward: 20,
    },
    {
      id: 'karl-q-9',
      lessonId: 'karl-der-grosse',
      type: 'pair_matching',
      prompt: 'Verbinde jedes Ereignis oder Werk mit seiner Bedeutung.',
      leftLabel: 'Ereignis / Quelle',
      rightLabel: 'Bedeutung',
      pairs: [
        { id: 'pm-k-1', left: 'Verden (782)', right: 'Sachsenkriege, Zahl 4.500 umstritten' },
        { id: 'pm-k-2', left: 'Frankfurt (794)', right: 'Münzreform mit neuem Silberdenar' },
        { id: 'pm-k-3', left: 'Rom (25. Dez. 800)', right: 'Kaiserkrönung durch Papst Leo III.' },
        { id: 'pm-k-4', left: 'Vita Karoli Magni', right: 'Biografie Einhards über Karls Bildung' },
      ],
      explanation:
        'Die vier Paare fassen zentrale Wendepunkte der Herrschaft Karls — vom gewaltsamen Sachsenkrieg über die Münzreform bis zur Kaiserkrönung und Einhards späterer Biografie.',
      uncertainty: {
        summary: 'Einzelne Zahlen und Motive (4.500 in Verden; Überraschung 800) sind in der Forschung umstritten.',
        details:
          'Weder die exakte Opferzahl der Reichsannalen für Verden noch Einhards Darstellung von Karls Unmut zu Weihnachten 800 lassen sich unkritisch wörtlich nehmen.',
        sourceIds: ['src-karl-arf', 'src-karl-einhard'],
      },
      sourceIds: ['src-karl-arf', 'src-karl-frankfurt', 'src-karl-einhard'],
      xpReward: 25,
    },
  ],
};
