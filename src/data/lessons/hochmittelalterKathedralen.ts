import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Hochmittelalter — Kathedralen, Baukunst und mittelalterliche Städte.
 */
export const HOCHMITTELALTER_KATHEDRALEN_LESSON: Lesson = {
  id: 'hochmittelalter-kathedralen',
  civilizationId: 'hochmittelalter_europa',
  epochId: 'mittelalter',
  themeId: 'mittelalter',
  orderInCivilization: 1,
  title: 'Kathedralen und Städte',
  subtitle: 'Gotische Lichtarchitektur, Bauhütten und städtische Ordnung',
  periodLabel: 'ca. 1140–1300 n. Chr. (Ausblick 1493)',
  estimatedMinutes: 7,
  historicalFigure: {
    name: 'Abt Suger von Saint-Denis',
    role: 'Abt, Bauherr und Chronist',
    eraLabel: 'ca. 1081–1151 n. Chr.',
  },
  imageSrc: 'images/chartres-kathedrale.webp',
  imageAlt:
    'Westfassade der gotischen Kathedrale von Chartres mit ungleichen Türmen, großer Fensterrose und dreiteiligem Königsportal',
  imageAttribution: {
    credit: 'Dcconsta',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Chartres_cathedral_(West_fa%C3%A7ade).jpg',
  },
  sources: [
    {
      id: 'src-hochma-suger',
      author: 'Abt Suger von Saint-Denis',
      title: 'De administratione / De consecratione',
      passage: 'Chorneubau und Weihe von Saint-Denis (1144)',
      yearOrPeriod: 'ca. 1144–1148 n. Chr.',
      note: 'Zeitgenössische Schriften des Abtes über den Umbau der Abteikirche nördlich von Paris, die Bedeutung von Materialien und das neue Licht („lux nova“).',
    },
    {
      id: 'src-hochma-villard',
      author: 'Villard de Honnecourt',
      title: 'Bauhüttenbuch (Portfolio)',
      passage: 'Bibliothèque nationale de France, MS Fr 19093',
      yearOrPeriod: 'ca. 1220–1240 n. Chr.',
      note: 'Überlieferte Pergamenthandschrift mit rund 250 Skizzen zu Architektur, Geometrie, Maßwerk (u. a. Fensterrosen), Figuren und mechanischen Vorrichtungen.',
    },
    {
      id: 'src-hochma-schedel',
      author: 'Hartmann Schedel (Holzschnitte: Michael Wolgemut, Wilhelm Pleydenwurff)',
      title: 'Liber Chronicarum (Schedelsche Weltchronik)',
      passage: 'Fol. XCIX verso – C recto („Nuremberga“)',
      yearOrPeriod: '1493 n. Chr.',
      note: 'Spätmittelalterliche Reichschronik mit doppelseitiger Stadtansicht Nürnbergs; zeigt Befestigung, Kirchen und Burg aus zeitlich späterer Perspektive als das Hochmittelalter.',
    },
  ],
  briefingCards: [
    {
      id: 'hochma-card-1',
      audioSrc: 'audio/card-hochma-card-1.mp3',
      title: 'Saint-Denis 1144 und das „neue Licht“',
      yearLabel: '1144 n. Chr.',
      body: 'Im Juni 1144 wurde der neue Chor der königlichen Abteikirche Saint-Denis nördlich von Paris geweiht. Unter Abt Suger verbanden die Bauleute Spitzbögen, Kreuzrippengewölbe und schlanke Stützen zu einem offenen, lichtdurchfluteten Raum. Suger beschrieb diese architektonische Wirkung in seinen Schriften De administratione und De consecratione theologisch: Farbiges Licht sollte den Blick der Betrachter vom Irdischen zum Göttlichen lenken.',
      keyTakeaway:
        'Die frühe Gotik entstand nicht bloß als ästhetische Mode, sondern als technisches und theologisches Lichtprogramm.',
      uncertainty: {
        summary: 'Suger war nicht der alleinige Erfinder — und „Gotik“ ist kein zeitgenössischer Name.',
        details:
          'Den Umbau von Saint-Denis prägten maßgeblich namentlich nicht überlieferte Werkmeister. Zeitgenossen sprachen vom „neuen Werk“ (opus modernum) oder „französischen Werk“ (opus francigenum); den Begriff „Gotik“ prägten erst spätere Renaissance-Autoren als abwertendes Urteil.',
        sourceIds: ['src-hochma-suger'],
      },
      sourceIds: ['src-hochma-suger'],
    },
    {
      id: 'hochma-card-2',
      audioSrc: 'audio/card-hochma-card-2.mp3',
      title: 'Chartres: Vom Brand 1194 zur Hochgotik',
      yearLabel: '1194–1260 n. Chr.',
      body: 'In der Nacht des 9. Juni 1194 zerstörte ein verheerender Brand große Teile der romanischen Kathedrale von Chartres; verschont blieben im Wesentlichen die Krypta und die jüngere Westfassade mit dem Königsportal. Die erhaltene Marienreliquie stärkte die Spendenbereitschaft enorm, sodass der Neubau rasch anlief. Durch mächtiges Strebewerk an den Außenmauern konnten die Wände des dreigeschossigen Langhauses weitgehend durch große Buntglasfenster aufgelöst werden. Die feierliche Schlussweihe fand 1260 statt.',
      keyTakeaway:
        'Äußeres Strebewerk verlagerte den Gewölbeschub nach außen und ermöglichte riesige Fensterflächen im Inneren.',
      uncertainty: {
        summary: 'Namen der leitenden Baumeister und genaue Baukosten bleiben weitgehend unbekannt.',
        details:
          'Zwar war der Kernbau um 1220 weitgehend fertiggestellt, doch zog sich die Vollendung bis zur Weihe 1260 — und der markante Nordturm entstand sogar erst im frühen 16. Jahrhundert. Die Gesamtzahl der Arbeitsstunden und exakten Ausgaben lässt sich mangels lückenloser Rechnungsbücher nicht beziffern.',
        sourceIds: ['src-hochma-villard'],
      },
      sourceIds: ['src-hochma-villard'],
    },
    {
      id: 'hochma-card-3',
      audioSrc: 'audio/card-hochma-card-3.mp3',
      title: 'Bauhütten und geometrisches Wissen',
      yearLabel: 'ca. 1220–1240 n. Chr.',
      body: 'Großbaustellen wie Chartres, Reims oder Straßburg wurden von spezialisierten Bauhütten organisiert, in denen Steinmetze, Zimmerleute, Glaser und Schmiede über Jahrzehnte zusammenarbeiteten. Da moderne Statikformeln fehlten, sicherten Bauleiter die Proportionen mithilfe praktischer Geometrie, Zirkel und Schnur. Ein außergewöhnliches Zeugnis dieser Arbeitswelt ist das überlieferte Skizzenbuch (MS Fr 19093) des Villard de Honnecourt aus dem frühen 13. Jahrhundert.',
      keyTakeaway:
        'Gotische Kathedralen beruhten auf jahrzehntelangem Handwerkswissen, praktischer Geometrie und langfristiger Baustellenlogistik.',
      uncertainty: {
        summary: 'Villard de Honnecourts genaue berufliche Rolle wird in der Forschung diskutiert.',
        details:
          'Lange galt Villard als alleiniger Architekt der von ihm skizzierten Kirchen. Neuere Studien betonen jedoch, dass nicht belegt ist, ob er jemals eine Großkathedrale selbst leitete oder die Sammlung eher als weitgereister Zeichner und Werkmeister für die Hüttentradition anlegte.',
        sourceIds: ['src-hochma-villard'],
      },
      sourceIds: ['src-hochma-villard'],
    },
    {
      id: 'hochma-card-4',
      audioSrc: 'audio/card-hochma-card-4.mp3',
      title: 'Die wachsende Stadt als Trägerin der Großbauten',
      yearLabel: '12.–15. Jh. n. Chr.',
      body: 'Im Hochmittelalter wuchsen Handel, Geldwirtschaft und Städtebau im westlichen Europa deutlich an. Bischöfe, Domkapitel, Adel, Kaufmannsgilden und Handwerkszünfte finanzierten Kathedralen und Pfarrkirchen gemeinsam als Ausdruck von Frömmigkeit und bürgerlichem Selbstbewusstsein. Befestigungsmauern, Märkte, Kirchtürme und Burgen prägten über Jahrhunderte das europäische Stadtbild — eindrücklich sichtbar etwa auf der kolorierten Ansicht Nürnbergs in der Schedelschen Weltchronik.',
      keyTakeaway:
        'Wirtschaftlicher Aufschwung, Handel und städtische Gemeinschaften schufen die finanzielle Grundlage für monumentale Sakralbauten.',
      uncertainty: {
        summary: 'Die Schedelsche Nürnberger Ansicht stammt aus dem späten 15. Jahrhundert, nicht aus dem Hochmittelalter.',
        details:
          'Der berühmte Holzschnitt aus dem Jahr 1493 (Fol. XCIX verso – C recto) zeigt eine bereits stark ausgebaute spätmittelalterliche Reichsstadt mit doppelter Mauer und Kaiserburg. Zudem sind historische Stadtansichten der Schedelschen Chronik teilweise schematisiert und komprimiert, nicht maßstäbliche Vermessungspläne.',
        sourceIds: ['src-hochma-schedel'],
      },
      sourceIds: ['src-hochma-schedel'],
    },
  ],
  questions: [
    {
      id: 'hochma-q-1',
      lessonId: 'hochmittelalter-kathedralen',
      type: 'multiple_choice',
      prompt:
        'Welches konstruktive Prinzip erlaubte in hochgotischen Kathedralen wie Chartres deutlich größere Fensterflächen als in romanischen Kirchen?',
      options: [
        {
          id: 'a',
          text: 'Spitzbögen, Kreuzrippengewölbe und ein äußeres Strebewerk, das den Schub der Gewölbe nach außen ableitete.',
        },
        {
          id: 'b',
          text: 'Versteckte Stahlträger, die seit 1144 im Inneren der Außenmauern verschweißt wurden.',
        },
        {
          id: 'c',
          text: 'Der vollständige Verzicht auf Gewölbe zugunsten leichter Zeltplanen über dem Hauptschiff.',
        },
        {
          id: 'd',
          text: 'Extrem verdickte, fensterlose Außenmauern aus ungebranntem Lehm.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Bündelung der Lasten in Rippen und Stützen sowie die Ableitung des Seitenschubs über Strebebögen und Strebepfeiler entlasteten die Zwischenwände. Dadurch konnten große Flächen mit bunten Glasfenstern gefüllt werden.',
      sourceIds: ['src-hochma-suger', 'src-hochma-villard'],
      xpReward: 20,
    },
    {
      id: 'hochma-q-2',
      lessonId: 'hochmittelalter-kathedralen',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zur Bezeichnung gotischer Architektur:',
      statement:
        'Der Begriff „Gotik“ stammt nicht von den mittelalterlichen Dombaumeistern selbst, sondern entstand erst Jahrhunderte später in der Renaissance als ursprünglich abwertende Fremdbezeichnung.',
      isFact: true,
      explanation:
        'Richtig. Zeitgenossen wie Abt Suger im 12. Jahrhundert sprachen vom „neuen Werk“ (opus modernum) oder „französischen Werk“ (opus francigenum). Erst Autoren der italienischen Renaissance prägten „gotisch“ als abwertende Gegenüberstellung zur Antike.',
      sourceIds: ['src-hochma-suger'],
      xpReward: 15,
    },
    {
      id: 'hochma-q-3',
      lessonId: 'hochmittelalter-kathedralen',
      type: 'timeline_order',
      prompt:
        'Bringe diese vier Wegmarken der mittelalterlichen Bau- und Stadtüberlieferung in die richtige zeitliche Reihenfolge.',
      items: [
        {
          id: 'tl-hochma-weihe-chartres',
          label: 'Schlussweihe der hochgotischen Kathedrale von Chartres',
          year: 1260,
          yearLabel: '1260 n. Chr.',
        },
        {
          id: 'tl-hochma-brand-chartres',
          label: 'Brand der romanischen Kathedrale von Chartres',
          year: 1194,
          yearLabel: '1194 n. Chr.',
        },
        {
          id: 'tl-hochma-schedel',
          label: 'Druck der Schedelschen Weltchronik mit Nürnberger Ansicht',
          year: 1493,
          yearLabel: '1493 n. Chr.',
        },
        {
          id: 'tl-hochma-saint-denis',
          label: 'Weihe des neuen Chors von Saint-Denis unter Abt Suger',
          year: 1144,
          yearLabel: '1144 n. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-hochma-saint-denis',
        'tl-hochma-brand-chartres',
        'tl-hochma-weihe-chartres',
        'tl-hochma-schedel',
      ],
      explanation:
        '1144 wurde der Chor von Saint-Denis geweiht. Nach dem Brand von 1194 entstand der hochgotische Neubau von Chartres, dessen Schlussweihe 1260 stattfand. Die Schedelsche Weltchronik mit der Ansicht Nürnbergs erschien deutlich später im Jahr 1493.',
      sourceIds: [
        'src-hochma-suger',
        'src-hochma-villard',
        'src-hochma-schedel',
      ],
      xpReward: 25,
    },
    {
      id: 'hochma-q-4',
      lessonId: 'hochmittelalter-kathedralen',
      type: 'year_slider',
      prompt:
        'In welchem Jahr zerstörte ein Brand die romanische Kathedrale von Chartres und löste den hochgotischen Neubau aus?',
      minYear: 1120,
      maxYear: 1280,
      correctYear: 1194,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        'Am 9. Juni 1194 verwüstete ein Großfeuer Stadt und Kathedrale von Chartres. Da die Westfassade mit dem Königsportal und die verehrte Marienreliquie erhalten blieben, begann umgehend der Neubau im hochgotischen Stil.',
      sourceIds: ['src-hochma-villard'],
      xpReward: 25,
    },
    {
      id: 'hochma-q-5',
      lessonId: 'hochmittelalter-kathedralen',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache der passenden historischen Wirkung zu.',
      pairs: [
        {
          id: 'ce-hochma-1',
          cause: 'Abt Sugers Lichtkonzeption (lux nova) beim Chorumbau von Saint-Denis',
          effect: 'Offene Raumgestaltung mit großen farbigen Glasfenstern statt massiver Wände',
        },
        {
          id: 'ce-hochma-2',
          cause: 'Stadt- und Kathedralbrand von Chartres (1194) bei geretteter Reliquie',
          effect: 'Rasch einsetzender Neubau auf breiter Spenden- und Stiftungsbasis',
        },
        {
          id: 'ce-hochma-3',
          cause: 'Fehlen neuzeitlicher Statikberechnungen auf Großbaustellen',
          effect: 'Einsatz praktischer Geometrie und Bauhüttentradition (dokumentiert z. B. bei Villard)',
        },
        {
          id: 'ce-hochma-4',
          cause: 'Wachstum von Handel, Handwerk und bürgerlichem Wohlstand in den Städten',
          effect: 'Aufwendige Befestigungen, Märkte und repräsentative Großkirchen',
        },
      ],
      explanation:
        'Theologie, Bautechnik, handwerkliche Organisation und städtische Wirtschaft wirkten beim Bau der großen Kathedralen untrennbar zusammen.',
      sourceIds: [
        'src-hochma-suger',
        'src-hochma-villard',
        'src-hochma-schedel',
      ],
      xpReward: 30,
    },
    {
      id: 'hochma-q-6',
      lessonId: 'hochmittelalter-kathedralen',
      type: 'image_choice',
      prompt:
        'Was lässt sich an der erhaltenen Westfassade der Kathedrale von Chartres direkt erkennen?',
      imageSrc: 'images/chartres-kathedrale.webp',
      imageAlt:
        'Westfassade der Kathedrale von Chartres mit zwei unterschiedlich gestalteten Türmen, großer Fensterrose, drei Lanzettfenstern und dreiteiligem Portal',
      imageCaption: 'Westfassade der Kathedrale von Chartres',
      imageAttribution: {
        credit: 'Dcconsta',
        license: 'CC BY-SA 3.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Chartres_cathedral_(West_fa%C3%A7ade).jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Die Kombination aus dem älteren dreiteiligen Königsportal, großer Fensterrose und zwei deutlich unterschiedlich gestalteten Türmen aus verschiedenen Bauphasen.',
        },
        {
          id: 'b',
          text: 'Eine streng symmetrische, vollständig in einem einzigen Jahr gegossene Betonfassade.',
        },
        {
          id: 'c',
          text: 'Den Zustand nach einem vollständigen Abriss des Portals im Jahr 1194.',
        },
        {
          id: 'd',
          text: 'Eine klassisch antike Tempelfront ohne jede Fensteröffnung.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Westfassade von Chartres macht jahrhundertelanges Weiterbauen unmittelbar sichtbar: Unten blieben die Portale des 12. Jahrhunderts nach dem Brand von 1194 erhalten, darüber liegen die große Fensterrose und die drei hohen Lanzettfenster, während der reich verzierte Nordturm (links) erst deutlich später als der schlichtere Südturm (rechts) vollendet wurde.',
      sourceIds: ['src-hochma-villard'],
      xpReward: 20,
    },
    {
      id: 'hochma-q-7',
      lessonId: 'hochmittelalter-kathedralen',
      type: 'image_choice',
      prompt:
        'Wie ordnest du diese kolorierte Ansicht Nürnbergs („Nuremberga“) aus der Schedelschen Weltchronik von 1493 quellenkritisch richtig ein?',
      imageSrc: 'images/mittelalter-zunft-stadt.webp',
      imageAlt:
        'Kolorierter doppelseitiger Holzschnitt von Nürnberg aus der Schedelschen Weltchronik von 1493 mit Stadtmauer, Türmen, Kirchen und Burg',
      imageCaption: 'Nürnberg in der Schedelschen Weltchronik (1493), Fol. XCIX verso – C recto',
      imageAttribution: {
        credit: 'Michel Wolgemut, Wilhelm Pleydenwurff (Text: Hartmann Schedel)',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Nuremberg_chronicles_-_Nuremberga.png',
      },
      options: [
        {
          id: 'a',
          text: 'Als spätmittelalterliche, teilweise verdichtete Stadtansicht einer befestigten Reichsstadt mit Mauern, Türmen, Kirchen und Burg — nicht als exakt vermessenen Plan des 12. Jahrhunderts.',
        },
        {
          id: 'b',
          text: 'Als zeitgenössische Fotografie aus dem Gründungsjahr der Abtei Saint-Denis 1144.',
        },
        {
          id: 'c',
          text: 'Als maßstabsgetreues Katasterbild, das sämtliche Zünfte und Einwohnerzahlen lückenlos verzeichnet.',
        },
        {
          id: 'd',
          text: 'Als Idealentwurf einer unbefestigten Dorfsiedlung ohne Stadtmauer und Sakralbauten.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Holzschnitt aus dem Jahr 1493 veranschaulicht zwar eindrücklich den Typus der befestigten mittelalterlichen Stadt mit doppelter Mauer, Türmen, Kirchen (S. Lorentii, S. Sebaldi) und Kaiserburg, entstand aber rund 250–350 Jahre nach den frühen gotischen Kathedralbauten und verdichtet das Stadtbild künstlerisch.',
      uncertainty: {
        summary: 'Stadtansichten des 15. Jahrhunderts vereinen Beobachtung und Stilisierung.',
        details:
          'Einzelne markante Bauten Nürnbergs sind im Holzschnitt identifizierbar, doch Proportionen, Dichte der Häuser und Blickwinkel folgen der Darstellungskonvention der Schedelschen Werkstatt und nicht einer kartografischen Vermessung.',
        sourceIds: ['src-hochma-schedel'],
      },
      sourceIds: ['src-hochma-schedel'],
      xpReward: 20,
    },
    {
      id: 'hochma-q-8',
      lessonId: 'hochmittelalter-kathedralen',
      type: 'odd_one_out',
      prompt: 'Welches Bauelement passt nicht zur Konstruktion gotischer Kathedralen?',
      categoryHint: 'Architektur des Hochmittelalters',
      options: [
        { id: 'a', text: 'Spitzbogen' },
        { id: 'b', text: 'Kreuzrippengewölbe' },
        { id: 'c', text: 'Außenliegendes Strebewerk' },
        { id: 'd', text: 'Stahlbeton-Skelettbau' },
      ],
      oddOptionId: 'd',
      explanation:
        'Spitzbogen, Kreuzrippengewölbe und Strebewerk leiteten die Gewölbelasten gezielt nach außen ab und ermöglichten große Fensterflächen. Der Stahlbeton-Skelettbau gehört in das späte 19. und 20. Jahrhundert.',
      sourceIds: ['src-hochma-suger', 'src-hochma-villard'],
      xpReward: 20,
    },
  ],
};
