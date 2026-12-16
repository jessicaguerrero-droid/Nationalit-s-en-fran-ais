import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { TEXTES_ORIGINAUX } from '../../data/textes';
import { ActiviteId, ErreurItem, ProgressionState } from '../../utils/storage';
import { GuadeloupeView } from './GuadeloupeView';
import { TexteOriginalView } from './TexteOriginalView';

interface EcriteSectionProps {
  progression: ProgressionState;
  onBackHome: () => void;
  onCompleteActivity: (id: ActiviteId, etoiles: number, points: number) => void;
  onRecordError?: (err: ErreurItem) => void;
  onNavigateOrale?: () => void;
}

const TEXTE_TO_ACT_ID: Record<string, ActiviteId> = {
  't1-presenter': 'ecrite_t1',
  't2-correspondant': 'ecrite_t2',
  't3-classe': 'ecrite_t3',
  't4-famille': 'ecrite_t4',
  't5-football': 'ecrite_t5',
  't6-message': 'ecrite_t6',
};

export function EcriteSection({
  progression,
  onBackHome,
  onCompleteActivity,
  onRecordError,
  onNavigateOrale,
}: EcriteSectionProps) {
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  if (selectedDocId === 'guadeloupe') {
    return (
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <GuadeloupeView
          onBack={() => setSelectedDocId(null)}
          onComplete={(stars, pts) =>
            onCompleteActivity('ecrite_guadeloupe', stars, pts)
          }
          onRecordError={onRecordError}
          onNextTexte={() =>
            setSelectedDocId(TEXTES_ORIGINAUX[0]?.id ?? null)
          }
        />
      </main>
    );
  }

  const selectedIdx = TEXTES_ORIGINAUX.findIndex((t) => t.id === selectedDocId);
  const selectedOriginal =
    selectedIdx >= 0 ? TEXTES_ORIGINAUX[selectedIdx] : undefined;
  if (selectedOriginal) {
    const actId = TEXTE_TO_ACT_ID[selectedOriginal.id] ?? 'ecrite_t1';
    const nextTexte = TEXTES_ORIGINAUX[selectedIdx + 1];
    return (
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <TexteOriginalView
          key={selectedOriginal.id}
          texte={selectedOriginal}
          onBack={() => setSelectedDocId(null)}
          onComplete={(stars, pts) => onCompleteActivity(actId, stars, pts)}
          onRecordError={onRecordError}
          onNext={
            nextTexte
              ? () => setSelectedDocId(nextTexte.id)
              : onNavigateOrale
          }
          nextLabel={
            nextTexte
              ? `Activité suivante : ${nextTexte.titre}`
              : 'Section suivante : Compréhension orale'
          }
        />
      </main>
    );
  }

  const guadeloupeStars = progression.activitesTerminees.ecrite_guadeloupe;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="space-y-1">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-base font-semibold text-amber-800 hover:underline cursor-pointer mb-1"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à l’accueil</span>
        </button>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
          Compréhension écrite : bibliothèque de textes
        </h1>
        <p className="text-lg text-slate-600">
          Choisis un texte pour le lire, écouter la prononciation et faire les
          activités.
        </p>
      </div>

      {/* Featured Document : La Guadeloupe */}
      <button
        type="button"
        onClick={() => setSelectedDocId('guadeloupe')}
        className="w-full text-left rounded-3xl bg-white border-2 border-amber-300 hover:border-amber-500 p-6 sm:p-8 transition-all cursor-pointer shadow-xs hover:shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-4xl leading-none" aria-hidden="true">
              🇬🇵
            </span>
            <div>
              <p className="text-sm font-semibold text-amber-800">
                Dossier spécial · 5 activités
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                La Guadeloupe
              </h2>
            </div>
          </div>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl">
            Découvre cette île des Caraïbes, associe les mots du vocabulaire,
            réponds au vrai ou faux et donne ton avis personnel.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {guadeloupeStars && (
            <span className="inline-flex items-center gap-1 text-base font-bold text-emerald-700 tabular-nums">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <span>{guadeloupeStars} ★</span>
            </span>
          )}
          <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-600 text-white font-semibold text-base">
            <span>Lire le dossier</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </button>

      {/* 6 Original A1.2 Texts */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900 flex items-center gap-2">
          <FileText className="h-6 w-6 text-amber-700" aria-hidden="true" />
          <span>6 textes courts (niveau A1.2)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEXTES_ORIGINAUX.map((t) => {
            const actId = TEXTE_TO_ACT_ID[t.id];
            const stars = actId
              ? progression.activitesTerminees[actId]
              : undefined;

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedDocId(t.id)}
                className="group text-left rounded-3xl bg-white border border-slate-200 hover:border-amber-400 p-6 transition-all cursor-pointer flex flex-col justify-between gap-5 shadow-xs hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-4xl leading-none" aria-hidden="true">
                      {t.icone}
                    </span>
                    {stars ? (
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 tabular-nums">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>{stars} ★</span>
                      </span>
                    ) : (
                      <span className="text-sm font-semibold text-slate-500">
                        À lire
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-amber-800">
                      {t.theme}
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-amber-800 transition-colors mt-0.5">
                      {t.titre}
                    </h3>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 text-base font-bold text-amber-800">
                  <span>Ouvrir le texte</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
