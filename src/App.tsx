import { MotionConfig } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { useState } from 'react';
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from 'react-router';
import { AppShell } from './components/AppShell.tsx';
import { TabPlaceholder } from './components/TabPlaceholder.tsx';
import {
  CIVILIZATIONS,
  EPOCHS,
  getLessonById,
  getQuestionById,
  LESSONS,
} from './data/index.ts';
import {
  getDueReviewItems,
  StartDashboard,
} from './features/learning/index.ts';
import {
  LessonSession,
  ReviewSession,
  type ReviewSessionItem,
} from './features/lesson/index.ts';
import { OnboardingView, ProfileView } from './features/profile/index.ts';
import {
  useChronosState,
  type UseChronosStateResult,
} from './hooks/useChronosState.ts';
import type {
  EpochId,
  LessonResult,
  LocalDateString,
  ProfileIconId,
  ReviewQueueItem,
  ReviewResult,
} from './types/index.ts';
import { getTodayLocalDate } from './utils/localDate.ts';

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
  onCompleteLesson: (profileId: string, result: LessonResult) => void;
}

function LessonRoute({
  profileId,
  hapticsEnabled,
  onCompleteLesson,
}: LessonRouteProps) {
  const { lessonId } = useParams();
  const navigate = useNavigate();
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
    <LessonSession
      key={`${profileId}:${lesson.id}`}
      lesson={lesson}
      hapticsEnabled={hapticsEnabled}
      onComplete={(result) => onCompleteLesson(profileId, result)}
      onExit={() => navigate('/')}
    />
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
              onOpenLesson={(lessonId) =>
                navigate(`/lektion/${encodeURIComponent(lessonId)}`)
              }
              onStartReview={() => navigate('/wiederholen')}
            />
          }
        />
        <Route
          path="/timeline"
          element={
            <TabPlaceholder
              kicker="Epochen"
              title="Timeline"
              description="Sechs Epochen von der Frühgeschichte bis ins 20. Jahrhundert in chronologischer Ordnung."
              phaseNote="In Phase 2 werden hier alle sechs Epochen mit direktem Einstieg in vorhandene Lektionen und ehrlicher „Bald verfügbar“-Kennzeichnung aufgebaut."
            />
          }
        />
        <Route
          path="/voelker"
          element={
            <TabPlaceholder
              kicker="Kulturen"
              title="Völker"
              description="Lernpfade gegliedert nach historischen Gesellschaften, Regionen und Zeiträumen."
              phaseNote="In Phase 2 folgt die durchsuchbare Übersicht mit Freischaltungs-Status pro Volk."
            />
          }
        />
        <Route
          path="/museum"
          element={
            <TabPlaceholder
              kicker="Sammlung"
              title="Museum"
              description="Ausgewählte Artefakte mit Quellenangaben, Materialhinweisen und offenen Forschungsfragen."
              phaseNote="Ab Phase 2 findest du hier Artefakte, Empfehlungen nach deinen Interessen und die tägliche 60-Sekunden-Herausforderung."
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
            />
          }
        />
      </Route>

      <Route
        path="/lektion/:lessonId"
        element={
          <LessonRoute
            profileId={activeProfile.id}
            hapticsEnabled={activeProfile.preferences.hapticsEnabled}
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
      </HashRouter>
    </MotionConfig>
  );
}
