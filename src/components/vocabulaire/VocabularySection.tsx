import { useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Gamepad2,
  Globe2,
  Layers,
} from 'lucide-react';
import { ActiviteId, ErreurItem, ProgressionState } from '../../utils/storage';
import { PaysGalerie } from './PaysGalerie';
import { FlashcardsView } from './FlashcardsView';
import { JeuxView } from './JeuxView';
import { ProfessionsView } from './ProfessionsView';

export type VocabTab = 'galerie' | 'flashcards' | 'jeux' | 'professions';

interface VocabularySectionProps {
  progression: ProgressionState;
  onBackHome: () => void;
  onListenPays: (paysId: string) => void;
  onToggleFlashcard: (paysId: string, known: boolean) => void;
  onListenProfession: (profId: string) => void;
  onCompleteActivity: (id: ActiviteId, etoiles: number, points: number) => void;
  onRecordError?: (err: ErreurItem) => void;
  onNavigateGrammaire?: () => void;
}

const TABS: {
  id: VocabTab;
  label: string;
  icon: typeof Globe2;
}[] = [
  { id: 'galerie', label: 'Galerie des pays', icon: Globe2 },
  { id: 'flashcards', label: 'Cartes mémoire', icon: Layers },
  { id: 'jeux', label: 'Jeux', icon: Gamepad2 },
  { id: 'professions', label: 'Professions', icon: Briefcase },
];

export function VocabularySection({
  progression,
  onBackHome,
  onListenPays,
  onToggleFlashcard,
  onListenProfession,
  onCompleteActivity,
  onRecordError,
  onNavigateGrammaire,
}: VocabularySectionProps) {
  const [activeTab, setActiveTab] = useState<VocabTab>('galerie');

  const isTabDone = (tab: VocabTab): boolean => {
    const d = progression.activitesTerminees;
    if (tab === 'galerie') return Boolean(d.galerie);
    if (tab === 'flashcards') return Boolean(d.flashcards);
    if (tab === 'professions') return Boolean(d.professions);
    return Boolean(d.association || d.memory || d.quiz || d.ecriture);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-base font-semibold text-indigo-700 hover:underline cursor-pointer mb-1"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Retour à l’accueil</span>
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Vocabulaire : pays, nationalités et professions
          </h1>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div
        role="tablist"
        aria-label="Activités de vocabulaire"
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
              className={`flex-1 min-w-[160px] inline-flex items-center justify-center gap-2.5 px-4 py-3 min-h-[48px] rounded-xl text-base font-semibold transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white text-indigo-700 shadow-xs'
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

      {/* Active Tab Content */}
      <section aria-live="polite">
        {activeTab === 'galerie' && (
          <PaysGalerie
            paysEcoutes={progression.paysEcoutes}
            onListenPays={onListenPays}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            maitrisees={progression.flashcardsMaitrisees}
            onToggleMaitrise={onToggleFlashcard}
            onCompleteSession={() => onCompleteActivity('flashcards', 3, 40)}
          />
        )}

        {activeTab === 'jeux' && (
          <JeuxView
            activitesTerminees={progression.activitesTerminees}
            onCompleteActivity={onCompleteActivity}
            onRecordError={onRecordError}
            onNextSection={() => setActiveTab('professions')}
          />
        )}

        {activeTab === 'professions' && (
          <ProfessionsView
            professionsEcoutees={progression.professionsEcoutees}
            onListenProfession={onListenProfession}
            onCompleteQuiz={(stars, pts) =>
              onCompleteActivity('professions', stars, pts)
            }
            onRecordError={onRecordError}
            onNextSection={onNavigateGrammaire}
          />
        )}
      </section>
    </main>
  );
}
