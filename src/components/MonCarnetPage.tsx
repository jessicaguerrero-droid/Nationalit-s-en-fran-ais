import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import { PAYS } from '../data/pays';
import {
  ACTIVITES_META,
  ActiviteId,
  ErreurItem,
  ProgressionState,
  SectionLabel,
} from '../utils/storage';
import { SectionId } from './Navbar';
import { SpeakButton } from './SpeakButton';

interface MonCarnetPageProps {
  progression: ProgressionState;
  onBackHome: () => void;
  onNavigateSection: (section: SectionId) => void;
  onResolveError: (errorId: string) => void;
  onMarkFlashcardKnown: (paysId: string) => void;
}

const ACCENTS = ['é', 'è', 'ê', 'ë', 'ï', 'ç'];

const SECTIONS_ORDER: SectionLabel[] = [
  'Vocabulaire',
  'Grammaire',
  'Compréhension écrite',
  'Compréhension orale',
];

export function MonCarnetPage({
  progression,
  onBackHome,
  onNavigateSection,
  onResolveError,
  onMarkFlashcardKnown,
}: MonCarnetPageProps) {
  const [tab, setTab] = useState<'revision' | 'mots' | 'reussites'>('revision');

  // Interactive Revision Mode state
  const [revIndex, setRevIndex] = useState(0);
  const [revInput, setRevInput] = useState('');
  const [revPickedOption, setRevPickedOption] = useState<string | null>(null);
  const [revChecked, setRevChecked] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const erreurs = progression.erreursARevoir;
  const safeRevIndex = Math.min(revIndex, Math.max(0, erreurs.length - 1));
  const currentError: ErreurItem | undefined = erreurs[safeRevIndex];

  const motsARevoirPays = PAYS.filter((p) =>
    progression.flashcardsARevoir.includes(p.id)
  );

  const completedEntries = (
    Object.entries(progression.activitesTerminees) as [ActiviteId, number][]
  ).filter(([, stars]) => Boolean(stars));

  const checkRevisionAnswer = (picked?: string) => {
    if (!currentError) return;
    const answer = (picked ?? revInput).trim();
    if (!answer) return;

    const exact = answer === currentError.reponseCorrecte;
    const caseOnly =
      !exact &&
      answer.toLowerCase() === currentError.reponseCorrecte.toLowerCase();

    if (exact) {
      setRevChecked({
        ok: true,
        message: `Bravo ! Tu as corrigé cette erreur (+5 points).`,
      });
    } else if (caseOnly) {
      setRevChecked({
        ok: false,
        message: `Presque ! N’oublie pas la minuscule : « ${currentError.reponseCorrecte} ».`,
      });
    } else {
      setRevChecked({
        ok: false,
        message: `La bonne réponse est « ${currentError.reponseCorrecte} ». ${currentError.explication}`,
      });
    }
  };

  const handleNextRevision = () => {
    if (!currentError) return;
    const wasOk = revChecked?.ok;
    setRevChecked(null);
    setRevInput('');
    setRevPickedOption(null);

    if (wasOk) {
      onResolveError(currentError.id);
      setRevIndex(0);
    } else {
      setRevIndex((prev) =>
        erreurs.length > 0 ? (prev + 1) % erreurs.length : 0
      );
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="space-y-1">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-base font-semibold text-indigo-700 hover:underline cursor-pointer mb-1"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à l’accueil</span>
        </button>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 flex items-center gap-3">
          <BookMarked className="h-8 w-8 text-indigo-600" aria-hidden="true" />
          <span>Mon carnet de français</span>
        </h1>
        <p className="text-lg text-slate-600">
          Retrouve tes activités réussies, tes mots à revoir et ton mode
          révision.
        </p>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Sections de Mon carnet"
        className="flex flex-wrap gap-2.5 p-2 rounded-2xl bg-slate-200/70 border border-slate-200"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'revision'}
          onClick={() => setTab('revision')}
          className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl text-base font-semibold cursor-pointer ${
            tab === 'revision'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-700 hover:bg-white/60'
          }`}
        >
          <RefreshCw className="h-5 w-5" aria-hidden="true" />
          <span>Mode révision ({erreurs.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'mots'}
          onClick={() => setTab('mots')}
          className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl text-base font-semibold cursor-pointer ${
            tab === 'mots'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-700 hover:bg-white/60'
          }`}
        >
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <span>Mots à revoir ({motsARevoirPays.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'reussites'}
          onClick={() => setTab('reussites')}
          className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl text-base font-semibold cursor-pointer ${
            tab === 'reussites'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-700 hover:bg-white/60'
          }`}
        >
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <span>Activités réussies ({completedEntries.length})</span>
        </button>
      </div>

      {/* TAB 1 : MODE RÉVISION */}
      {tab === 'revision' && (
        <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Mode révision : corrige tes erreurs précédentes
            </h2>
            <p className="text-base text-slate-600">
              Quand tu donnes la bonne réponse ici, l’erreur disparaît de ta
              liste !
            </p>
          </div>

          {erreurs.length === 0 || !currentError ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-4">
              <CheckCircle2
                className="h-12 w-12 text-emerald-600 mx-auto"
                aria-hidden="true"
              />
              <h3 className="font-display text-2xl font-bold text-emerald-950">
                Aucune erreur à réviser pour le moment !
              </h3>
              <p className="text-base text-emerald-900 max-w-lg mx-auto">
                Continue à faire les jeux et les exercices. Si tu fais une
                erreur, elle apparaîtra ici pour t’aider à progresser.
              </p>
              <button
                type="button"
                onClick={() => onNavigateSection('vocabulaire')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base cursor-pointer"
              >
                <span>Aller au Vocabulaire</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-5">
              <div className="flex items-center justify-between text-base font-semibold text-slate-600 tabular-nums">
                <span>{currentError.section}</span>
                <span>
                  Erreur {safeRevIndex + 1} sur {erreurs.length}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                {currentError.question}
              </h3>

              {currentError.audioText && (
                <SpeakButton
                  text={currentError.audioText}
                  label="Écouter"
                  compact
                />
              )}

              {currentError.options && currentError.options.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentError.options.map((opt) => {
                    const picked = revPickedOption === opt;
                    const good = opt === currentError.reponseCorrecte;
                    let style =
                      'bg-white border-slate-300 text-slate-900 hover:border-indigo-400';
                    if (revChecked) {
                      if (good) {
                        style =
                          'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                      } else if (picked) {
                        style = 'bg-rose-50 border-rose-500 text-rose-950';
                      } else {
                        style = 'bg-white border-slate-200 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={revChecked !== null}
                        onClick={() => {
                          setRevPickedOption(opt);
                          checkRevisionAnswer(opt);
                        }}
                        className={`min-h-[50px] px-4 py-2.5 rounded-xl border-2 text-lg font-semibold text-left cursor-pointer disabled:cursor-default ${style}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  <input
                    type="text"
                    aria-label="Ta réponse de révision"
                    disabled={revChecked !== null}
                    value={revInput}
                    onChange={(e) => setRevInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && revInput.trim() && !revChecked) {
                        checkRevisionAnswer();
                      }
                    }}
                    placeholder="Écris ta réponse..."
                    className="w-full min-h-[50px] px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-lg font-semibold"
                  />

                  <div className="flex flex-wrap gap-2">
                    {ACCENTS.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        disabled={revChecked !== null}
                        onClick={() => setRevInput((prev) => prev + ch)}
                        className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl border border-slate-300 bg-white hover:bg-indigo-50 font-bold text-base cursor-pointer"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>

                  {!revChecked && (
                    <button
                      type="button"
                      disabled={!revInput.trim()}
                      onClick={() => checkRevisionAnswer()}
                      className="px-5 py-2.5 min-h-[46px] rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer"
                    >
                      Vérifier
                    </button>
                  )}
                </div>
              )}

              {revChecked && (
                <div
                  role="status"
                  className={`rounded-2xl border p-4 space-y-3 ${
                    revChecked.ok
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <p className="font-bold text-base flex items-start gap-2">
                    {revChecked.ok ? (
                      <CheckCircle2
                        className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="h-5 w-5 text-amber-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <span>{revChecked.message}</span>
                  </p>
                  <button
                    type="button"
                    onClick={handleNextRevision}
                    className="px-5 py-2.5 min-h-[44px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base cursor-pointer"
                  >
                    {revChecked.ok
                      ? 'Continuer la révision'
                      : 'Passer à l’erreur suivante'}
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* TAB 2 : MOTS À REVOIR */}
      {tab === 'mots' && (
        <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Mots et pays à revoir
            </h2>
            <p className="text-base text-slate-600">
              Lorsque tu cliques sur « À revoir » dans les cartes mémoire, les
              pays s’ajoutent ici.
            </p>
          </div>

          {motsARevoirPays.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-8 text-center space-y-3">
              <p className="text-lg font-semibold text-slate-800">
                Tu n’as aucun mot marqué « À revoir » pour l’instant.
              </p>
              <button
                type="button"
                onClick={() => onNavigateSection('vocabulaire')}
                className="px-5 py-2.5 min-h-[46px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base cursor-pointer"
              >
                Ouvrir les cartes mémoire
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {motsARevoirPays.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-amber-50/50 border border-amber-200 p-5 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-4xl leading-none" aria-hidden="true">
                      {p.drapeau}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {p.nomComplet}
                      </h3>
                      <p className="text-base text-slate-700">
                        {p.masculin} / {p.feminin}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <SpeakButton
                      text={`${p.nomComplet}. ${p.masculin}, ${p.feminin}.`}
                      label="Écouter"
                      compact
                    />
                    <button
                      type="button"
                      onClick={() => onMarkFlashcardKnown(p.id)}
                      className="px-3.5 py-2 min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm cursor-pointer"
                    >
                      Je connais !
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 3 : ACTIVITÉS RÉUSSIES */}
      {tab === 'reussites' && (
        <section className="space-y-6">
          {SECTIONS_ORDER.map((secName) => {
            const items = (Object.keys(ACTIVITES_META) as ActiviteId[]).filter(
              (id) => ACTIVITES_META[id].section === secName
            );
            const doneInSection = items.filter((id) =>
              Boolean(progression.activitesTerminees[id])
            );

            return (
              <div
                key={secName}
                className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    {secName}
                  </h2>
                  <span className="text-base font-semibold text-indigo-700 tabular-nums">
                    {doneInSection.length} / {items.length} réussies
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {items.map((id) => {
                    const meta = ACTIVITES_META[id];
                    const stars = progression.activitesTerminees[id];
                    return (
                      <div
                        key={id}
                        className={`rounded-2xl border p-4 flex items-center justify-between gap-3 ${
                          stars
                            ? 'bg-emerald-50/70 border-emerald-200'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-base text-slate-900 truncate">
                            {meta.titre}
                          </p>
                          <p className="text-sm text-slate-600">
                            {stars ? `${stars} / 3 étoiles` : 'Pas encore faite'}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {stars ? (
                            <span className="inline-flex items-center gap-1 text-amber-600 font-bold tabular-nums">
                              <Star
                                className="h-5 w-5 fill-amber-400 text-amber-500"
                                aria-hidden="true"
                              />
                              {stars}
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onNavigateSection(meta.route)}
                              className="px-3.5 py-1.5 min-h-[40px] rounded-xl bg-white border border-slate-300 hover:border-indigo-400 text-slate-800 text-sm font-semibold cursor-pointer"
                            >
                              Faire
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      )}
    </main>
  );
}
