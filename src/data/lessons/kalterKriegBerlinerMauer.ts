import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Kalter Krieg und Berliner Mauer (1961–1989).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE).
 */
export const KALTER_KRIEG_BERLINER_MAUER_LESSON: Lesson = {
  id: 'kalter-krieg-berliner-mauer',
  civilizationId: 'deutschland_kalter_krieg',
  epochId: 'jh20',
  themeId: 'moderne',
  orderInCivilization: 1,
  title: 'Berliner Mauer (1961–1989)',
  subtitle: 'Mauerbau, Todesopfer des Grenzregimes und friedlicher Fall 1989',
  periodLabel: '1961–1989',
  estimatedMinutes: 8,
  imageSrc: 'images/berliner-mauer-fall-1989.webp',
  imageAlt:
    'Historische Fotografie vom November 1989: Menschen aus Ost und West stehen dicht gedrängt auf der Berliner Mauer direkt vor dem Brandenburger Tor',
  imageAttribution: {
    credit: 'Unbekannt / Repro: Lear 21 (Wikimedia Commons)',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:West_and_East_Germans_at_the_Brandenburg_Gate_in_1989.jpg',
  },
  historicalFigure: {
    name: 'Berliner Bürgerinnen und Bürger zwischen Teilung und Friedlicher Revolution',
    role: 'Alltag, Flucht und Protest entlang der Mauer',
    eraLabel: '1961–1989',
  },
  sources: [
    {
      id: 'src-mauer-stiftung',
      author: 'Stiftung Berliner Mauer / Chronik der Mauer',
      title: 'Todesopfer an der Berliner Mauer 1961–1989',
      passage: 'Wissenschaftliches Forschungsprojekt zur Dokumentation der Opfer',
      yearOrPeriod: 'laufende Dokumentation',
      note: 'Dokumentiert mindestens 140 nachgewiesene Todesopfer an oder im Zusammenhang mit der Berliner Mauer.',
    },
    {
      id: 'src-mauer-schabowski',
      author: 'Günter Schabowski (SED-Politbüro)',
      title: 'Pressekonferenz vom 9. November 1989 in Ost-Berlin',
      passage: 'Protokoll/Mitschnitt zur Frage nach dem Inkrafttreten der Reiseregelung',
      yearOrPeriod: '9. November 1989',
      note: 'Antwort „Das trifft nach meiner Kenntnis … ist das sofort, unverzüglich“ löste den Andrang an den Übergängen aus.',
    },
    {
      id: 'src-mauer-dhm',
      author: 'Deutsches Historisches Museum (LeMO)',
      title: 'Bau und Fall der Berliner Mauer (1961–1989)',
      passage: 'Abriegelung 13. August 1961 bis Öffnung Bornholmer Straße 9. November 1989',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Kontext von Massenflucht aus der DDR, Ost-West-Konflikt und Friedlicher Revolution.',
    },
    {
      id: 'src-mauer-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb)',
      title: 'Die Berliner Mauer — Symbol des Kalten Krieges',
      passage: 'Ursachen des Mauerbaus, Grenzregime und Mauerfall',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Stellt klar, dass die Mauer die DDR-Flucht stoppen sollte und 1989 nicht allein durch ein Versehen fiel.',
    },
  ],
  briefingCards: [
    {
      id: 'mauer-card-1',
      title: '13. August 1961: Warum die Mauer gebaut wurde',
      yearLabel: '13. August 1961',
      body: 'Zwischen 1949 und Sommer 1961 verließen Millionen Menschen die DDR in Richtung Bundesrepublik — zuletzt häufig über die noch offene Sektorengrenze in Berlin. Noch am 15. Juni 1961 behauptete Walter Ulbricht öffentlich, niemand habe die Absicht, eine Mauer zu errichten. In der Nacht zum 13. August 1961 riegelten DDR-Einheiten West-Berlin jedoch mit Stacheldraht, Straßenaufbrüchen und bald Betonmauern ab.',
      keyTakeaway:
        'Die DDR-Propaganda sprach von einem „antifaschistischen Schutzwall“ — tatsächlich richtete sich die Mauer vor allem gegen die eigene flüchtende Bevölkerung.',
      sourceIds: ['src-mauer-dhm', 'src-mauer-bpb'],
    },
    {
      id: 'mauer-card-2',
      title: 'Das tödliche Grenzregime (1961–1989)',
      yearLabel: '1961–1989',
      body: 'Aus dem provisorischen Drahtverhau entstand ein tief gestaffeltes Sperrsystem aus Hinterlandmauer, Todesstreifen, Wachtürmen, Lichtanlagen und bewaffneten Grenzposten mit Schießbefehl. Familien, Nachbarschaften und Arbeitswege blieben 28 Jahre lang durchtrennt.',
      keyTakeaway:
        'Die Berliner Mauer war kein simples Bauwerk, sondern ein militarisiertes System zur Verhinderung von Flucht.',
      uncertainty: {
        summary: 'Die exakte Gesamtzahl aller Todesopfer ist nicht endgültig abgeschlossen.',
        details:
          'Die Stiftung Berliner Mauer weist nach strengen Kriterien mindestens 140 Todesopfer direkt an der Berliner Mauer (1961–1989) nach — darunter Flüchtende, versehentlich Getötete und erschossene Grenzsoldaten. Weitere unklare Verdachtsfälle werden historisch geprüft; die Opferzahlen an der gesamten innerdeutschen Grenze liegen deutlich höher.',
        sourceIds: ['src-mauer-stiftung'],
      },
      sourceIds: ['src-mauer-stiftung', 'src-mauer-bpb'],
    },
    {
      id: 'mauer-card-3',
      title: 'Friedliche Revolution und Schabowskis Satz',
      yearLabel: 'Herbst 1989',
      body: 'Der Fall der Mauer war kein reiner Zufall: Monatelange Montagsdemonstrationen in Leipzig und anderen Städten, Massenflucht über Ungarn und Botschaften sowie Reformen in der Sowjetunion (Gorbatschow) brachten die SED-Führung unter extremen Druck. Am Abend des 9. November 1989 verlas Politbüromitglied Günter Schabowski unvorbereitet eine neue Reiseregelung und sagte auf Nachfrage: „Das trifft nach meiner Kenntnis … ist das sofort, unverzüglich.“',
      keyTakeaway:
        'Schabowskis Pressekonferenz war der Auslöser — die eigentliche Ursache des Mauerfalls war die breite Friedliche Revolution in der DDR.',
      sourceIds: ['src-mauer-schabowski', 'src-mauer-bpb', 'src-mauer-dhm'],
    },
    {
      id: 'mauer-card-4',
      title: 'Bornholmer Straße: Die Nacht vom 9. November 1989',
      yearLabel: '9. November 1989',
      body: 'Zehntausende Ost-Berliner strömten noch am selben Abend zu den Grenzübergängen. Am Übergang Bornholmer Straße entschied der überforderte Leiter der Passkontrolle, Harald Jäger, ohne Rückendeckung aus der politischen Führung, den Schlagbaum zu öffnen und die Menschen ohne Kontrolle nach West-Berlin passieren zu lassen. Weitere Übergänge folgten in derselben Nacht.',
      keyTakeaway:
        'Am Ende verhinderte besonnenes Handeln vor Ort unter dem Druck friedlicher Massen ein Blutvergießen.',
      uncertainty: {
        summary: 'Die exakte Minute der vollständigen Öffnung schwankt in Erinnerungsberichten.',
        details:
          'Je nach Quelle — erst einzelne kontrollierte Ausreisen, dann völliger Wegfall der Kontrollen am Schlagbaum — werden für die Bornholmer Straße Zeitpunkte zwischen etwa 22:45 Uhr und 23:30 Uhr genannt.',
        sourceIds: ['src-mauer-dhm', 'src-mauer-stiftung'],
      },
      sourceIds: ['src-mauer-dhm', 'src-mauer-stiftung'],
    },
  ],
  questions: [
    {
      id: 'mauer-q-1',
      lessonId: 'kalter-krieg-berliner-mauer',
      type: 'multiple_choice',
      prompt:
        'Was war der entscheidende Grund für den Bau der Berliner Mauer in der Nacht zum 13. August 1961?',
      options: [
        {
          id: 'a',
          text: 'Die Abwanderung von Millionen Menschen aus der DDR über die noch offene Grenze in Berlin zu stoppen.',
        },
        {
          id: 'b',
          text: 'Einen drohenden militärischen Großangriff der Schweiz abzuwehren.',
        },
        {
          id: 'c',
          text: 'Die Wiedervereinigung Deutschlands schon im Sommer 1961 vorzubereiten.',
        },
        {
          id: 'd',
          text: 'Die Stadt Berlin in vier gleich große Freihandelszonen zu verwandeln.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Durch die offene Sektorengrenze in Berlin verlor die DDR bis Sommer 1961 Millionen meist junger und gut ausgebildeter Menschen. Der Mauerbau stoppte diese Abwanderung gewaltsam.',
      sourceIds: ['src-mauer-dhm', 'src-mauer-bpb'],
      xpReward: 20,
    },
    {
      id: 'mauer-q-2',
      lessonId: 'kalter-krieg-berliner-mauer',
      type: 'fact_or_myth',
      prompt: 'Prüfe diese Aussage zur Maueröffnung am 9. November 1989:',
      statement:
        'Nach Günter Schabowskis Pressekonferenz strömten Tausende Menschen zu den Übergängen; am Übergang Bornholmer Straße öffneten Grenzposten unter wachsendem Druck als Erstes die Schranken.',
      isFact: true,
      explanation:
        'Richtig. Nach dem Ausstrahlungsschub der Pressekonferenz gab der überforderte Passkontrollleiter Harald Jäger an der Bornholmer Straße am späten Abend des 9. November 1989 den Übergang frei.',
      sourceIds: ['src-mauer-schabowski', 'src-mauer-dhm'],
      xpReward: 15,
    },
    {
      id: 'mauer-q-3',
      lessonId: 'kalter-krieg-berliner-mauer',
      type: 'timeline_order',
      prompt:
        'Ordne vier Daten zur Geschichte der Berliner Mauer vom frühesten zum spätesten Jahr.',
      items: [
        {
          id: 'tl-mauer-fall',
          label: 'Öffnung der Berliner Mauer an der Bornholmer Straße',
          year: 1989,
          yearLabel: '9. Nov. 1989',
        },
        {
          id: 'tl-mauer-bau',
          label: 'Beginn der Abriegelung West-Berlins (Mauerbau)',
          year: 1961,
          yearLabel: '13. Aug. 1961',
        },
        {
          id: 'tl-mauer-unity',
          label: 'Formelle Deutsche Einheit (Beitritt der DDR)',
          year: 1990,
          yearLabel: '3. Okt. 1990',
        },
        {
          id: 'tl-mauer-ddr',
          label: 'Gründung der DDR',
          year: 1949,
          yearLabel: 'Okt. 1949',
        },
      ],
      correctOrderIds: [
        'tl-mauer-ddr',
        'tl-mauer-bau',
        'tl-mauer-fall',
        'tl-mauer-unity',
      ],
      explanation:
        'Die DDR wurde 1949 gegründet; 1961 folgte der Mauerbau, am 9. November 1989 der Mauerfall und am 3. Oktober 1990 die Deutsche Einheit.',
      sourceIds: ['src-mauer-dhm', 'src-mauer-bpb'],
      xpReward: 25,
    },
    {
      id: 'mauer-q-4',
      lessonId: 'kalter-krieg-berliner-mauer',
      type: 'year_slider',
      prompt:
        'In welchem Jahr wurde die Berliner Mauer errichtet und West-Berlin abgeriegelt?',
      minYear: 1945,
      maxYear: 1995,
      correctYear: 1961,
      exactTolerance: 2,
      partialTolerance: 6,
      step: 1,
      explanation:
        'Am 13. August 1961 begann der Bau der Berliner Mauer; sie stand 28 Jahre lang bis zum 9. November 1989.',
      sourceIds: ['src-mauer-dhm', 'src-mauer-stiftung'],
      xpReward: 25,
    },
    {
      id: 'mauer-q-5',
      lessonId: 'kalter-krieg-berliner-mauer',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-mauer-1',
          cause: 'Anhaltende Massenflucht aus der DDR bis Sommer 1961',
          effect: 'Abriegelung West-Berlins ab dem 13. August 1961',
        },
        {
          id: 'ce-mauer-2',
          cause: 'Montagsdemonstrationen und Fluchtwelle über Ungarn 1989',
          effect: 'Druck auf die SED-Führung zu einer neuen Reiseregelung',
        },
        {
          id: 'ce-mauer-3',
          cause: 'Schabowskis unvorbereitete Antwort „sofort, unverzüglich“',
          effect: 'Sofortiger Andrang Zehntausender an Berliner Übergängen',
        },
        {
          id: 'ce-mauer-4',
          cause: 'Bewaffnetes Grenzregime mit Schießbefehl (1961–1989)',
          effect: 'Mindestens 140 nachgewiesene Todesopfer an der Mauer',
        },
      ],
      explanation:
        'Die vier Paare verbinden politische Ursachen des Mauerbaus, das tödliche Grenzregime und die Verkettung von Protest und Auslöser im Herbst 1989.',
      sourceIds: ['src-mauer-stiftung', 'src-mauer-schabowski', 'src-mauer-bpb'],
      xpReward: 30,
    },
    {
      id: 'mauer-q-6',
      lessonId: 'kalter-krieg-berliner-mauer',
      type: 'image_choice',
      prompt:
        'Was dokumentiert diese historische Schwarz-Weiß-Aufnahme vom 20. November 1961?',
      imageSrc: 'images/berliner-mauer-bau-1961.webp',
      imageAlt:
        'Schwarz-Weiß-Foto vom 20. November 1961: Bauarbeiter und Kräne errichten und verstärken Betonelemente an der Berliner Mauer unter Bewachung',
      imageCaption: 'Ausbau der Berliner Mauer, 20. November 1961 (U.S. National Archives).',
      imageAttribution: {
        credit: 'U.S. National Archives (20. Nov. 1961)',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Berlin_Wall_1961-11-20.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Den zügigen Ausbau der zunächst provisorischen Stacheldrahtsperre zu einer massiven Betonmauer im Herbst 1961.',
        },
        {
          id: 'b',
          text: 'Den Abriss der Mauer unmittelbar nach der Rede Günter Schabowskis 1989.',
        },
        {
          id: 'c',
          text: 'Den Bau des Reichstagsgebäudes im späten 19. Jahrhundert.',
        },
        {
          id: 'd',
          text: 'Die Errichtung einer U-Bahn-Linie im Jahr 1928.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Bereits wenige Monate nach dem 13. August 1961 ersetzten Baukolonnen unter Bewachung die ersten Drahtverhaue durch massive Betonsegmente — sichtbar an Kränen und Platten auf dem Foto vom 20. November 1961.',
      sourceIds: ['src-mauer-dhm'],
      xpReward: 20,
    },
    {
      id: 'mauer-q-7',
      lessonId: 'kalter-krieg-berliner-mauer',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zum Mauerfall und den Opferzahlen.',
      segments: [
        'Die erste Grenzöffnung geschah am 9. November 1989 an der ',
        '; laut Stiftung Berliner Mauer starben mindestens ',
        ' Menschen an der Mauer.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-bornholm' },
        { id: 'gap-2', correctChipId: 'chip-140' },
      ],
      chips: [
        { id: 'chip-bornholm', text: 'Bornholmer Straße' },
        { id: 'chip-140', text: '140' },
        { id: 'chip-potsdam', text: 'Glienicker Brücke' },
        { id: 'chip-12', text: '12' },
        { id: 'chip-checkpoint', text: 'Helmstedt' },
      ],
      explanation:
        'An der Bornholmer Straße öffneten sich am Abend des 9. November 1989 erstmals die Schranken. Die Stiftung Berliner Mauer dokumentiert mindestens 140 Todesopfer im Zeitraum 1961–1989.',
      sourceIds: ['src-mauer-stiftung', 'src-mauer-dhm'],
      xpReward: 20,
    },
    {
      id: 'mauer-q-8',
      lessonId: 'kalter-krieg-berliner-mauer',
      type: 'two_bucket_sort',
      prompt: 'Ordne jedes Ereignis dem Mauerbau (1961) oder dem Mauerfall (1989) zu.',
      buckets: [
        { id: 'b1961', label: 'Mauerbau (1961)' },
        { id: 'f1989', label: 'Mauerfall (1989)' },
      ],
      items: [
        { id: 'mw-s1', text: 'Ulbrichts Aussage vor der Abriegelung', bucketId: 'b1961' },
        { id: 'mw-s2', text: '13. August: Stacheldraht in Berlin', bucketId: 'b1961' },
        { id: 'mw-s3', text: 'Montagsdemonstrationen in Leipzig', bucketId: 'f1989' },
        { id: 'mw-s4', text: 'Schabowskis Pressekonferenz', bucketId: 'f1989' },
        { id: 'mw-s5', text: 'Öffnung an der Bornholmer Straße', bucketId: 'f1989' },
      ],
      explanation:
        'Die Trennung zeigt, wie sich 1961 der abrupte Abschluss gegen Flucht und 1989 der friedliche Umbruch mit Massenprotest und Pressekonferenz gegenüberstehen.',
      sourceIds: ['src-mauer-dhm', 'src-mauer-schabowski'],
      xpReward: 20,
    },
    {
      id: 'mauer-q-9',
      lessonId: 'kalter-krieg-berliner-mauer',
      type: 'pair_matching',
      prompt: 'Verbinde Person oder Institution mit ihrer Rolle in der Mauergeschichte.',
      leftLabel: 'Person / Institution',
      rightLabel: 'Rolle',
      pairs: [
        { id: 'pm-mw-1', left: 'Walter Ulbricht', right: 'Dementierte Mauerbau im Juni 1961' },
        { id: 'pm-mw-2', left: 'Günter Schabowski', right: 'Pressekonferenz am 9. Nov. 1989' },
        { id: 'pm-mw-3', left: 'Harald Jäger', right: 'Öffnete die Bornholmer Straße' },
        { id: 'pm-mw-4', left: 'Stiftung Berliner Mauer', right: 'Dokumentiert mind. 140 Opfer' },
      ],
      explanation:
        'Die vier Zuordnungen spannen den Bogen von der Abriegelung 1961 über den 9. November 1989 bis zur heutigen wissenschaftlichen Aufarbeitung.',
      sourceIds: ['src-mauer-stiftung', 'src-mauer-schabowski', 'src-mauer-dhm'],
      xpReward: 25,
    },
  ],
};
