import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Die Mondlandung 1969 (1957–1972).
 */
export const MONDLANDUNG_1969_LESSON: Lesson = {
  id: 'mondlandung-1969',
  civilizationId: 'raumfahrt_kalter_krieg',
  epochId: 'jh20',
  themeId: 'moderne',
  orderInCivilization: 1,
  title: 'Die Mondlandung 1969',
  subtitle: 'Systemkonkurrenz im Kalten Krieg und der Flug von Apollo 11',
  periodLabel: '1957–1972',
  estimatedMinutes: 7,
  historicalFigure: {
    name: 'Neil Armstrong',
    role: 'Kommandant von Apollo 11 und erster Mensch auf dem Mond',
    eraLabel: '1930–2012',
  },
  imageSrc: 'images/apollo11-aldrin.webp',
  imageAlt:
    'Astronaut Buzz Aldrin im weißen Raumanzug auf der grauen Mondoberfläche, im goldverspiegelten Visier spiegeln sich die Mondlandefähre Eagle und Fotograf Neil Armstrong',
  imageAttribution: {
    credit: 'Neil Armstrong',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aldrin_Apollo_11_original.jpg',
  },
  sources: [
    {
      id: 'src-apollo-nasa',
      author: 'NASA (National Aeronautics and Space Administration)',
      title: 'Apollo 11 Mission Report (NASA SP-238)',
      passage: 'Technische Gesamtdokumentation zu Start, Landung und Außenbordaktivität',
      yearOrPeriod: '1971',
      note: 'Offizieller Missionsbericht der US-Raumfahrtbehörde über Ablauf, Anomalien (u. a. Bordcomputer-Alarme 1201/1202) und Rückkehr von Apollo 11.',
    },
    {
      id: 'src-apollo-jfk',
      author: 'John F. Kennedy',
      title: 'Special Message to the Congress on Urgent National Needs',
      passage: 'Abschnitt IX (Space)',
      yearOrPeriod: '25. Mai 1961',
      note: 'Grundsatzrede vor dem US-Kongress, in der Kennedy eine bemannte Mondlandung und sichere Rückkehr vor Ende des Jahrzehnts als nationales Ziel festlegte.',
    },
    {
      id: 'src-apollo-alsj',
      author: 'Eric M. Jones (Hrsg., NASA)',
      title: 'Apollo 11 Lunar Surface Journal',
      passage: 'Eintrag „One Small Step“ (Missionszeit 109:24:15 GET) und Foto-Index AS11-40-5903',
      yearOrPeriod: 'NASA History Division',
      note: 'Aufbereitetes Funk- und Bildarchiv inklusive Dokumentation der akustischen Diskussion um das Wort „a“ in Armstrongs erstem Satz.',
    },
  ],
  briefingCards: [
    {
      id: 'apollo-card-1',
      audioSrc: 'audio/card-apollo-card-1.mp3',
      title: 'Wettlauf im Kalten Krieg',
      yearLabel: '1957–1961',
      body: 'Die Mondlandung war von Beginn an auch ein politisches Projekt im Ost-West-Konflikt. Nach dem Start des sowjetischen Satelliten Sputnik 1 (Oktober 1957) und dem ersten bemannten Raumflug Juri Gagarins (April 1961) gerieten die USA unter erheblichen Prestigedruck. Am 25. Mai 1961 formulierte Präsident John F. Kennedy vor dem Kongress das Ziel, noch vor Ende des Jahrzehnts einen Menschen sicher auf den Mond und wieder zurück zur Erde zu bringen.',
      keyTakeaway:
        'Das Apollo-Programm entstand als technologisches und symbolisches Prestigeprojekt der Systemkonkurrenz zwischen den USA und der Sowjetunion.',
      uncertainty: {
        summary:
          'Kosten-Nutzen-Bilanz und gesellschaftliche Prioritäten bleiben umstritten.',
        details:
          'Befürworter verweisen auf Innovationsschübe in Mikroelektronik, Werkstoffen und Systemtechnik sowie auf globale Wissenschaftskooperation; Kritiker betonen die enormen Haushaltsmittel und die enge Verflechtung mit militärischer Raketentechnik — auch im Kontrast zu ungelösten sozialen Problemen in den USA der 1960er Jahre.',
        sourceIds: ['src-apollo-jfk'],
      },
      sourceIds: ['src-apollo-jfk'],
    },
    {
      id: 'apollo-card-2',
      audioSrc: 'audio/card-apollo-card-2.mp3',
      title: 'Die Saturn V und eine gewaltige Arbeitsorganisation',
      yearLabel: '1961–1969',
      body: 'Hinter dem kurzen Aufenthalt auf dem Mond stand ein über ein Jahrzehnt aufgebautes Verbundnetz aus staatlichen Zentren, Universitäten und Industrieunternehmen. Von der Triebwerksentwicklung über den Bordcomputer (dessen Software unter Leitung von Margaret Hamilton am MIT entstanden war) bis zur Fertigung der über 110 Meter hohen Saturn-V-Rakete arbeiteten Hunderttausende Fachkräfte zusammen. Am 16. Juli 1969 hob Apollo 11 vom Kennedy Space Center in Florida ab.',
      keyTakeaway:
        'Apollo 11 war kein Triumph einzelner Helden, sondern das Ergebnis präziser Systemplanung und massiver Teamarbeit.',
      uncertainty: {
        summary:
          'Die verbreitete Zahl von „400.000 Beteiligten“ ist ein gerundeter Schätzwert.',
        details:
          'Weil Zulieferer und Unterauftragnehmer über Jahre wechselten und indirekt beschäftigte Arbeitskräfte je nach Statistik unterschiedlich einbezogen werden, lässt sich die exakte Gesamtzahl aller Mitwirkenden nicht auf die Person genau beziffern.',
        sourceIds: ['src-apollo-nasa'],
      },
      sourceIds: ['src-apollo-nasa'],
    },
    {
      id: 'apollo-card-3',
      audioSrc: 'audio/card-apollo-card-3.mp3',
      title: 'Landung im Meer der Ruhe',
      yearLabel: '20./21. Juli 1969',
      body: 'Am 20. Juli 1969 (UTC) steuerten Kommandant Neil Armstrong und Mondlandefähren-Pilot Buzz Aldrin die Fähre „Eagle“ durch mehrere Überlastungsalarme des Bordcomputers (Code 1201 und 1202) und knappe Treibstoffreserven hinab ins Mare Tranquillitatis. Während Michael Collins im Kommandomodul „Columbia“ den Mond umkreiste, betrat Armstrong wenige Stunden später — am 21. Juli nach mitteleuropäischer Zeit — als erster Mensch die Mondoberfläche, gefolgt von Aldrin.',
      keyTakeaway:
        'Präzises Zusammenspiel von Bordcomputer, Bodenkontrolle und manueller Korrektur entschied die erfolgreiche Landung.',
      uncertainty: {
        summary:
          'Armstrongs berühmter Satz ist auf der Originalaufnahme akustisch umstritten.',
        details:
          'Überliefert ist „That’s one small step for [a] man, one giant leap for mankind.“ Auf dem Funkband ist das unbestimmte „a“ für die meisten Zuhörenden kaum oder gar nicht hörbar. Armstrong erklärte später, er habe es ausgesprochen; akustische Analysen kommen teils zu widersprüchlichen Ergebnissen, ob es durch die Übertragung verschluckt wurde oder im Moment der Anspannung ausfiel. Auch die oft genannten 500 bis 650 Millionen TV-Zuschauenden sind eine grobe Schätzung.',
        sourceIds: ['src-apollo-alsj', 'src-apollo-nasa'],
      },
      sourceIds: ['src-apollo-alsj', 'src-apollo-nasa'],
    },
    {
      id: 'apollo-card-4',
      audioSrc: 'audio/card-apollo-card-4.mp3',
      title: 'Wissenschaftlicher Ertrag und rasches Ende',
      yearLabel: '1969–1972',
      body: 'Bis Dezember 1972 (Apollo 17) brachten sechs erfolgreiche Landemissionen insgesamt zwölf Menschen auf den Mond und kehrten mit rund 382 Kilogramm Mondgestein zurück. Die Proben halfen, Alter und Entstehungsgeschichte des Erde-Mond-Systems neu zu bestimmen. Nachdem das politische Ziel erreicht war und Budgetkürzungen sowie andere Prioritäten griffen, wurden die geplanten Missionen Apollo 18 bis 20 gestrichen.',
      keyTakeaway:
        'Nach dem Sieg im Prestigewettlauf fehlte der politische Rückhalt für ein dauerhaftes Mondprogramm.',
      uncertainty: {
        summary:
          'Verschwörungserzählungen über eine angeblich vorgetäuschte Landung sind quellenkundlich widerlegt.',
        details:
          'Gegen die Behauptung einer Studio-Inszenierung sprechen unabhängige Belege: laboranalysiertes Mondgestein, auf dem Mond zurückgelassene Laserreflektoren, zeitgenössische Radar- und Funkverfolgung (auch durch die Sowjetunion) sowie spätere hochauflösende Aufnahmen der Landeplätze durch Raumsonden.',
        sourceIds: ['src-apollo-nasa', 'src-apollo-alsj'],
      },
      sourceIds: ['src-apollo-nasa', 'src-apollo-alsj'],
    },
  ],
  questions: [
    {
      id: 'apollo-q-1',
      lessonId: 'mondlandung-1969',
      type: 'multiple_choice',
      prompt:
        'Welcher politische Hintergrund bewog Präsident John F. Kennedy im Mai 1961 dazu, die Mondlandung bis Ende des Jahrzehnts zum Staatsziel zu erklären?',
      options: [
        {
          id: 'a',
          text: 'Die sowjetischen Vorsprünge nach Sputnik 1 (1957) und Juri Gagarins erstem bemanntem Raumflug (April 1961)',
        },
        {
          id: 'b',
          text: 'Ein gemeinsames Abkommen mit der Sowjetunion zur sofortigen Auflösung der Raketenarsenale',
        },
        {
          id: 'c',
          text: 'Der wirtschaftlich lohnende Abbau seltener Erze auf dem Mond für die Schwerindustrie',
        },
        {
          id: 'd',
          text: 'Die erste unbemannte Landung einer europäischen Sonde auf dem Mars',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Vor dem Hintergrund des Kalten Krieges wirkten Sputnik 1 und Gagarins Flug als Beleg technologischer Stärke der Sowjetunion. Mit dem Apollo-Ziel wollte Kennedy die USA symbolisch und technisch wieder an die Spitze bringen.',
      sourceIds: ['src-apollo-jfk'],
      xpReward: 20,
    },
    {
      id: 'apollo-q-2',
      lessonId: 'mondlandung-1969',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zur Überlieferung von Apollo 11:',
      statement:
        'Auf der Original-Funkaufnahme von Neil Armstrongs erstem Schritt auf dem Mond ist akustisch bis heute umstritten, ob das Wort „a“ in „one small step for [a] man“ tatsächlich zu hören ist.',
      isFact: true,
      explanation:
        'Richtig. Auf den Tonbändern klingt der Satz für viele Hörer wie „for man“. Armstrong war überzeugt, das „a“ gesagt zu haben; Fachanalysen diskutieren bis heute, ob Übertragungsartefakte oder rasches Sprechen die Silbe verschluckten.',
      uncertainty: {
        summary: 'Ein klassischer Fall akustischer Überlieferungsunsicherheit.',
        details:
          'Selbst bei einem der am besten dokumentierten Ereignisse des 20. Jahrhunderts zeigt der Vergleich von offiziellem Zitat und Originaltonaufnahme kleine Lücken in der unmittelbaren Rekonstruktion.',
        sourceIds: ['src-apollo-alsj'],
      },
      sourceIds: ['src-apollo-alsj'],
      xpReward: 15,
    },
    {
      id: 'apollo-q-3',
      lessonId: 'mondlandung-1969',
      type: 'timeline_order',
      prompt:
        'Ordne diese vier Meilensteine der frühen Raumfahrt chronologisch.',
      items: [
        {
          id: 'tl-apollo-11',
          label: 'Erste bemannte Mondlandung (Apollo 11)',
          year: 1969,
          yearLabel: 'Juli 1969',
        },
        {
          id: 'tl-apollo-gagarin',
          label: 'Juri Gagarin als erster Mensch im Erdorbit',
          year: 1961,
          yearLabel: 'April 1961',
        },
        {
          id: 'tl-apollo-17',
          label: 'Letzte Apollo-Mondlandung (Apollo 17)',
          year: 1972,
          yearLabel: 'Dezember 1972',
        },
        {
          id: 'tl-apollo-sputnik',
          label: 'Start des sowjetischen Satelliten Sputnik 1',
          year: 1957,
          yearLabel: 'Oktober 1957',
        },
      ],
      correctOrderIds: [
        'tl-apollo-sputnik',
        'tl-apollo-gagarin',
        'tl-apollo-11',
        'tl-apollo-17',
      ],
      explanation:
        'Auf Sputnik 1 (1957) folgte Gagarins Flug im April 1961. Im Juli 1969 landete Apollo 11 im Meer der Ruhe, und mit Apollo 17 endeten die bisherigen bemannten Mondflüge im Dezember 1972.',
      sourceIds: ['src-apollo-jfk', 'src-apollo-nasa'],
      xpReward: 25,
    },
    {
      id: 'apollo-q-4',
      lessonId: 'mondlandung-1969',
      type: 'year_slider',
      prompt:
        'In welchem Jahr betraten Neil Armstrong und Buzz Aldrin im Rahmen von Apollo 11 den Mond?',
      minYear: 1955,
      maxYear: 1980,
      correctYear: 1969,
      exactTolerance: 1,
      partialTolerance: 4,
      step: 1,
      explanation:
        'Apollo 11 landete am 20. Juli 1969 (UTC) im Mare Tranquillitatis; die ersten Schritte auf der Mondoberfläche fanden nach mitteleuropäischer Zeit in den frühen Morgenstunden des 21. Juli 1969 statt.',
      sourceIds: ['src-apollo-nasa', 'src-apollo-alsj'],
      xpReward: 25,
    },
    {
      id: 'apollo-q-5',
      lessonId: 'mondlandung-1969',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge im Apollo-Programm zu.',
      pairs: [
        {
          id: 'ce-apollo-1',
          cause: 'Sowjetische Pioniererfolge (Sputnik 1 und Wostok 1)',
          effect: 'Massive Aufstockung des US-Raumfahrtprogramms nach Kennedys Rede 1961',
        },
        {
          id: 'ce-apollo-2',
          cause: 'Programm-Alarme 1201 und 1202 im Endanflug von „Eagle“',
          effect: 'Priorisierung der Landesteuerung durch das Betriebssystem statt Missionsabbruch',
        },
        {
          id: 'ce-apollo-3',
          cause: 'Rückführung von rund 382 kg Mondgestein durch sechs Missionen',
          effect: 'Neue Erkenntnisse über Alter und Entstehung des Erde-Mond-Systems',
        },
        {
          id: 'ce-apollo-4',
          cause: 'Erreichen des politischen Prestigesiegs 1969 und hohe laufende Kosten',
          effect: 'Streichung der ursprünglich geplanten Missionen Apollo 18 bis 20',
        },
      ],
      explanation:
        'Die Zuordnung verknüpft geopolitischen Auslöser, Bordtechnik, wissenschaftlichen Ertrag und politisch-finanzielle Beendigung des Programms.',
      sourceIds: ['src-apollo-jfk', 'src-apollo-nasa'],
      xpReward: 30,
    },
    {
      id: 'apollo-q-6',
      lessonId: 'mondlandung-1969',
      type: 'image_choice',
      prompt:
        'Wer ist auf dieser bekannten Fotografie von Apollo 11 zu sehen — und wer nahm sie auf?',
      imageSrc: 'images/apollo11-aldrin.webp',
      imageAlt:
        'Astronaut Buzz Aldrin im weißen Raumanzug auf der Mondoberfläche, im goldverspiegelten Visier spiegelt sich der Fotograf Neil Armstrong samt Landefähre',
      imageCaption: 'Apollo-11-Aufnahme AS11-40-5903 (20. Juli 1969 UTC)',
      imageAttribution: {
        credit: 'Neil Armstrong',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aldrin_Apollo_11_original.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Zu sehen ist Buzz Aldrin; fotografiert hat ihn Kommandant Neil Armstrong',
        },
        {
          id: 'b',
          text: 'Zu sehen ist Neil Armstrong; fotografiert hat ihn Michael Collins vom Mondboden aus',
        },
        {
          id: 'c',
          text: 'Zu sehen ist Juri Gagarin während einer sowjetischen Mondlandung 1969',
        },
        {
          id: 'd',
          text: 'Zu sehen ist ein unbemannter Roboter-Prototyp in der Wüste von Nevada',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Da Neil Armstrong die Hasselblad-Kamera bei sich trug, existiert fast kein Foto von ihm selbst auf der Mondoberfläche. Im goldverspiegelten Visier von Buzz Aldrin sind jedoch sowohl die Landefähre „Eagle“ als auch Armstrong zu erkennen.',
      sourceIds: ['src-apollo-alsj'],
      xpReward: 20,
    },
    {
      id: 'apollo-q-7',
      lessonId: 'mondlandung-1969',
      type: 'image_choice',
      prompt:
        'Welche technische Aufgabe übernahm die hier abgebildete Saturn-V-Rakete?',
      imageSrc: 'images/apollo11-saturn-v.webp',
      imageAlt:
        'Start der weißen, dreistufigen Saturn-V-Rakete von Apollo 11 vom roten Startturm in hellen Abgaswolken',
      imageCaption: 'Start der Saturn V von Apollo 11 (16. Juli 1969)',
      imageAttribution: {
        credit: 'NASA',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Apollo_11_Launch_-_GPN-2000-000630.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Sie war die dreistufige Schwerlast-Trägerrakete, die das Apollo-Raumschiff auf Mondkurs brachte',
        },
        {
          id: 'b',
          text: 'Sie landete als Ganzes senkrecht im Meer der Ruhe und kehrte ungeteilt zur Erde zurück',
        },
        {
          id: 'c',
          text: 'Sie beförderte 1957 den sowjetischen Satelliten Sputnik 1 in die Umlaufbahn',
        },
        {
          id: 'd',
          text: 'Sie diente als wiederverwendbares Raumflugzeug für Flüge zur Internationalen Raumstation',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Saturn V verbrauchte ihre drei Stufen nacheinander beim Aufstieg und beim Einschuss auf die Mondbahn. Auf der Mondoberfläche setzte allein die vergleichsweise kompakte Mondlandefähre „Eagle“ auf.',
      sourceIds: ['src-apollo-nasa'],
      xpReward: 20,
    },
    {
      id: 'apollo-q-8',
      lessonId: 'mondlandung-1969',
      type: 'quote_detective',
      prompt: 'Wer sprach diesen Satz am 21. Juli 1969 (UTC) beim Betreten der Mondoberfläche?',
      quote: 'That’s one small step for [a] man, one giant leap for mankind.',
      quoteContext: 'NASA-Funkübertragung, 21. Juli 1969 (02:56 UTC)',
      options: [
        { id: 'a', text: 'Neil Armstrong beim Ausstieg aus der „Eagle“' },
        { id: 'b', text: 'John F. Kennedy in seiner Kongressrede von 1961' },
        { id: 'c', text: 'Juri Gagarin während des Wostok-1-Flugs 1961' },
        { id: 'd', text: 'Michael Collins im Kommandomodul „Columbia“' },
      ],
      correctOptionId: 'a',
      explanation:
        'Neil Armstrong sprach die Worte, als er seinen linken Fuß auf den Mondboden setzte. Das Zitat verdichtet den Schritt eines Einzelnen zu einem Symbol für die Menschheit.',
      uncertainty: {
        summary: 'Ob das unbestimmte „a“ vor „man“ mitgesprochen wurde, ist akustisch umstritten.',
        details:
          'Im Live-Funkmitschnitt ist das „a“ praktisch nicht zu hören; Armstrong betonte später, er habe „for a man“ gesagt. Sprachanalysen diskutieren, ob das Wort im rauschenden Übertragungskanal oder durch schnelles Sprechen verschluckt wurde.',
        sourceIds: ['src-apollo-alsj', 'src-apollo-nasa'],
      },
      sourceIds: ['src-apollo-alsj', 'src-apollo-nasa'],
      xpReward: 20,
    },
    {
      id: 'apollo-q-9',
      lessonId: 'mondlandung-1969',
      type: 'odd_one_out',
      prompt: 'Welcher Begriff gehört nicht zur historischen Apollo-11-Mission von 1969?',
      categoryHint: 'Raumfahrtmission Juli 1969',
      options: [
        { id: 'a', text: 'Saturn-V-Trägerrakete' },
        { id: 'b', text: 'Mondlandefähre „Eagle“' },
        { id: 'c', text: 'Landeplatz Mare Tranquillitatis' },
        { id: 'd', text: 'Internationale Raumstation ISS' },
      ],
      oddOptionId: 'd',
      explanation:
        'Saturn V, die Landefähre „Eagle“ und das Meer der Ruhe (Mare Tranquillitatis) gehörten unmittelbar zu Apollo 11 im Juli 1969. Der Aufbau der Internationalen Raumstation ISS begann erst fast drei Jahrzehnte später (1998).',
      sourceIds: ['src-apollo-nasa', 'src-apollo-alsj'],
      xpReward: 20,
    },
  ],
};
