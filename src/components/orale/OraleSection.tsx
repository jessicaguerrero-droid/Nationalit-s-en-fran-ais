import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Headphones, Video } from 'lucide-react';
import { ActiviteId, ErreurItem, ProgressionState } from '../../utils/storage';
import { VideoKaranView } from './VideoKaranView';
import { EcoutesCourtesView } from './EcoutesCourtesView';

type OraleTab = 'video' | 'ecoutes';

interface OraleSectionProps {
  progression: ProgressionState;
  onBackHome: () => void;
  onCompleteActivity: (id: ActiviteId, etoiles: number, points: number) => void;
  onRecordError?: (err: ErreurItem) => void;
  onNavigateCarnet?: () => void;
}

export function OraleSection({
  progression,
  onBackHome,
  onCompleteActivity,
  onRecordError,
  onNavigateCarnet,
}: OraleSectionProps) {
  const [activeTab, setActiveTab] = useState<OraleTab>('video');

  const videoDone = Boolean(progression.activitesTerminees.orale_video);
  const ecoutesCount = [
    progression.activitesTerminees.orale_act1,
    progression.activitesTerminees.orale_act2,
    progression.activitesTerminees.orale_act3,
    progression.activitesTerminees.orale_act4,
    progression.activitesTerminees.orale_act5,
    progression.activitesTerminees.orale_act6,
  ].filter(Boolean).length;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="space-y-1">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-base font-semibold text-rose-700 hover:underline cursor-pointer mb-1"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à l’accueil</span>
        </button>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
          Compréhension orale : vidéo et exercices d’écoute
        </h1>
      </div>

      {/* Sub-navigation Tabs */}
      <div
        role="tablist"
        aria-label="Activités de compréhension orale"
        className="flex flex-wrap gap-2.5 p-2 rounded-2xl bg-slate-200/70 border border-slate-200"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'video'}
          onClick={() => setActiveTab('video')}
          className={`flex-1 min-w-[220px] inline-flex items-center justify-center gap-2.5 px-4 py-3 min-h-[48px] rounded-xl text-base font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'video'
              ? 'bg-white text-rose-700 shadow-xs'
              : 'text-slate-700 hover:bg-white/60 hover:text-slate-900'
          }`}
        >
          <Video className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Vidéo : Karan et ses amis (4 étapes)</span>
          {videoDone && (
            <CheckCircle2
              className="h-5 w-5 text-emerald-600 shrink-0"
              aria-hidden="true"
            />
          )}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ecoutes'}
          onClick={() => setActiveTab('ecoutes')}
          className={`flex-1 min-w-[220px] inline-flex items-center justify-center gap-2.5 px-4 py-3 min-h-[48px] rounded-xl text-base font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'ecoutes'
              ? 'bg-white text-rose-700 shadow-xs'
              : 'text-slate-700 hover:bg-white/60 hover:text-slate-900'
          }`}
        >
          <Headphones className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>6 activités d’écoute ({ecoutesCount}/6)</span>
          {ecoutesCount === 6 && (
            <CheckCircle2
              className="h-5 w-5 text-emerald-600 shrink-0"
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      <section aria-live="polite">
        {activeTab === 'video' && (
          <VideoKaranView
            onCompleteVideo={(stars, pts) =>
              onCompleteActivity('orale_video', stars, pts)
            }
            onNextEcoutes={() => setActiveTab('ecoutes')}
            onRecordError={onRecordError}
          />
        )}

        {activeTab === 'ecoutes' && (
          <EcoutesCourtesView
            activitesTerminees={progression.activitesTerminees}
            onCompleteActivity={onCompleteActivity}
            onRecordError={onRecordError}
            onFinishAll={onNavigateCarnet}
          />
        )}
      </section>
    </main>
  );
}
