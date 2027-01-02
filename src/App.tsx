import { MotionConfig } from 'framer-motion';
import { ArrowLeft, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router';
import { AppShell } from './components/AppShell.tsx';
import { PwaUpdateBanner } from './components/PwaUpdateBanner.tsx';
import { isContentTheme, isCountryId } from './data/taxonomy.ts';
import type { ContentTheme, CountryId } from './types/index.ts';
import {
  ANTIKE_OVERVIEW_MEDIA,
  ARTIFACTS,
  CIVILIZATIONS,
  collectImageCredits,
  EPOCHS,
  getAllQuestions,
  getLessonById,
  getOverviewMediaById,
  getQuestionById,
  getTopicPathById,
  LESSONS,
  TOPIC_PATHS,
} from './data/index.ts';
import {
  AiChatDrawer,
  AiHubView,
  AiSettingsPanel,
  type AiChatContext,
} from './features/ai-chat/index.ts';
import { AudioNarrationBar } from './features/audio/index.ts';
import { CivilizationsView, TimelineView } from './features/explore/index.ts';
import {
  getDueReviewItems,
  StartDashboard,
} from './features/learning/index.ts';
import {
  LessonSession,
  ReviewSession,
  type ReviewSessionItem,
} from './features/lesson/index.ts';
import {
  DailyChallengeSession,
  MuseumView,
  type DailyChallengePoolItem,
} from './features/museum/index.ts';
import {
  CoursesHubView,
  GuidedLessonSession,
  PathBossMixSession,
  selectBossMixQuestions,
  TopicPathView,
} from './features/paths/index.ts';
import {
  ImageCreditsSection,
  OnboardingView,
  ProfileView,
} from './features/profile/index.ts';
import {
  useChronosState,
  type UseChronosStateResult,
} from './hooks/useChronosState.ts';
import type {
  AiSettings,
  Artifact,
  BriefingCard,
  EpochId,
  HistoricalUncertainty,
  Lesson,
  LessonResult,
  LocalDateString,
  PathBossMixResult,
  ProfileIconId,
  Question,
  ReviewQueueItem,
  ReviewResult,
  SourceReference,
} from './types/index.ts';
import { resolveAssetUrl } from './utils/assetUrl.ts';
import { getTodayLocalDate } from './utils/localDate.ts';

const DAILY_CHALLENGE_POOL: readonly DailyChallengePoolItem[] =
  getAllQuestions().map(({ question, lesson }) => ({
    question,
    lessonTitle: lesson.title,
    sources: lesson.sources,
  }));

const LESSONS_BY_ID = new Map<string, Lesson>(
  LESSONS.map((lesson) => [lesson.id, lesson]),
);

const ARTIFACTS_BY_ID = new Map<string, Artifact>(
  ARTIFACTS.map((artifact) => [artifact.id, artifact]),
);

function formatSourcesSummary(
  sourceIds: readonly string[],
  sources: readonly SourceReference[],
): string | undefined {
  if (sourceIds.length === 0 || sources.length === 0) {
    return undefined;
  }
  const byId = new Map<string, SourceReference>();
  for (const source of sources) {
    byId.set(source.id, source);
  }
  const lines: string[] = [];
  const seen = new Set<string>();
  for (const id of sourceIds) {
    if (seen.has(id)) {
      continue;
    }
    const source = byId.get(id);
    if (!source) {
      continue;
    }
    seen.add(id);
    const meta = [source.passage, source.yearOrPeriod]
      .filter(Boolean)
      .join(', ');
    lines.push(
      `${source.author}: ${source.title}${meta ? ` (${meta})` : ''}${source.note ? ` — ${source.note}` : ''}`,
    );
  }
  return lines.length > 0 ? lines.join('\n') : undefined;
}

function formatUncertaintySummary(
  uncertainty: HistoricalUncertainty | undefined,
): string | undefined {
  if (!uncertainty) {
    return undefined;
  }
  return uncertainty.details
    ? `${uncertainty.summary} ${uncertainty.details}`
    : uncertainty.summary;
}

function buildCardAiContext(lesson: Lesson, card: BriefingCard): AiChatContext {
  return {
    lessonTitle: lesson.title,
    periodLabel: lesson.periodLabel,
    historicalFigure: lesson.historicalFigure,
    cardTitle: card.title,
    cardBody: card.body,
    uncertaintySummary: formatUncertaintySummary(card.uncertainty),
    sourcesSummary: formatSourcesSummary(card.sourceIds, lesson.sources),
  };
}

function buildQuestionAiContext(
  lesson: Lesson,
  question: Question,
): AiChatContext {
  return {
    lessonTitle: lesson.title,
    periodLabel: lesson.periodLabel,
    historicalFigure: lesson.historicalFigure,
    questionPrompt: question.prompt,
    explanation: question.explanation,
    uncertaintySummary: formatUncertaintySummary(question.uncertainty),
    sourcesSummary: formatSourcesSummary(question.sourceIds, lesson.sources),
  };
}

interface AskAiButtonProps {
  onClick: () => void;
}

function AskAiButton({ onClick }: AskAiButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{
        backgroundColor: 'var(--lesson-surface-muted, #f2eee6)',
        borderColor: 'var(--lesson-border, #e5dfd5)',
        color: 'var(--lesson-ink, #181715)',
        outlineColor: 'var(--lesson-accent, #8a5a32)',
      }}
    >
      <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>KI fragen</span>
    </button>
  );
}

