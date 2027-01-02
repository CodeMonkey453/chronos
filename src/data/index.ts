import type {
  Artifact,
  Civilization,
  Epoch,
  EpochId,
  Lesson,
  Question,
} from '../types/domain.ts';
import { ARTIFACTS as RAW_ARTIFACTS } from './artifacts.ts';
import { CIVILIZATIONS } from './civilizations.ts';
import { EPOCHS } from './epochs.ts';
import { AEGYPTEN_PYRAMIDEN_LESSON } from './lessons/aegyptenPyramiden.ts';
import { ALEXANDER_HELLENISMUS_LESSON } from './lessons/alexanderHellenismus.ts';
import { ATHEN_DEMOKRATIE_LESSON } from './lessons/athenDemokratie.ts';
import { AUFKLAERUNG_FRANZOESISCHE_REVOLUTION_LESSON } from './lessons/aufklaerungFranzoesischeRevolution.ts';
import { CAESAR_RUBIKON_LESSON } from './lessons/caesarRubikon.ts';
import { ERSTER_WELTKRIEG_LESSON } from './lessons/ersterWeltkrieg.ts';
import { GOEBEKLI_TEPE_LESSON } from './lessons/goebekliTepe.ts';
import { GUTENBERG_BUCHDRUCK_LESSON } from './lessons/gutenbergBuchdruck.ts';
import { HOCHMITTELALTER_KATHEDRALEN_LESSON } from './lessons/hochmittelalterKathedralen.ts';
import { INDUSTRIELLE_REVOLUTION_LESSON } from './lessons/industrielleRevolution.ts';
import { ITALIEN_FLORENZ_RENAISSANCE_LESSON } from './lessons/italienFlorenzRenaissance.ts';
import { ITALIEN_RISORGIMENTO_1861_LESSON } from './lessons/italienRisorgimento1861.ts';
import { ITALIEN_ROM_PETERSDOM_BAROCK_LESSON } from './lessons/italienRomPetersdomBarock.ts';
import { ITALIEN_SPRACHE_KULTUR_LESSON } from './lessons/italienSpracheKultur.ts';
import { ITALIEN_VENEDIG_MARKUSDOM_LESSON } from './lessons/italienVenedigMarkusdom.ts';
import { KALTER_KRIEG_BERLINER_MAUER_LESSON } from './lessons/kalterKriegBerlinerMauer.ts';
import { KARL_DER_GROSSE_LESSON } from './lessons/karlDerGrosse.ts';
import { KOLONIALISMUS_BERLINER_KONFERENZ_LESSON } from './lessons/kolonialismusBerlinerKonferenz.ts';
import { KOLUMBUS_AMERIKAS_1492_LESSON } from './lessons/kolumbusAmerikas1492.ts';
import { LASCAUX_HOEHLENKUNST_LESSON } from './lessons/lascauxHoehlenkunst.ts';
import { LEONARDO_RENAISSANCE_LESSON } from './lessons/leonardoRenaissance.ts';
import { MESOPOTAMIEN_KEILSCHRIFT_LESSON } from './lessons/mesopotamienKeilschrift.ts';
import { MITTELALTER_HANSE_LESSON } from './lessons/mittelalterHanse.ts';
import { MONDLANDUNG_1969_LESSON } from './lessons/mondlandung1969.ts';
import { NEOLITHISCHE_REVOLUTION_LESSON } from './lessons/neolithischeRevolution.ts';
import { PEST_SPAETMITTELALTER_LESSON } from './lessons/pestSpaetmittelalter.ts';
import { POMPEJI_VESUV_LESSON } from './lessons/pompejiVesuv.ts';
import { REFORMATION_1517_LESSON } from './lessons/reformation1517.ts';
import { ROM_AUGUSTUS_KAISERZEIT_LESSON } from './lessons/romAugustusKaiserzeit.ts';
import { ROM_GRUENDUNG_REPUBLIK_LESSON } from './lessons/romGruendungRepublik.ts';
import { ROM_HANNIBAL_PUNISCHE_KRIEGE_LESSON } from './lessons/romHannibalPunischeKriege.ts';
import { ROM_LIMES_ENDE_WESTREICH_LESSON } from './lessons/romLimesEndeWestreich.ts';
import { WEIMARER_REPUBLIK_KRISE_LESSON } from './lessons/weimarerRepublikKrise.ts';
import { WIENER_KONGRESS_1848_LESSON } from './lessons/wienerKongress1848.ts';
import { WIKINGER_SEEFAHRT_LESSON } from './lessons/wikingerSeefahrt.ts';
import {
  ALL_OVERVIEW_MEDIA_PACKS,
  ANTIKE_OVERVIEW_MEDIA,
  ITALIEN_KULTUR_MEDIA_PACK,
  ROEMER_MEDIA_PACK,
  TOPIC_PATHS,
  getOverviewMediaById,
  getTopicPathById,
  getTopicPathsForLesson,
} from './paths/index.ts';
import { ARTIFACT_TAGS, LESSON_TAGS } from './taxonomyTags.ts';

export const ARTIFACTS: readonly Artifact[] = RAW_ARTIFACTS.map((artifact) => {
  const tags = ARTIFACT_TAGS[artifact.id];
  if (!tags) {
    return artifact;
  }
  return {
    ...artifact,
    countries: artifact.countries ?? tags.countries,
    themes: artifact.themes ?? tags.themes,
  };
});

