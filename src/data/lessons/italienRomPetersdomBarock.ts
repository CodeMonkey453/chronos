import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Rom — Pantheon, Petersdom und Barock (125 n. Chr. – 1762).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const ITALIEN_ROM_PETERSDOM_BAROCK_LESSON: Lesson = {
  id: 'italien-rom-petersdom-barock',
  civilizationId: 'italien_renaissance_barock',
  epochId: 'fruehe_neuzeit',
  themeId: 'neuzeit',
  orderInCivilization: 2,
  title: 'Rom: Pantheon, Petersdom & Barock',
  subtitle: 'Vom antiken Tempel zur Kirche, Sixtinische Kapelle und Berninis Plätze',
  periodLabel: 'ca. 125–1762',
  estimatedMinutes: 8,
  imageSrc: 'images/rom-petersdom-bernini.webp',
  imageAlt:
    'Blick über den Tiber auf die Fassade und die mächtige Kuppel des Petersdoms in Rom',
  imageAttribution: {
    credit: 'Jebulon / Wikimedia Commons',
    license: 'CC0',
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Saint_Peter%27s_Basilica_facade,_Rome,_Italy.jpg",
  },
  countries: ['italien'],
  themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
  historicalFigure: {
    name: 'Gian Lorenzo Bernini',
    role: 'Bildhauer und Architekt des römischen Barock',
    eraLabel: '1598–1680',
  },
  sources: [
    {
      id: 'src-rom-barock-pantheon',
      author: 'Ministero della Cultura (Italien) / Pantheon Roma',
      title: 'Baugeschichte des Pantheon unter Hadrian und Weihung 609',
      passage: 'Betonkuppel (43,3 m Ø), Opaion und Umwandlung durch Papst Bonifatius IV.',
      yearOrPeriod: 'aktuelle Museumsdokumentation',
    },
    {
      id: 'src-rom-barock-vatikan',
      author: 'Musei Vaticani / Fabbrica di San Pietro',
      title: 'Baugeschichte von Neu-St.-Peter (1506–1626) und Sixtinischer Kapelle',
      passage: 'Entwürfe von Bramante, Michelangelo, Carlo Maderno und Gian Lorenzo Bernini',
      yearOrPeriod: 'aktuelle Museumsdokumentation',
    },
    {
      id: 'src-rom-barock-trevi',
      author: 'Sovrintendenza Capitolina ai Beni Culturali',
      title: 'Fontana di Trevi (1732–1762)',
      passage: 'Endpunkt des Aquädukts Acqua Vergine, Entwurf Nicola Salvi',
      yearOrPeriod: 'aktuelle Stadtdokumentation',
    },
  ],
  briefingCards: [
    {
      id: 'rom-barock-card-1',
      title: 'Warum das Pantheon bis heute steht',
      yearLabel: 'um 125 & 609 n. Chr.',
      body: 'Der heutige Rundbau des Pantheon entstand unter Kaiser Hadrian (um 118–128 n. Chr.) — obwohl der Architrav noch den Namen seines Vorgängers Marcus Agrippa trägt. Mit 43,3 Metern Spannweite gilt die Kuppel aus römischem Gussbeton mit abgestuften Zuschlägen und offenem Lichtauge (Opaion) als älteste und größte unverstärkte Betonkuppel der Welt. 609 weihte Papst Bonifatius IV. den Tempel zur christlichen Kirche — das schützte ihn vor dem Verfall.',
      keyTakeaway:
        'Die Umwidmung zur Kirche rettete das Pantheon davor, vollständig als Steinbruch abgetragen zu werden.',
      uncertainty: {
        summary: 'Der Architekt des hadrianischen Neubaus ist unbekannt.',
        details:
          'Oft wird Apollodor von Damaskus vermutet, ein sicherer schriftlicher Beleg für seine Urheberschaft fehlt jedoch.',
        sourceIds: ['src-rom-barock-pantheon'],
      },
      sourceIds: ['src-rom-barock-pantheon'],
    },
    {
      id: 'rom-barock-card-2',
      title: 'Neubau des Petersdoms über der alten Basilika',
      yearLabel: '1506–1626',
      body: 'Der heutige Petersdom ist kein spätantikes Original: 1506 ließ Papst Julius II. die baufällige konstantinische Basilika aus dem 4. Jahrhundert schrittweise abtragen und neu errichten. Donato Bramante, Michelangelo (Kuppel), Carlo Maderno (Fassade) und später Gian Lorenzo Bernini bauten über 120 Jahre an dem gewaltigen Kirchenraum — mitfinanziert durch umstrittene Ablassgelder, die die Reformation mit auslösten.',
      keyTakeaway:
        'Zwischen Planung, Abriss und Weihe 1626 verband der Petersdom Renaissance, Gegenreformation und Barock.',
      sourceIds: ['src-rom-barock-vatikan'],
    },
    {
      id: 'rom-barock-card-3',
      title: 'Sixtinische Kapelle: Deckenfresko als Großbaustelle',
      yearLabel: '1508–1512',
      body: 'In der Sixtinischen Kapelle malte Michelangelo zwischen 1508 und 1512 auf über 500 Quadratmetern die Schöpfungsgeschichte — anders als im Film meist nicht liegend, sondern stehend mit nach hinten gebogenem Kopf auf einem selbst entworfenen Gerüst. Sein „Jüngstes Gericht“ an der Altarwand folgte erst Jahrzehnte später (1536–1541).',
      keyTakeaway:
        'Technisches Freskomalen erforderte rasches Arbeiten auf täglich frisch aufgetragenem Kalkputz (giornate).',
      sourceIds: ['src-rom-barock-vatikan'],
    },
    {
      id: 'rom-barock-card-4',
      title: 'Römischer Barock: Plätze wie offene Bühnen',
      yearLabel: '1656–1762',
      body: 'Nach der Reformation nutzte das Papsttum eindrucksvolle Architektur als sichtbare Erneuerung. Bernini umschloss den Petersplatz ab 1656 mit geschwungenen Säulengängen („umarmende Arme“), während Nicola Salvis Fontana di Trevi (1732–1762) einen antiken Aquädukt — die Acqua Vergine — in ein rauschendes barockes Theater aus Stein und Wasser verwandelte.',
      keyTakeaway:
        'Im römischen Barock greifen Stadtplanung, Skulptur, Licht und Wasser nahtlos ineinander.',
      sourceIds: ['src-rom-barock-vatikan', 'src-rom-barock-trevi'],
    },
  ],
  questions: [
    {
      id: 'rom-barock-q-1',
      lessonId: 'italien-rom-petersdom-barock',
      type: 'multiple_choice',
      xpReward: 15,
      prompt: 'Warum überstand das antike Pantheon das Mittelalter besser als viele andere Tempel Roms?',
      options: [
        { id: 'a', text: 'Es lag versteckt unter einer Lavaschicht' },
        { id: 'b', text: 'Es wurde 609 als christliche Kirche geweiht und weiter genutzt' },
        { id: 'c', text: 'Es bestand vollständig aus unzerstörbarem Eisen' },
        { id: 'd', text: 'Es wurde erst im 19. Jahrhundert errichtet' },
      ],
      correctOptionId: 'b',
      explanation:
        'Durch die Weihe zur Kirche „Santa Maria ad Martyres“ (609) blieb das Pantheon intakt — allerdings wurden einzelne Bronzeplatten der Vorhalle später dennoch eingeschmolzen.',
      sourceIds: ['src-rom-barock-pantheon'],
    },
    {
      id: 'rom-barock-q-2',
      lessonId: 'italien-rom-petersdom-barock',
      type: 'fact_or_myth',
      xpReward: 15,
      prompt: 'Fakt oder Mythos?',
      statement:
        'Der heutige Petersdom in Rom steht seit Kaiser Konstantin im 4. Jahrhundert architektonisch unverändert an derselben Stelle.',
      isFact: false,
      explanation:
        'Mythos: Ab 1506 ließ Papst Julius II. die spätantike Basilika abtragen und durch den heutigen Renaissance- und Barockbau ersetzen (geweiht 1626).',
      sourceIds: ['src-rom-barock-vatikan'],
    },
    {
      id: 'rom-barock-q-3',
      lessonId: 'italien-rom-petersdom-barock',
      type: 'image_choice',
      xpReward: 20,
      imageSrc: 'images/rom-pantheon.webp',
      imageAlt:
        'Säulenhalle und Rotunde des Pantheon in Rom mit der lateinischen Inschrift M. AGRIPPA L. F. COS. TERTIUM FECIT',
      imageCaption: 'Vorderseite des Pantheon an der Piazza della Rotonda',
      imageAttribution: {
        credit: 'Roberta Dragan / Wikimedia Commons',
        license: 'CC BY-SA 2.5',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rome_Pantheon_front.jpg',
      },
      prompt: 'Welches Detail zeigt die lateinische Inschrift über den Säulen dieses Baus?',
      options: [
        { id: 'a', text: 'Die Bauleitung von Gian Lorenzo Bernini im Jahr 1656' },
        { id: 'b', text: 'Das Fertigstellungsjahr des Trevi-Brunnens 1762' },
        { id: 'c', text: 'Den Namen von Marcus Agrippa — obwohl Hadrian den heutigen Bau errichten ließ' },
        { id: 'd', text: 'Die Namen aller zwölf Apostel aus der Zeit Konstantins' },
      ],
      correctOptionId: 'c',
      explanation:
        'Kaiser Hadrian übernahm bei seinem Neubau um 118–128 n. Chr. respektvoll die Widmungsinschrift von Marcus Agrippa, der den Vorgängerbau gestiftet hatte.',
      sourceIds: ['src-rom-barock-pantheon'],
    },
    {
      id: 'rom-barock-q-4',
      lessonId: 'italien-rom-petersdom-barock',
      type: 'image_choice',
      xpReward: 20,
      imageSrc: 'images/rom-fontana-di-trevi.webp',
      imageAlt:
        'Barocker Trevi-Brunnen in Rom mit Triumphbogen-Fassade, Oceanus-Statue und gestuften Kalksteinfelsen über türkisfarbenem Wasser',
      imageCaption: 'Fontana di Trevi, vollendet 1762',
      imageAttribution: {
        credit: 'Diliff / Wikimedia Commons',
        license: 'CC BY 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Trevi_Fountain,_Rome,_Italy_2_-_May_2007.jpg',
      },
      prompt: 'Welches antike Infrastruktur-Bauwerk bildet den technischen Endpunkt hinter diesem Barockbrunnen?',
      options: [
        { id: 'a', text: 'Die römische Wasserleitung Acqua Vergine (ursprünglich Aqua Virgo)' },
        { id: 'b', text: 'Ein mittelalterlicher Burggraben der Medici' },
        { id: 'c', text: 'Der unterirdische Kanal des Tiber-Hafens in Ostia' },
        { id: 'd', text: 'Die Dampfpumpe von James Watt' },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Trevi-Brunnen inszeniert den Endpunkt der bereits 19 v. Chr. von Agrippa eingeweihten Wasserleitung Aqua Virgo (heute Acqua Vergine).',
      sourceIds: ['src-rom-barock-trevi'],
    },
    {
      id: 'rom-barock-q-5',
      lessonId: 'italien-rom-petersdom-barock',
      type: 'year_slider',
      xpReward: 20,
      prompt: 'In welchem Jahr wurde der heutige Neubau des Petersdoms feierlich geweiht?',
      minYear: 1500,
      maxYear: 1765,
      correctYear: 1626,
      exactTolerance: 3,
      partialTolerance: 20,
      step: 1,
      explanation:
        'Nach rund 120 Jahren Bauzeit seit dem Grundstein 1506 weihte Papst Urban VIII. den neuen Petersdom am 18. November 1626.',
      sourceIds: ['src-rom-barock-vatikan'],
    },
    {
      id: 'rom-barock-q-6',
      lessonId: 'italien-rom-petersdom-barock',
      type: 'cloze_chips',
      xpReward: 15,
      prompt: 'Vervollständige die Aussage zu Rom zwischen Antike und Barock.',
      segments: [
        'Die Kolonnaden um den Petersplatz entwarf ',
        ', während die offene Dachöffnung des Pantheon als ',
        ' bezeichnet wird.',
      ],
      gaps: [
        { id: 'g1', correctChipId: 'bernini' },
        { id: 'g2', correctChipId: 'opaion' },
      ],
      chips: [
        { id: 'bernini', text: 'Bernini' },
        { id: 'opaion', text: 'Opaion' },
        { id: 'botticelli', text: 'Botticelli' },
        { id: 'campanile', text: 'Campanile' },
        { id: 'maderno', text: 'Maderno' },
      ],
      explanation:
        'Gian Lorenzo Bernini schuf ab 1656 die halbkreisförmigen Kolonnaden am Petersplatz; das zentrale runde Lichtauge im Pantheon heißt Opaion (oder Oculus).',
      sourceIds: ['src-rom-barock-pantheon', 'src-rom-barock-vatikan'],
    },
    {
      id: 'rom-barock-q-7',
      lessonId: 'italien-rom-petersdom-barock',
      type: 'pair_matching',
      xpReward: 20,
      prompt: 'Verbinde die römischen Bauwerke mit ihrem Stil oder ihrer Epoche.',
      leftLabel: 'Bauwerk',
      rightLabel: 'Prägende Gestaltung',
      pairs: [
        { id: 'p1', left: 'Pantheon-Kuppel', right: 'Römischer Gussbeton mit Opaion' },
        { id: 'p2', left: 'Sixtinische Kapelle', right: 'Michelangelos Fresken (1508–1512)' },
        { id: 'p3', left: 'Petersplatz-Kolonnaden', right: 'Hochbarock von Bernini' },
        { id: 'p4', left: 'Fontana di Trevi', right: 'Spätbarock am Aquädukt-Ende' },
      ],
      explanation:
        'Rom schichtet Bau- und Stilphasen direkt übereinander — von kaiserzeitlicher Betontechnik bis zum spätbarocken Stadtbrunnen.',
      sourceIds: ['src-rom-barock-pantheon', 'src-rom-barock-vatikan', 'src-rom-barock-trevi'],
    },
    {
      id: 'rom-barock-q-8',
      lessonId: 'italien-rom-petersdom-barock',
      type: 'two_bucket_sort',
      xpReward: 15,
      prompt: 'Ordne die Aussagen dem antiken Pantheon oder dem barocken Petersdom zu.',
      buckets: [
        { id: 'pantheon', label: 'Pantheon' },
        { id: 'petersdom', label: 'Neu-St.-Peter / Platz' },
      ],
      items: [
        { id: 'i1', text: 'Römische Betonkuppel mit offenem Lichtauge', bucketId: 'pantheon' },
        { id: 'i2', text: '1506 begonnen, mitfinanziert durch Ablassgelder', bucketId: 'petersdom' },
        { id: 'i3', text: 'Kolonnaden-Säulengänge von Bernini', bucketId: 'petersdom' },
        { id: 'i4', text: '609 zur christlichen Kirche umgeweiht', bucketId: 'pantheon' },
      ],
      explanation:
        'Das Pantheon verbindet antiken Tempelbau mit christlicher Umwidmung; Neu-St.-Peter entstand erst ab dem 16. Jahrhundert als Neubau der Renaissance und des Barock.',
      sourceIds: ['src-rom-barock-pantheon', 'src-rom-barock-vatikan'],
    },
    {
      id: 'rom-barock-q-9',
      lessonId: 'italien-rom-petersdom-barock',
      type: 'odd_one_out',
      xpReward: 15,
      categoryHint: 'Meister des Petersdoms',
      prompt: 'Wer gehörte nicht zu den prägenden Baumeistern von Neu-St.-Peter und Petersplatz?',
      options: [
        { id: 'a', text: 'Donato Bramante' },
        { id: 'b', text: 'Michelangelo Buonarroti' },
        { id: 'c', text: 'Gian Lorenzo Bernini' },
        { id: 'd', text: 'Johannes Gutenberg' },
      ],
      oddOptionId: 'd',
      explanation:
        'Johannes Gutenberg entwickelte im 15. Jahrhundert in Mainz den Buchdruck mit beweglichen Metalllettern und war nicht am Bau des Petersdoms beteiligt.',
      sourceIds: ['src-rom-barock-vatikan'],
    },
  ],
};