function buildDueReviewItems(
  reviewQueue: readonly ReviewQueueItem[],
  today: LocalDateString,
): ReviewSessionItem[] {
  const dueEntries = getDueReviewItems(reviewQueue, today);
  const items: ReviewSessionItem[] = [];

  for (const entry of dueEntries) {
    const resolved = getQuestionById(entry.questionId);
    if (!resolved) {
      continue;
    }
    items.push({
      question: resolved.question,
      lessonTitle: resolved.lesson.title,
      sources: resolved.lesson.sources,
    });
  }

  return items;
}

interface StorageNoticeBannerProps {
  message: string;
  onDismiss: () => void;
}

function StorageNoticeBanner({ message, onDismiss }: StorageNoticeBannerProps) {
  return (
    <aside
      role="status"
      aria-live="polite"
      className="border-b border-hairline bg-stone-subtle text-ink"
    >
      <div className="mx-auto flex w-full max-w-lg items-center justify-between gap-3 px-5 py-2.5">
        <p className="min-w-0 flex-1 text-xs leading-relaxed text-ink">
          {message}
        </p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Speicherhinweis schließen"
          className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-hairline/60 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}

interface EditorialNoticeScreenProps {
  kicker: string;
  title: string;
  description: string;
  onBack: () => void;
}

function EditorialNoticeScreen({
  kicker,
  title,
  description,
  onBack,
}: EditorialNoticeScreenProps) {
  return (
    <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
      <div
        className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-between px-5 pt-8"
        style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
      >
        <main className="space-y-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
            {kicker}
          </p>
          <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink">
            {title}
          </h1>
          <p className="text-[15px] leading-relaxed text-ink-muted">
            {description}
          </p>
        </main>

        <footer className="pt-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Zurück zur Übersicht</span>
          </button>
        </footer>
      </div>
    </div>
  );
}

interface LessonRouteProps {
  profileId: string;
  hapticsEnabled: boolean;
  audioPlaybackRate: number;
  aiSettings: AiSettings;
  onChangeAiProvider: (provider: AiSettings['activeProvider']) => void;
  onPlaybackRateChange: (rate: number) => void;
  onCompleteLesson: (profileId: string, result: LessonResult) => void;
}

function LessonRoute({
  profileId,
  hapticsEnabled,
  audioPlaybackRate,
  aiSettings,
  onChangeAiProvider,
  onPlaybackRateChange,
  onCompleteLesson,
}: LessonRouteProps) {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [chatContext, setChatContext] = useState<AiChatContext | null>(null);
  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  if (!lesson) {
    return (
      <EditorialNoticeScreen
        kicker="Lektion"
        title="Lektion nicht gefunden"
        description="Die gewählte Lektion konnte nicht geöffnet werden oder ist noch nicht verfügbar."
        onBack={() => navigate('/')}
      />
    );
  }

  return (
    <>
      <LessonSession
        key={`${profileId}:${lesson.id}`}
        lesson={lesson}
        hapticsEnabled={hapticsEnabled}
        onComplete={(result) => onCompleteLesson(profileId, result)}
        onExit={() => navigate('/')}
        renderBriefingAudio={(card) => (
          <AudioNarrationBar
            text={`${card.title}. ${card.body}${card.keyTakeaway ? ` ${card.keyTakeaway}` : ''}`}
            audioSrc={card.audioSrc ? resolveAssetUrl(card.audioSrc) : undefined}
            playbackRate={audioPlaybackRate}
            onPlaybackRateChange={onPlaybackRateChange}
          />
        )}
        renderBriefingActions={(card) => (
          <AskAiButton
            onClick={() => setChatContext(buildCardAiContext(lesson, card))}
          />
        )}
        renderQuestionActions={(question) => (
          <AskAiButton
            onClick={() =>
              setChatContext(buildQuestionAiContext(lesson, question))
            }
          />
        )}
      />

      <AiChatDrawer
        open={chatContext !== null}
        onClose={() => setChatContext(null)}
        context={
          chatContext ?? {
            lessonTitle: lesson.title,
            periodLabel: lesson.periodLabel,
            historicalFigure: lesson.historicalFigure,
          }
        }
        aiSettings={aiSettings}
        onChangeProvider={onChangeAiProvider}
        onOpenSettings={() => {
          setChatContext(null);
          navigate('/profil');
        }}
      />
    </>
  );
}

interface ReviewRouteProps {
  profileId: string;
  initialReviewQueue: readonly ReviewQueueItem[];
  hapticsEnabled: boolean;
  onCompleteReview: (profileId: string, result: ReviewResult) => void;
}

function ReviewRoute({
  profileId,
  initialReviewQueue,
  hapticsEnabled,
  onCompleteReview,
}: ReviewRouteProps) {
  const navigate = useNavigate();
  // Einmaliger Snapshot beim Einstieg verhindert, dass ReviewSession nach dem
  // Abschluss der letzten Frage vor der eigenen Zusammenfassung ausblendet.
  const [reviewItems] = useState<ReviewSessionItem[]>(() =>
    buildDueReviewItems(initialReviewQueue, getTodayLocalDate()),
  );

  if (reviewItems.length === 0) {
    return (
      <EditorialNoticeScreen
        kicker="Heute wiederholen"
        title="Keine Wiederholungen fällig"
        description="Alle fälligen Fragen wurden bereits bearbeitet. Neue Aufgaben erscheinen automatisch nach dem 1/3/7-Tage-Rhythmus."
        onBack={() => navigate('/')}
      />
    );
  }

  return (
    <ReviewSession
      items={reviewItems}
      hapticsEnabled={hapticsEnabled}
      onComplete={(result) => onCompleteReview(profileId, result)}
      onExit={() => navigate('/')}
    />
  );
}

interface CoursesHubRouteProps {
  chronos: UseChronosStateResult;
}

function CoursesHubRoute({ chronos }: CoursesHubRouteProps) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawLand = searchParams.get('land');
  const rawTheme = searchParams.get('thema');
  const selectedCountry: CountryId | 'alle' = isCountryId(rawLand)
    ? rawLand
    : 'alle';
  const selectedTheme: ContentTheme | 'alle' = isContentTheme(rawTheme)
    ? rawTheme
    : 'alle';

  const updateFilter = (
    nextCountry: CountryId | 'alle',
    nextTheme: ContentTheme | 'alle',
  ) => {
    const next = new URLSearchParams();
    if (nextCountry !== 'alle') {
      next.set('land', nextCountry);
    }
    if (nextTheme !== 'alle') {
      next.set('thema', nextTheme);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <CoursesHubView
      paths={TOPIC_PATHS}
      lessonsById={LESSONS_BY_ID}
      completedLessons={chronos.activeProfile.progress.completedLessons}
      completedPathBossMixes={
        chronos.activeProfile.progress.completedPathBossMixes
      }
      overviewMedia={ANTIKE_OVERVIEW_MEDIA}
      selectedCountry={selectedCountry}
      selectedTheme={selectedTheme}
      onChangeCountry={(country) => updateFilter(country, selectedTheme)}
      onChangeTheme={(theme) => updateFilter(selectedCountry, theme)}
      onOpenPath={(pathId) => navigate(`/pfad/${encodeURIComponent(pathId)}`)}
      onOpenPathBossMix={(pathId) =>
        navigate(`/pfad/${encodeURIComponent(pathId)}/boss-mix`)
      }
      onOpenTimeline={() => navigate('/timeline')}
    />
  );
}

interface TopicPathRouteProps {
  chronos: UseChronosStateResult;
}

function TopicPathRoute({ chronos }: TopicPathRouteProps) {
  const { pathId } = useParams();
  const navigate = useNavigate();
  const path = pathId ? getTopicPathById(pathId) : undefined;

  if (!path) {
    return (
      <EditorialNoticeScreen
        kicker="Themen-Pfad"
        title="Themen-Pfad nicht gefunden"
        description="Der gewählte Themen-Pfad konnte nicht geöffnet werden."
        onBack={() => navigate('/pfade')}
      />
    );
  }

  const linkedOverviewMedia = path.linkedOverviewMediaId
    ? getOverviewMediaById(path.linkedOverviewMediaId)
    : undefined;

  return (
    <TopicPathView
      path={path}
      lessonsById={LESSONS_BY_ID}
      artifactsById={ARTIFACTS_BY_ID}
      completedLessons={chronos.activeProfile.progress.completedLessons}
      completedDilemmaIds={chronos.activeProfile.progress.completedDilemmaIds}
      bossMixCompleted={
        chronos.activeProfile.progress.completedPathBossMixes?.includes(
          path.id,
        ) ?? false
      }
      linkedOverviewMedia={linkedOverviewMedia}
      onBack={() => navigate('/pfade')}
      onStartStation={(lessonId) =>
        navigate(
          `/pfad/${encodeURIComponent(path.id)}/station/${encodeURIComponent(lessonId)}`,
        )
      }
      onOpenCompactLesson={(lessonId) =>
        navigate(`/lektion/${encodeURIComponent(lessonId)}`)
      }
      onStartBossMix={(targetPathId) =>
        navigate(`/pfad/${encodeURIComponent(targetPathId)}/boss-mix`)
      }
      onOpenMuseum={() => navigate('/museum')}
    />
  );
}

interface GuidedStationRouteProps {
  profileId: string;
  hapticsEnabled: boolean;
  audioPlaybackRate: number;
  aiSettings: AiSettings;
  onChangeAiProvider: (provider: AiSettings['activeProvider']) => void;
  onPlaybackRateChange: (rate: number) => void;
  onCompleteLesson: (profileId: string, result: LessonResult) => void;
  onCompleteDilemma: (profileId: string, dilemmaId: string) => void;
}

function GuidedStationRoute({
  profileId,
  hapticsEnabled,
  audioPlaybackRate,
  aiSettings,
  onChangeAiProvider,
  onPlaybackRateChange,
  onCompleteLesson,
  onCompleteDilemma,
}: GuidedStationRouteProps) {
  const { pathId, lessonId } = useParams();
  const navigate = useNavigate();
  const [chatContext, setChatContext] = useState<AiChatContext | null>(null);
  const path = pathId ? getTopicPathById(pathId) : undefined;
  const lesson = lessonId ? getLessonById(lessonId) : undefined;
  const stationIdx = path
    ? path.stations.findIndex((st) => st.lessonId === lessonId)
    : -1;
  const station = path && stationIdx >= 0 ? path.stations[stationIdx] : undefined;

  if (!path || !lesson || !station) {
    return (
      <EditorialNoticeScreen
        kicker="Station"
        title="Station nicht gefunden"
        description="Diese Etappe konnte im gewählten Themen-Pfad nicht gefunden werden."
        onBack={() => navigate(path ? `/pfad/${encodeURIComponent(path.id)}` : '/')}
      />
    );
  }

  const rewardArtifacts = station.rewardArtifactIds
    .map((id) => ARTIFACTS_BY_ID.get(id))
    .filter((item): item is Artifact => item !== undefined);
  const nextStation = path.stations[stationIdx + 1];
  const nextLesson = nextStation ? LESSONS_BY_ID.get(nextStation.lessonId) : undefined;

  return (
    <>
      <GuidedLessonSession
        key={`${profileId}:${path.id}:${lesson.id}`}
        path={path}
        station={station}
        stationNumber={stationIdx + 1}
        lesson={lesson}
        rewardArtifacts={rewardArtifacts}
        nextStationLesson={
          nextStation && nextLesson
            ? {
                lessonId: nextStation.lessonId,
                title: nextStation.stationTitle ?? nextLesson.title,
              }
            : undefined
        }
        hapticsEnabled={hapticsEnabled}
        onCompleteLesson={(result) => onCompleteLesson(profileId, result)}
        onCompleteDilemma={(dilemmaId) => onCompleteDilemma(profileId, dilemmaId)}
        onExitToPath={() => navigate(`/pfad/${encodeURIComponent(path.id)}`)}
        onOpenNextStation={(nextLessonId) =>
          navigate(
            `/pfad/${encodeURIComponent(path.id)}/station/${encodeURIComponent(nextLessonId)}`,
          )
        }
        onOpenBossMix={() =>
          navigate(`/pfad/${encodeURIComponent(path.id)}/boss-mix`)
        }
        onOpenCompactOverview={(targetLessonId) =>
          navigate(`/lektion/${encodeURIComponent(targetLessonId)}`)
        }
        onOpenMuseum={() => navigate('/museum')}
        renderImpulseAudio={(card) => (
          <AudioNarrationBar
            text={`${card.title}. ${card.body}${card.keyTakeaway ? ` ${card.keyTakeaway}` : ''}`}
            audioSrc={card.audioSrc ? resolveAssetUrl(card.audioSrc) : undefined}
            playbackRate={audioPlaybackRate}
            onPlaybackRateChange={onPlaybackRateChange}
          />
        )}
        renderImpulseActions={(card) => (
          <AskAiButton
            onClick={() => setChatContext(buildCardAiContext(lesson, card))}
          />
        )}
        renderQuestionActions={(question) => (
          <AskAiButton
            onClick={() =>
              setChatContext(buildQuestionAiContext(lesson, question))
            }
          />
        )}
      />

      <AiChatDrawer
        open={chatContext !== null}
        onClose={() => setChatContext(null)}
        context={
          chatContext ?? {
            lessonTitle: lesson.title,
            periodLabel: lesson.periodLabel,
            historicalFigure: lesson.historicalFigure,
          }
        }
        aiSettings={aiSettings}
        onChangeProvider={onChangeAiProvider}
        onOpenSettings={() => {
          setChatContext(null);
          navigate('/profil');
        }}
      />
    </>
  );
}

interface PathBossMixRouteProps {
  profileId: string;
  hapticsEnabled: boolean;
  onCompleteBossMix: (profileId: string, result: PathBossMixResult) => void;
}

function PathBossMixRoute({
  profileId,
  hapticsEnabled,
  onCompleteBossMix,
}: PathBossMixRouteProps) {
  const { pathId } = useParams();
  const navigate = useNavigate();
  const path = pathId ? getTopicPathById(pathId) : undefined;
  const items = path ? selectBossMixQuestions(path, LESSONS_BY_ID) : [];

  if (!path || items.length === 0) {
    return (
      <EditorialNoticeScreen
        kicker="Boss-Mix"
        title="Boss-Mix nicht verfügbar"
        description="Für diesen Themen-Pfad konnten keine Aufgaben geladen werden."
        onBack={() => navigate('/')}
      />
    );
  }

  return (
    <PathBossMixSession
      key={`${profileId}:${path.id}`}
      path={path}
      items={items}
      hapticsEnabled={hapticsEnabled}
      onComplete={(result) => onCompleteBossMix(profileId, result)}
      onExit={() => navigate(`/pfad/${encodeURIComponent(path.id)}`)}
    />
  );
}

interface ChronosRoutesProps {
  chronos: UseChronosStateResult;
}

function ChronosRoutes({ chronos }: ChronosRoutesProps) {
  const navigate = useNavigate();
  const { activeProfile } = chronos;
  const today = getTodayLocalDate();

  if (!activeProfile.onboardingCompleted) {
    const handleCompletePersonal = (input: {
      name: string;
      iconId: ProfileIconId;
      interests: EpochId[];
      dailyGoalXp: number;
    }) => {
      chronos.completePersonalOnboarding(input);
      navigate('/', { replace: true });
    };

    const handleContinueAsGuest = () => {
      chronos.continueAsGuest();
      navigate('/', { replace: true });
    };

    return (
      <OnboardingView
        epochs={EPOCHS}
        onCompletePersonal={handleCompletePersonal}
        onContinueAsGuest={handleContinueAsGuest}
      />
    );
  }

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route
          index
          element={
            <StartDashboard
              profile={activeProfile}
              civilizations={CIVILIZATIONS}
              lessons={LESSONS}
              today={today}
              paths={TOPIC_PATHS}
              overviewMedia={ANTIKE_OVERVIEW_MEDIA}
              onOpenCourses={() => navigate('/pfade')}
              onOpenPath={(pathId) =>
                navigate(`/pfad/${encodeURIComponent(pathId)}`)
              }
              onOpenPathBossMix={(pathId) =>
                navigate(`/pfad/${encodeURIComponent(pathId)}/boss-mix`)
              }
              onOpenTimeline={() => navigate('/timeline')}
              onOpenLesson={(lessonId) =>
                navigate(`/lektion/${encodeURIComponent(lessonId)}`)
              }
              onStartReview={() => navigate('/wiederholen')}
              onOpenAi={() => navigate('/ki')}
              onStartDailyChallenge={() => navigate('/daily-challenge')}
            />
          }
        />
        <Route
          path="/pfade"
          element={<CoursesHubRoute chronos={chronos} />}
        />
        <Route
          path="/pfad/:pathId"
          element={<TopicPathRoute chronos={chronos} />}
        />
        <Route
          path="/timeline"
          element={
            <TimelineView
              epochs={EPOCHS}
              civilizations={CIVILIZATIONS}
              lessons={LESSONS}
              completedLessons={activeProfile.progress.completedLessons}
              audioPlaybackRate={activeProfile.preferences.audioPlaybackRate}
              onPlaybackRateChange={(rate) =>
                chronos.updateProfile({
                  preferences: { audioPlaybackRate: rate },
                })
              }
              onOpenLesson={(lessonId) =>
                navigate(`/lektion/${encodeURIComponent(lessonId)}`)
              }
            />
          }
        />
        <Route
          path="/voelker"
          element={
            <CivilizationsView
              epochs={EPOCHS}
              civilizations={CIVILIZATIONS}
              lessons={LESSONS}
              completedLessons={activeProfile.progress.completedLessons}
              audioPlaybackRate={activeProfile.preferences.audioPlaybackRate}
              onPlaybackRateChange={(rate) =>
                chronos.updateProfile({
                  preferences: { audioPlaybackRate: rate },
                })
              }
              onOpenLesson={(lessonId) =>
                navigate(`/lektion/${encodeURIComponent(lessonId)}`)
              }
            />
          }
        />
        <Route
          path="/museum"
          element={
            <MuseumView
              profile={activeProfile}
              epochs={EPOCHS}
              artifacts={ARTIFACTS}
              lessons={LESSONS}
              today={today}
              audioPlaybackRate={activeProfile.preferences.audioPlaybackRate}
              onPlaybackRateChange={(rate) =>
                chronos.updateProfile({
                  preferences: { audioPlaybackRate: rate },
                })
              }
              onOpenLesson={(lessonId) =>
                navigate(`/lektion/${encodeURIComponent(lessonId)}`)
              }
              onStartDailyChallenge={() => navigate('/daily-challenge')}
            />
          }
        />
        <Route
          path="/ki"
          element={
            <AiHubView
              lessons={LESSONS}
              epochs={EPOCHS}
              aiSettings={chronos.aiSettings}
              onChangeProvider={chronos.setAiProvider}
              onOpenSettings={() => navigate('/profil')}
            />
          }
        />
        <Route
          path="/profil"
          element={
            <ProfileView
              state={chronos.state}
              activeProfile={activeProfile}
              epochs={EPOCHS}
              onSwitchProfile={chronos.switchProfile}
              onCreateProfile={chronos.createProfile}
              onUpdateProfile={chronos.updateProfile}
              onDeleteProfile={chronos.deleteProfileById}
              onImportProfileJson={chronos.importProfileJson}
              extraSections={
                <>
                  <AiSettingsPanel
                    settings={chronos.aiSettings}
                    onChangeProvider={chronos.setAiProvider}
                    onSaveOpenRouter={chronos.updateOpenRouterConfig}
                    onSaveGemini={chronos.updateGeminiConfig}
                    onClearSecrets={chronos.clearStoredAiSecrets}
                  />
                  <ImageCreditsSection
                    credits={collectImageCredits(LESSONS, ARTIFACTS)}
                  />
                </>
              }
            />
          }
        />
      </Route>

      <Route
        path="/daily-challenge"
        element={
          <DailyChallengeSession
            key={`${activeProfile.id}:${today}`}
            pool={DAILY_CHALLENGE_POOL}
            today={today}
            hapticsEnabled={activeProfile.preferences.hapticsEnabled}
            alreadyCompletedToday={activeProfile.progress.completedDailyChallenges.includes(
              today,
            )}
            onComplete={(result) =>
              chronos.completeDailyChallenge(activeProfile.id, result)
            }
            onExit={() => navigate('/museum')}
          />
        }
      />
      <Route
        path="/pfad/:pathId/station/:lessonId"
        element={
          <GuidedStationRoute
            profileId={activeProfile.id}
            hapticsEnabled={activeProfile.preferences.hapticsEnabled}
            audioPlaybackRate={activeProfile.preferences.audioPlaybackRate}
            aiSettings={chronos.aiSettings}
            onChangeAiProvider={chronos.setAiProvider}
            onPlaybackRateChange={(rate) =>
              chronos.updateProfile({
                preferences: { audioPlaybackRate: rate },
              })
            }
            onCompleteLesson={chronos.completeLesson}
            onCompleteDilemma={chronos.completePathDilemma}
          />
        }
      />
      <Route
        path="/pfad/:pathId/boss-mix"
        element={
          <PathBossMixRoute
            profileId={activeProfile.id}
            hapticsEnabled={activeProfile.preferences.hapticsEnabled}
            onCompleteBossMix={chronos.completePathBossMix}
          />
        }
      />
      <Route
        path="/lektion/:lessonId"
        element={
          <LessonRoute
            profileId={activeProfile.id}
            hapticsEnabled={activeProfile.preferences.hapticsEnabled}
            audioPlaybackRate={activeProfile.preferences.audioPlaybackRate}
            aiSettings={chronos.aiSettings}
            onChangeAiProvider={chronos.setAiProvider}
            onPlaybackRateChange={(rate) =>
              chronos.updateProfile({
                preferences: { audioPlaybackRate: rate },
              })
            }
            onCompleteLesson={chronos.completeLesson}
          />
        }
      />
      <Route
        path="/wiederholen"
        element={
          <ReviewRoute
            key={activeProfile.id}
            profileId={activeProfile.id}
            initialReviewQueue={activeProfile.progress.reviewQueue}
            hapticsEnabled={activeProfile.preferences.hapticsEnabled}
            onCompleteReview={chronos.completeReview}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  const chronos = useChronosState();

  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        {chronos.storageErrorMessage ? (
          <StorageNoticeBanner
            message={chronos.storageErrorMessage}
            onDismiss={chronos.dismissStorageError}
          />
        ) : null}
        <ChronosRoutes chronos={chronos} />
        <PwaUpdateBanner />
      </HashRouter>
    </MotionConfig>
  );
}
