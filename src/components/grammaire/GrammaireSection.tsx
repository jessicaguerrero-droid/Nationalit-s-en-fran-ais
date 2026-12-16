import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  UserCheck,
} from 'lucide-react';
import { LECONS_GRAMMAIRE } from '../../data/exercices';
import { ActiviteId, ErreurItem, ProgressionState } from '../../utils/storage';
import { LeconsGrammaireView } from './LeconsGrammaireView';
import { ExercicesGrammaireView } from './ExercicesGrammaireView';
import { MonIdentiteView } from './MonIdentiteView';

type GrammaireTab = 'lecons' | 'exercices' | 'identite';

interface GrammaireSectionProps {
  progression: ProgressionState;
  onBackHome: () => void;
  onCompleteLesson: (lessonId: string) => void;
  onCompleteActivity: (id: ActiviteId, etoiles: number, points: number) => void;
  onRecordError?: (err: ErreurItem) => void;
  onNavigateEcrite?: () => void;
}

const TABS: {
  id: GrammaireTab;
  label: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'lecons', label: 'Leçons et tableaux', icon: BookOpen },
  { id: 'exercices', label: 'Exercices (1 à 6)', icon: ClipboardCheck },
  { id: 'identite', label: 'Mon identité', icon: UserCheck },
];

export function GrammaireSection({
  progression,
  onBackHome,
  onCompleteLesson,
  onCompleteActivity,
  onRecordError,
  onNavigateEcrite,
}: GrammaireSectionProps) {
  const [activeTab, setActiveTab] = useState<GrammaireTab>('lecons');

  const isTabDone = (tab: GrammaireTab): boolean => {
    const d = progression.activitesTerminees;
    if (tab === 'lecons') {
      return (
        progression.leconsGrammaireVues.length === LECONS_GRAMMAIRE.length &&
        Boolean(d.gram_tableau)
      );
    }
    if (tab === 'identite') return Boolean(d.gram_identite);
    return Boolean(
      d.gram_feminin &&
        d.gram_origine &&
        d.gram_intrus &&
        d.gram_devinettes &&
        d.gram_production &&
        d.gram_pluriel
    );
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="space-y-1">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-base font-semibold text-teal-700 hover:underline cursor-pointer mb-1"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à l’accueil</span>
        </button>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
          Grammaire : masculin, féminin, pluriel et prépositions
        </h1>
      </div>

      {/* Sub-navigation Tabs */}
      <div
        role="tablist"
        aria-label="Activités de grammaire"
        className="flex flex-wrap gap-2.5 p-2 rounded-2xl bg-slate-200/70 border border-slate-200"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          const done = isTabDone(tab.id);

          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2.5 px-4 py-3 min-h-[48px] rounded-xl text-base font-semibold transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-700 hover:bg-white/60 hover:text-slate-900'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
              {done && (
                <CheckCircle2
                  className="h-5 w-5 text-emerald-600 shrink-0"
                  aria-label="Activité terminée"
                />
              )}
            </button>
          );
        })}
      </div>

      <section aria-live="polite">
        {activeTab === 'lecons' && (
          <LeconsGrammaireView
            leconsVues={progression.leconsGrammaireVues}
            onCompleteLesson={onCompleteLesson}
            onCompleteTableauSynthese={(stars, pts) =>
              onCompleteActivity('gram_tableau', stars, pts)
            }
            onRecordError={onRecordError}
            onGoToExercices={() => setActiveTab('exercices')}
          />
        )}

        {activeTab === 'exercices' && (
          <ExercicesGrammaireView
            activitesTerminees={progression.activitesTerminees}
            onCompleteActivity={onCompleteActivity}
            onRecordError={onRecordError}
            onOpenIdentite={() => setActiveTab('identite')}
          />
        )}

        {activeTab === 'identite' && (
          <MonIdentiteView
            onComplete={(stars, pts) =>
              onCompleteActivity('gram_identite', stars, pts)
            }
            onNextSection={onNavigateEcrite}
          />
        )}
      </section>
    </main>
  );
}