export {
  ALL_OVERVIEW_MEDIA_PACKS,
  ANTIKE_OVERVIEW_MEDIA,
  CIVILIZATIONS,
  EPOCHS,
  ITALIEN_KULTUR_MEDIA_PACK,
  ROEMER_MEDIA_PACK,
  TOPIC_PATHS,
  getOverviewMediaById,
  getTopicPathById,
  getTopicPathsForLesson,
};

const RAW_LESSONS: readonly Lesson[] = [
  LASCAUX_HOEHLENKUNST_LESSON,
  NEOLITHISCHE_REVOLUTION_LESSON,
  GOEBEKLI_TEPE_LESSON,
  MESOPOTAMIEN_KEILSCHRIFT_LESSON,
  AEGYPTEN_PYRAMIDEN_LESSON,
  ATHEN_DEMOKRATIE_LESSON,
  ALEXANDER_HELLENISMUS_LESSON,
  ROM_GRUENDUNG_REPUBLIK_LESSON,
  ROM_HANNIBAL_PUNISCHE_KRIEGE_LESSON,
  CAESAR_RUBIKON_LESSON,
  ROM_AUGUSTUS_KAISERZEIT_LESSON,
  POMPEJI_VESUV_LESSON,
  ROM_LIMES_ENDE_WESTREICH_LESSON,
  KARL_DER_GROSSE_LESSON,
  WIKINGER_SEEFAHRT_LESSON,
  HOCHMITTELALTER_KATHEDRALEN_LESSON,
  MITTELALTER_HANSE_LESSON,
  ITALIEN_VENEDIG_MARKUSDOM_LESSON,
  PEST_SPAETMITTELALTER_LESSON,
  GUTENBERG_BUCHDRUCK_LESSON,
  LEONARDO_RENAISSANCE_LESSON,
  ITALIEN_FLORENZ_RENAISSANCE_LESSON,
  ITALIEN_ROM_PETERSDOM_BAROCK_LESSON,
  ITALIEN_SPRACHE_KULTUR_LESSON,
  REFORMATION_1517_LESSON,
  KOLUMBUS_AMERIKAS_1492_LESSON,
  INDUSTRIELLE_REVOLUTION_LESSON,
  AUFKLAERUNG_FRANZOESISCHE_REVOLUTION_LESSON,
  WIENER_KONGRESS_1848_LESSON,
  ITALIEN_RISORGIMENTO_1861_LESSON,
  KOLONIALISMUS_BERLINER_KONFERENZ_LESSON,
  ERSTER_WELTKRIEG_LESSON,
  WEIMARER_REPUBLIK_KRISE_LESSON,
  MONDLANDUNG_1969_LESSON,
  KALTER_KRIEG_BERLINER_MAUER_LESSON,
];

export const LESSONS: readonly Lesson[] = RAW_LESSONS.map((lesson) => {
  const tags = LESSON_TAGS[lesson.id];
  if (!tags) {
    return lesson;
  }
  return {
    ...lesson,
    countries: lesson.countries ?? tags.countries,
    themes: lesson.themes ?? tags.themes,
  };
});

export function getEpochById(id: EpochId): Epoch | undefined {
  return EPOCHS.find((epoch) => epoch.id === id);
}

export function getCivilizationById(id: string): Civilization | undefined {
  return CIVILIZATIONS.find((civilization) => civilization.id === id);
}

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}

export function getLessonsForCivilization(
  civilizationId: string,
): readonly Lesson[] {
  return LESSONS.filter(
    (lesson) => lesson.civilizationId === civilizationId,
  ).sort((a, b) => a.orderInCivilization - b.orderInCivilization);
}

export function getAllQuestions(): ReadonlyArray<{
  question: Question;
  lesson: Lesson;
}> {
  const result: Array<{ question: Question; lesson: Lesson }> = [];
  for (const lesson of LESSONS) {
    for (const question of lesson.questions) {
      result.push({ question, lesson });
    }
  }
  return result;
}

export interface ImageCreditEntry {
  imageSrc: string;
  title: string;
  credit: string;
  license: string;
  sourceUrl: string;
}

export function collectImageCredits(
  lessons: readonly Lesson[],
  artifacts: readonly Artifact[],
): readonly ImageCreditEntry[] {
  const bySource = new Map<string, ImageCreditEntry>();

  for (const lesson of lessons) {
    if (
      lesson.imageSrc &&
      lesson.imageAttribution &&
      !bySource.has(lesson.imageSrc)
    ) {
      bySource.set(lesson.imageSrc, {
        imageSrc: lesson.imageSrc,
        title: lesson.title,
        ...lesson.imageAttribution,
      });
    }
    for (const question of lesson.questions) {
      if (question.type === 'image_choice' && !bySource.has(question.imageSrc)) {
        bySource.set(question.imageSrc, {
          imageSrc: question.imageSrc,
          title: question.imageCaption ?? question.imageAlt,
          ...question.imageAttribution,
        });
      }
    }
  }

  for (const artifact of artifacts) {
    if (
      artifact.imageSrc &&
      artifact.imageAttribution &&
      !bySource.has(artifact.imageSrc)
    ) {
      bySource.set(artifact.imageSrc, {
        imageSrc: artifact.imageSrc,
        title: artifact.title,
        ...artifact.imageAttribution,
      });
    }
  }

  return Array.from(bySource.values()).sort((a, b) =>
    a.title.localeCompare(b.title, 'de-DE'),
  );
}

export function getQuestionById(
  questionId: string,
): { question: Question; lesson: Lesson } | undefined {
  for (const lesson of LESSONS) {
    const question = lesson.questions.find((item) => item.id === questionId);
    if (question) {
      return { question, lesson };
    }
  }
  return undefined;
}
