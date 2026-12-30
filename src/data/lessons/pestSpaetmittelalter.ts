import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Pest im Spätmittelalter („Schwarzer Tod“, 1347–1353).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE).
 */
export const PEST_SPAETMITTELALTER_LESSON: Lesson = {
  id: 'pest-spaetmittelalter',
  civilizationId: 'spaetmittelalter_europa',
  epochId: 'mittelalter',
  themeId: 'mittelalter',
  orderInCivilization: 1,
  title: 'Pest im Spätmittelalter',
  subtitle: 'Der „Schwarze Tod“ 1347–1353, Quellenbefunde und spätere Mythen',
  periodLabel: '1347–1353 n. Chr.',
  estimatedMinutes: 8,
  imageSrc: 'images/pest-tournai-1353.webp',
  imageAlt:
    'Mittelalterliche Buchmalerei von Pierart dou Tielt (1353) vor Goldgrund: Bürger von Tournai tragen Särge und bestatten Opfer der Pest in ausgehobenen Gräbern',
  imageAttribution: {
    credit: 'Pierart dou Tielt (1353, KBR MS 13076–13077)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Doutielt3.jpg',
  },
  historicalFigure: {
    name: 'Gilles li Muisis und Chronisten in Tournai und Florenz',
    role: 'Zeitgenössische Beobachter der Pestwelle',
    eraLabel: '1347–1353 n. Chr.',
  },
  sources: [
    {
      id: 'src-pest-boccaccio',
      author: 'Giovanni Boccaccio',
      title: 'Il Decamerone',
      passage: 'Einleitung zum Ersten Tag (Beschreibung der Pest in Florenz 1348)',
      yearOrPeriod: 'ca. 1349–1353',
      note: 'Berühmter zeitgenössischer Bericht über Symptome, Zusammenbruch sozialer Bindungen und Ratlosigkeit der Ärzte.',
    },
    {
      id: 'src-pest-vasold',
      author: 'Manfred Vasold / Bundeszentrale für politische Bildung (bpb)',
      title: 'Die Pest — Ausbreitung, Opferzahlen und gesellschaftliche Folgen',
      passage: 'Dossier zum „Schwarzen Tod“ im 14. Jahrhundert',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Quellenkritische Einordnung zu Todesraten, Judenpogromen und dem späteren Aufkommen der Schnabelmaske.',
    },
    {
      id: 'src-pest-bos',
      author: 'Kirsten I. Bos et al.',
      title: 'A draft genome of Yersinia pestis from victims of the Black Death',
      passage: 'Nature 478 (2011), S. 506–510',
      yearOrPeriod: '2011',
      note: 'Paläogenetischer Nachweis des Pesterregers Yersinia pestis im Massengrab East Smithfield (London, 1348–1350).',
    },
    {
      id: 'src-pest-spyrou',
      author: 'Maria A. Spyrou et al.',
      title: 'The source of the Black Death in fourteenth-century central Eurasia',
      passage: 'Nature 606 (2022), S. 718–724',
      yearOrPeriod: '2022',
      note: 'DNA-Analysen aus dem Tian-Shan-Gebirge (heutiges Kirgisistan) stützen einen Ursprung im späten 1330er Jahrzehnt.',
    },
  ],
  briefingCards: [
    {
      id: 'pest-card-1',
      title: 'Ausbreitung über Handels- und Seewege',
      yearLabel: '1347–1353',
      body: 'Zwischen 1347 und 1353 erreichte eine verheerende Epidemie Europa über Hafenstädte wie Messina, Genua, Venedig und Marseille und breitete sich entlang von Küsten, Flüssen und Fernhandelsrouten bis nach Skandinavien und Russland aus. Paläogenetische DNA-Analysen aus London (2011) und Zentralasien (2022) bestätigen eindeutig das Bakterium Yersinia pestis als Erreger.',
      keyTakeaway:
        'Moderne DNA-Forschung belegt Yersinia pestis als Erreger und verortet den frühen Ausgangspunkt in Zentralasien.',
      sourceIds: ['src-pest-bos', 'src-pest-spyrou', 'src-pest-vasold'],
    },
    {
      id: 'pest-card-2',
      title: 'Gewaltiges Sterben — aber regional sehr unterschiedlich',
      yearLabel: '1348–1350',
      body: 'Chronisten wie Giovanni Boccaccio in Florenz (1348) schildern erschütternd, wie ganze Haushalte ausstarben und Bestattungsrituale zusammenbrachen. Insgesamt starb in Europa wahrscheinlich rund ein Drittel der Bevölkerung — Schätzungen reichen je nach Region deutlich höher oder niedriger, während einzelne Städte wie Mailand oder Teile Polens glimpflicher davonkamen.',
      keyTakeaway:
        'Der „Schwarze Tod“ traf Europa katastrophal, verlief aber keineswegs überall gleichmäßig.',
      uncertainty: {
        summary: 'Exakte Opferzahlen sind mangels moderner Volkszählungen nicht ermittelbar.',
        details:
          'Historiker nennen meist rund 25 bis 50 Prozent Todesopfer in den betroffenen Gebieten (oft grob ein Drittel Europas). Mittelalterliche Chroniken neigen jedoch zu Übertreibungen, und ländliche Regionen sind sehr lückenhaft dokumentiert.',
        sourceIds: ['src-pest-vasold', 'src-pest-boccaccio'],
      },
      sourceIds: ['src-pest-boccaccio', 'src-pest-vasold'],
    },
    {
      id: 'pest-card-3',
      title: 'Sündenböcke, Pogrome und die Machtlosigkeit der Medizin',
      yearLabel: '1348–1351',
      body: 'Da Bakterien und Flöhe unbekannt waren, erklärten gelehrte Ärzte die Seuche vor allem mit verdorbener Luft („Miasma“), göttlichem Zorn oder Planetenkonstellationen. In dieser Ohnmacht eskalierte Hass: In Hunderten Städten — etwa in Straßburg (1349) und Basel — wurden jüdische Gemeinden fälschlich der Brunnenvergiftung bezichtigt und in brutalen Pogromen ermordet.',
      keyTakeaway:
        'Seuchenkrisen trafen nicht nur den Körper, sondern entfesselten Verschwörungsmythen und tödliche Gewalt gegen Minderheiten.',
      sourceIds: ['src-pest-vasold', 'src-pest-boccaccio'],
    },
    {
      id: 'pest-card-4',
      title: 'Langfristige Folgen und die viel jüngere Schnabelmaske',
      yearLabel: '14. Jh. vs. 17. Jh.',
      body: 'Der plötzliche Arbeitskräftemangel veränderte die Gesellschaft spürbar: Überlebende Tagelöhner konnten höhere Löhne durchsetzen, Pachtverträge verschoben sich und die Nutzung arbeitssparender Technik wuchs. Eines aber trugen Ärzte im Jahr 1348 noch nicht: Die berühmte Schnabelmaske entstand erst rund 300 Jahre später im 17. Jahrhundert (oft Charles de Lorme zugeschrieben) und ist berühmt durch einen Druck von 1656.',
      keyTakeaway:
        'Die bekannte Pest-Schnabelmaske gehört in die Frühe Neuzeit (17. Jh.), nicht in das Jahr 1348.',
      uncertainty: {
        summary: 'Der Name „Schwarzer Tod“ stammt ebenfalls nicht aus dem 14. Jahrhundert.',
        details:
          'Die Bezeichnung bürgerte sich in den europäischen Sprachen erst ab dem 16./17. Jahrhundert (als mögliche Lehnübersetzung von lateinisch „atra mors“ — „schrecklicher/finsterer Tod“) ein; Zeitgenossen sprachen meist von der „großen Sterblichkeit“.',
        sourceIds: ['src-pest-vasold'],
      },
      sourceIds: ['src-pest-vasold'],
    },
  ],
  questions: [
    {
      id: 'pest-q-1',
      lessonId: 'pest-spaetmittelalter',
      type: 'multiple_choice',
      prompt:
        'Welchen Befund bestätigten paläogenetische DNA-Untersuchungen (u. a. Bos et al. 2011) an Skeletten aus einem Londoner Pestgrab von 1348–1350?',
      options: [
        {
          id: 'a',
          text: 'Dass das Bakterium Yersinia pestis tatsächlich der Erreger der mittelalterlichen Pandemie war.',
        },
        {
          id: 'b',
          text: 'Dass die Seuche von 1348 ausschließlich durch ein Influenzavirus ausgelöst wurde.',
        },
        {
          id: 'c',
          text: 'Dass die Pest im 14. Jahrhundert ausschließlich über Südamerika nach Europa gelangte.',
        },
        {
          id: 'd',
          text: 'Dass zeitgenössische Ärzte das Antibiotikum bereits erfolgreich einsetzten.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Durch die Analyse alter DNA aus Zähnen im Massengrab von East Smithfield (London) gelang 2011 die Entschlüsselung eines Genoms von Yersinia pestis — damit wurden frühere Alternativhypothesen weitgehend widerlegt.',
      sourceIds: ['src-pest-bos', 'src-pest-spyrou'],
      xpReward: 20,
    },
    {
      id: 'pest-q-2',
      lessonId: 'pest-spaetmittelalter',
      type: 'fact_or_myth',
      prompt: 'Prüfe diese weit verbreitete Vorstellung über den „Schwarzen Tod“:',
      statement:
        'Während der großen Pestwelle von 1348 trugen europäische Ärzte bereits flächendeckend die berühmte lange Schnabelmaske mit Kräuterfüllung.',
      isFact: false,
      explanation:
        'Mythos. Die ikonische Schnabelmaske ist erst für das 17. Jahrhundert sicher belegt — bekannt wurde sie unter anderem durch Paul Fürsts Kupferstich „Doctor Schnabel von Rom“ aus dem Jahr 1656.',
      sourceIds: ['src-pest-vasold'],
      xpReward: 15,
    },
    {
      id: 'pest-q-3',
      lessonId: 'pest-spaetmittelalter',
      type: 'timeline_order',
      prompt:
        'Ordne vier Daten aus der Pest- und Forschungsgeschichte vom frühesten zum spätesten Jahr.',
      items: [
        {
          id: 'tl-pest-furst',
          label: 'Paul Fürsts Stich „Doctor Schnabel von Rom“',
          year: 1656,
          yearLabel: '1656',
        },
        {
          id: 'tl-pest-messina',
          label: 'Auftreten der Pest in süditalienischen Häfen wie Messina',
          year: 1347,
          yearLabel: '1347',
        },
        {
          id: 'tl-pest-bos',
          label: 'DNA-Nachweis von Yersinia pestis aus London (Nature)',
          year: 2011,
          yearLabel: '2011',
        },
        {
          id: 'tl-pest-tournai',
          label: 'Miniatur von Pierart dou Tielt zu den Bestattungen in Tournai',
          year: 1353,
          yearLabel: '1353',
        },
      ],
      correctOrderIds: [
        'tl-pest-messina',
        'tl-pest-tournai',
        'tl-pest-furst',
        'tl-pest-bos',
      ],
      explanation:
        'Die Pandemie traf 1347 Europa; 1353 entstand die Chronik-Miniatur aus Tournai. Die Schnabelmaske erschien im Stich von 1656, und 2011 wies die Genetik Yersinia pestis direkt nach.',
      sourceIds: ['src-pest-vasold', 'src-pest-bos'],
      xpReward: 25,
    },
    {
      id: 'pest-q-4',
      lessonId: 'pest-spaetmittelalter',
      type: 'year_slider',
      prompt:
        'In welchem Jahr erreichte der „Schwarze Tod“ über Häfen wie Messina erstmals das europäische Festland und Sizilien?',
      minYear: 1320,
      maxYear: 1380,
      correctYear: 1347,
      exactTolerance: 2,
      partialTolerance: 6,
      step: 1,
      explanation:
        'Im Herbst 1347 schleppten Handelsschiffe aus dem Schwarzmeerraum die Pest nach Messina (Sizilien) sowie bald darauf nach Genua und Marseille ein.',
      sourceIds: ['src-pest-vasold'],
      xpReward: 25,
    },
    {
      id: 'pest-q-5',
      lessonId: 'pest-spaetmittelalter',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-pest-1',
          cause: 'Fernhandel per Schiff vom Schwarzen Meer ins Mittelmeer',
          effect: 'Rasche Ausbreitung der Epidemie ab 1347 über Hafenstädte',
        },
        {
          id: 'ce-pest-2',
          cause: 'Unkenntnis von Bakterien und Glaube an „Brunnenvergiftung“',
          effect: 'Verheerende Pogrome gegen jüdische Gemeinden (z. B. 1349)',
        },
        {
          id: 'ce-pest-3',
          cause: 'Starker Rückgang der Arbeitskräfte nach 1350',
          effect: 'Steigende Löhne für Tagelöhner und günstigere Pachtbedingungen',
        },
        {
          id: 'ce-pest-4',
          cause: 'Miasma-Lehre im 17. Jahrhundert',
          effect: 'Entwicklung der Schnabelmaske mit Kräutern gegen „schlechte Luft“',
        },
      ],
      explanation:
        'Die Paare zeigen das Zusammenspiel von Handelsnetzen, Angst und Sündenbockmechanismen, langfristigen Wirtschaftsverschiebungen und späteren Schutzvorstellungen.',
      sourceIds: ['src-pest-vasold', 'src-pest-boccaccio'],
      xpReward: 30,
    },
    {
      id: 'pest-q-6',
      lessonId: 'pest-spaetmittelalter',
      type: 'image_choice',
      prompt:
        'In welches Jahrhundert gehört dieser berühmte Stich „Doctor Schnabel von Rom“ — und warum ist das wichtig?',
      imageSrc: 'images/pest-arzt-1656.webp',
      imageAlt:
        'Kolorierter Kupferstich von Paul Fürst (1656): Arzt im dunklen Ledermantel, Hut, langer Schnabelmaske und Zeigestock mit Stundenglas',
      imageCaption: 'Paul Fürst / I. Columbina: „Der Doctor Schnabel von Rom“, Nürnberg 1656.',
      imageAttribution: {
        credit: 'Paul Fürst / I. Columbina (1656)',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Paul_F%C3%BCrst,_Der_Doctor_Schnabel_von_Rom_(coloured_version).png',
      },
      options: [
        {
          id: 'a',
          text: 'Ins 17. Jahrhundert (1656) — er zeigt eine Schutzkleidung der Frühen Neuzeit, nicht den „Schwarzen Tod“ von 1348.',
        },
        {
          id: 'b',
          text: 'Ins 14. Jahrhundert (1348) als offizielles Foto einer städtischen Gesundheitsbehörde.',
        },
        {
          id: 'c',
          text: 'Ins 11. Jahrhundert als Darstellung der ersten europäischen Universität in Bologna.',
        },
        {
          id: 'd',
          text: 'Ins 19. Jahrhundert nach der Entdeckung des Pesterregers durch Alexandre Yersin.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Der untere Drucktext datiert das Blatt ausdrücklich auf „Anno 1656“. Die Schnabelmaske wurde mit wohlriechenden Kräutern gefüllt, um die damals vermutete giftige Luft (Miasmen) abzuhalten.',
      sourceIds: ['src-pest-vasold'],
      xpReward: 20,
    },
    {
      id: 'pest-q-7',
      lessonId: 'pest-spaetmittelalter',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zur mittelalterlichen Pandemie.',
      segments: [
        'Moderne DNA-Analysen bestätigen das Bakterium ',
        ' als Erreger; das Buch „Decamerone“ stammt von ',
        ' (um 1349–1353).',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-yersinia' },
        { id: 'gap-2', correctChipId: 'chip-boccaccio' },
      ],
      chips: [
        { id: 'chip-yersinia', text: 'Yersinia pestis' },
        { id: 'chip-boccaccio', text: 'Giovanni Boccaccio' },
        { id: 'chip-variola', text: 'Variola-Virus' },
        { id: 'chip-petrarca', text: 'Einhard' },
        { id: 'chip-dante', text: 'Plutarch' },
      ],
      explanation:
        'Yersinia pestis ist der bakterielle Pesterreger. Giovanni Boccaccio schilderte den Ausbruch in Florenz (1348) eindringlich in der Einleitung seines „Decamerone“.',
      sourceIds: ['src-pest-bos', 'src-pest-boccaccio'],
      xpReward: 20,
    },
    {
      id: 'pest-q-8',
      lessonId: 'pest-spaetmittelalter',
      type: 'two_bucket_sort',
      prompt: 'Trenne Befunde des 14. Jahrhunderts von späteren Zuschreibungen.',
      buckets: [
        { id: 'm14', label: '14. Jahrhundert (1347–1353)' },
        { id: 'spaeter', label: 'Spätere Zeit / Mythos' },
      ],
      items: [
        { id: 'p-s1', text: 'Chronik-Miniatur aus Tournai (1353)', bucketId: 'm14' },
        { id: 'p-s2', text: 'Boccaccios Pestbericht aus Florenz', bucketId: 'm14' },
        { id: 'p-s3', text: 'Pogrome nach Brunnenvergiftungs-Gerüchten', bucketId: 'm14' },
        { id: 'p-s4', text: 'Stich „Doctor Schnabel von Rom“ (1656)', bucketId: 'spaeter' },
        { id: 'p-s5', text: 'Gebrauch der Formel „Schwarzer Tod“', bucketId: 'spaeter' },
      ],
      explanation:
        'Chronik, Boccaccio und Pogrome gehören unmittelbar in die Jahre 1347–1353. Sowohl die ikonische Schnabelmaske (17. Jh.) als auch der Ausdruck „Schwarzer Tod“ entstanden erst Jahrhunderte später.',
      sourceIds: ['src-pest-vasold', 'src-pest-boccaccio'],
      xpReward: 20,
    },
    {
      id: 'pest-q-9',
      lessonId: 'pest-spaetmittelalter',
      type: 'pair_matching',
      prompt: 'Verbinde jeden Namen oder Begriff mit seiner Rolle in der Pestgeschichte.',
      leftLabel: 'Name / Begriff',
      rightLabel: 'Einordnung',
      pairs: [
        { id: 'pm-p-1', left: 'Yersinia pestis', right: 'Per alter DNA belegter Erreger' },
        { id: 'pm-p-2', left: 'Pierart dou Tielt', right: 'Buchmaler der Tournai-Szene 1353' },
        { id: 'pm-p-3', left: 'Miasma-Lehre', right: 'Erklärung durch „verdorbene Luft“' },
        { id: 'pm-p-4', left: 'Paul Fürst (1656)', right: 'Stich des „Doctor Schnabel“' },
      ],
      explanation:
        'Die vier Paare verknüpfen Erregerforschung, mittelalterliche Bildquelle, zeitgenössisches Krankheitsverständnis und frühneuzeitliche Maskendarstellung.',
      sourceIds: ['src-pest-bos', 'src-pest-vasold'],
      xpReward: 25,
    },
  ],
};
