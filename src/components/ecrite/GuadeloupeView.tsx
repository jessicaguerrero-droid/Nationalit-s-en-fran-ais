import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  GlossaireMot,
  GUADELOUPE_ASSOCIER,
  GUADELOUPE_COMPLETER,
  GUADELOUPE_DEFINITIONS_OPTIONS,
  GUADELOUPE_GLOSSAIRE,
  GUADELOUPE_MOTS_A_COMPLETER,
  GUADELOUPE_PARAGRAPHES,
  GUADELOUPE_QUESTIONS_OUVERTES,
  GUADELOUPE_QUESTIONS_PERSONNELLES,
  GUADELOUPE_VRAI_FAUX,
} from '../../data/textes';
import { speakFrench } from '../../utils/speech';
import { ErreurItem } from '../../utils/storage';
import { ActivityEndScreen } from '../ActivityEndScreen';
import { SpeakButton } from '../SpeakButton';

interface GuadeloupeViewProps {
  onBack: () => void;
  onComplete: (etoiles: number, points: number) => void;
  onNextTexte?: () => void;
  onRecordError?: (err: ErreurItem) => void;
}

export function GuadeloupeView({
  onBack,
  onComplete,
  onNextTexte,
  onRecordError,
}: GuadeloupeViewProps) {
  const [activeGlossaire, setActiveGlossaire] = useState<GlossaireMot | null>(
    null
  );
  const [readingAll, setReadingAll] = useState(false);

  // Activity 1: Associer
  const [assocAnswers, setAssocAnswers] = useState<Record<string, string>>({});
  const [assocChecked, setAssocChecked] = useState(false);

  // Activity 2: Compléter
  const [compAnswers, setCompAnswers] = useState<Record<string, string>>({});
  const [compChecked, setCompChecked] = useState(false);

  // Activity 3: Vrai ou Faux
  const [vfAnswers, setVfAnswers] = useState<Record<string, 'Vrai' | 'Faux'>>(
    {}
  );

  // Activity 4: Questions ouvertes 1 à 5
  const [openAnswers, setOpenAnswers] = useState<Record<string, string>>({});
  const [openValidated, setOpenValidated] = useState<Record<string, boolean>>(
    {}
  );

  // Activity 5: Questions personnelles 6 à 10
  const [persoAnswers, setPersoAnswers] = useState<Record<string, string>>({});
  const [persoSaved, setPersoSaved] = useState<Record<string, boolean>>({});
  const [completedSaved, setCompletedSaved] = useState(false);

  const handleReadAll = () => {
    if (readingAll) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setReadingAll(false);
      return;
    }
    setReadingAll(true);
    speakFrench(GUADELOUPE_PARAGRAPHES.join(' '), () => setReadingAll(false));
  };

  const renderParagraphWithGlossary = (paragraph: string, pIndex: number) => {
    const tokens = paragraph.split(/(\s+)/);
    return (
      <p key={pIndex} className="text-lg text-slate-800 leading-relaxed">
        {tokens.map((tok, idx) => {
          const clean = tok
            .toLowerCase()
            .replace(/^[«"'(\s]+|[.,!?;:»"')]+$/g, '');
          const gloss = GUADELOUPE_GLOSSAIRE.find((g) => g.mot === clean);
          if (!gloss) return <span key={idx}>{tok}</span>;

          const selected = activeGlossaire?.mot === gloss.mot;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveGlossaire(gloss)}
              className={`inline font-semibold border-b-2 border-dotted cursor-pointer rounded px-0.5 transition-colors ${
                selected
                  ? 'bg-amber-200 border-amber-700 text-slate-950'
                  : 'border-amber-500 text-amber-950 hover:bg-amber-100'
              }`}
              title={`Voir la définition de « ${gloss.mot} »`}
            >
              {tok}
            </button>
          );
        })}
      </p>
    );
  };

  const markSectionProgress = () => {
    if (!completedSaved) {
      setCompletedSaved(true);
      onComplete(3, 50);
    }
  };

  const resetGuadeloupe = () => {
    setAssocAnswers({});
    setAssocChecked(false);
    setCompAnswers({});
    setCompChecked(false);
    setVfAnswers({});
    setOpenAnswers({});
    setOpenValidated({});
    setPersoAnswers({});
    setPersoSaved({});
    setCompletedSaved(false);
  };

  const vfAllDone = GUADELOUPE_VRAI_FAUX.every((item) => vfAnswers[item.id]);
  const mainActivitiesDone = assocChecked && compChecked && vfAllDone;
  const assocOk = GUADELOUPE_ASSOCIER.filter(
    (item) => assocAnswers[item.id] === item.lettreAttendue
  ).length;
  const compOk = GUADELOUPE_COMPLETER.filter(
    (item) => compAnswers[item.id] === item.reponseAttendue
  ).length;
  const vfOk = GUADELOUPE_VRAI_FAUX.filter(
    (item) => vfAnswers[item.id] === item.reponse
  ).length;
  const totalScore = assocOk + compOk + vfOk;
  const totalItems =
    GUADELOUPE_ASSOCIER.length +
    GUADELOUPE_COMPLETER.length +
    GUADELOUPE_VRAI_FAUX.length;
  const earnedStars =
    totalScore >= 12 ? 3 : totalScore >= 8 ? 2 : 1;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
              }
              onBack();
            }}
            className="inline-flex items-center gap-1.5 text-base font-semibold text-amber-800 hover:underline cursor-pointer mb-1"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Retour à la bibliothèque</span>
          </button>
          <h2 className="font-display text-3xl font-bold text-slate-900">
            🇬🇵 La Guadeloupe
          </h2>
        </div>

        <button
          type="button"
          onClick={handleReadAll}
          className={`inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl font-semibold text-base cursor-pointer transition-colors ${
            readingAll
              ? 'bg-rose-600 hover:bg-rose-700 text-white'
              : 'bg-amber-600 hover:bg-amber-700 text-white'
          }`}
        >
          {readingAll ? (
            <>
              <Square className="h-5 w-5 fill-current" aria-hidden="true" />
              <span>Arrêter la lecture</span>
            </>
          ) : (
            <>
              <Volume2 className="h-5 w-5" aria-hidden="true" />
              <span>Lire le texte à voix haute</span>
            </>
          )}
        </button>
      </div>

      {/* Text + Clickable Glossary */}
      <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <span className="inline-flex items-center gap-2 text-base font-semibold text-amber-900">
            <BookOpen className="h-5 w-5 text-amber-700" aria-hidden="true" />
            <span>
              Document · Clique sur les mots soulignés pour voir leur définition
            </span>
          </span>
        </div>

        <div className="space-y-4">
          {GUADELOUPE_PARAGRAPHES.map((p, idx) =>
            renderParagraphWithGlossary(p, idx)
          )}
        </div>

        {activeGlossaire && (
          <div
            role="status"
            className="mt-4 rounded-2xl bg-amber-50 border border-amber-200 p-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="text-sm font-semibold text-amber-800">
                Glossaire du texte
              </p>
              <p className="text-lg text-slate-900">
                <strong>{activeGlossaire.mot}</strong> :{' '}
                {activeGlossaire.definition}
              </p>
            </div>
            <SpeakButton
              text={`${activeGlossaire.mot}. ${activeGlossaire.definition}`}
              label="Écouter le mot"
              compact
            />
          </div>
        )}
      </article>

      {/* Activity 1 : Associer les mots à leur définition */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            1. Associe chaque mot à sa définition
          </h3>
          <p className="text-base text-slate-600">
            Choisis la bonne définition (a, b, c, d ou e) pour chaque mot.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-base text-slate-800">
          {GUADELOUPE_DEFINITIONS_OPTIONS.map((opt) => (
            <p key={opt.lettre}>
              <strong className="text-amber-800">{opt.lettre}.</strong>{' '}
              {opt.texte}
            </p>
          ))}
        </div>

        <div className="space-y-3">
          {GUADELOUPE_ASSOCIER.map((item) => {
            const val = assocAnswers[item.id] || '';
            const ok = val === item.lettreAttendue;

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <span className="font-display text-lg font-bold text-slate-900">
                  {item.mot}
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  <select
                    aria-label={`Définition pour ${item.mot}`}
                    value={val}
                    onChange={(e) => {
                      setAssocChecked(false);
                      setAssocAnswers((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }));
                    }}
                    className={`min-h-[46px] px-3.5 py-2 rounded-xl border-2 text-base font-semibold bg-white ${
                      assocChecked
                        ? ok
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-rose-400 bg-rose-50 text-rose-900'
                        : 'border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="">Choisir...</option>
                    {GUADELOUPE_DEFINITIONS_OPTIONS.map((opt) => (
                      <option key={opt.lettre} value={opt.lettre}>
                        {opt.lettre} — {opt.texte}
                      </option>
                    ))}
                  </select>

                  {assocChecked && !ok && (
                    <span className="text-base font-semibold text-amber-900">
                      Réponse : {item.lettreAttendue} ({item.definitionAttendue})
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setAssocChecked(true);
            markSectionProgress();
          }}
          className="px-5 py-3 min-h-[48px] rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-base cursor-pointer"
        >
          Vérifier les associations
        </button>
      </section>

      {/* Activity 2 : Compléter avec la banque de mots */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            2. Complète les phrases avec les mots proposés
          </h3>
          <p className="text-base text-slate-600">
            Mots à utiliser :{' '}
            <strong className="text-amber-900">
              {GUADELOUPE_MOTS_A_COMPLETER.join(' · ')}
            </strong>
          </p>
        </div>

        <div className="space-y-3.5">
          {GUADELOUPE_COMPLETER.map((item) => {
            const val = compAnswers[item.id] || '';
            const ok = val === item.reponseAttendue;

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center gap-2 text-lg text-slate-900">
                  <span>{item.avant}</span>
                  <select
                    aria-label={`Compléter phrase ${item.id}`}
                    value={val}
                    onChange={(e) => {
                      setCompChecked(false);
                      setCompAnswers((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }));
                    }}
                    className={`min-h-[44px] px-3 py-1.5 rounded-xl border-2 text-base font-bold bg-white ${
                      compChecked
                        ? ok
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-rose-400 bg-rose-50 text-rose-900'
                        : 'border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="">Choisir...</option>
                    {GUADELOUPE_MOTS_A_COMPLETER.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <span>{item.apres}</span>
                </div>

                {compChecked && !ok && (
                  <p className="text-base font-semibold text-amber-900">
                    Bonne réponse : « {item.reponseAttendue} ».
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setCompChecked(true);
            markSectionProgress();
          }}
          className="px-5 py-3 min-h-[48px] rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-base cursor-pointer"
        >
          Vérifier les phrases
        </button>
      </section>

      {/* Activity 3 : Vrai ou Faux avec justification */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            3. Vrai ou faux (avec justification)
          </h3>
          <p className="text-base text-slate-600">
            Clique sur Vrai ou Faux pour vérifier avec le texte.
          </p>
        </div>

        <div className="space-y-3.5">
          {GUADELOUPE_VRAI_FAUX.map((item) => {
            const picked = vfAnswers[item.id];
            const ok = picked === item.reponse;

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
              >
                <p className="text-lg font-bold text-slate-900">
                  {item.affirmation}
                </p>

                <div className="flex flex-wrap gap-3">
                  {(['Vrai', 'Faux'] as const).map((choice) => {
                    const isThis = picked === choice;
                    const good = choice === item.reponse;
                    let style =
                      'bg-white border-slate-300 text-slate-900 hover:border-amber-500';
                    if (picked) {
                      if (good) {
                        style =
                          'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                      } else if (isThis) {
                        style = 'bg-rose-50 border-rose-500 text-rose-950';
                      } else {
                        style = 'bg-white border-slate-200 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={Boolean(picked)}
                        onClick={() => {
                          setVfAnswers((prev) => ({
                            ...prev,
                            [item.id]: choice,
                          }));
                          if (choice !== item.reponse && onRecordError) {
                            onRecordError({
                              id: `ecrite-guad-vf-${item.id}`,
                              section: 'Compréhension écrite',
                              question: `La Guadeloupe — Vrai ou faux : « ${item.affirmation} »`,
                              reponseCorrecte: item.reponse,
                              explication: item.justification,
                              options: ['Vrai', 'Faux'],
                            });
                          }
                          markSectionProgress();
                        }}
                        className={`min-h-[46px] min-w-[110px] px-4 py-2 rounded-xl border-2 text-base font-semibold cursor-pointer disabled:cursor-default inline-flex items-center justify-center gap-2 ${style}`}
                      >
                        <span>{choice}</span>
                        {picked && good && (
                          <CheckCircle2
                            className="h-5 w-5 text-emerald-600"
                            aria-hidden="true"
                          />
                        )}
                        {picked && isThis && !good && (
                          <XCircle
                            className="h-5 w-5 text-rose-600"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <p
                    role="status"
                    className={`text-base font-medium ${
                      ok ? 'text-emerald-900' : 'text-amber-950'
                    }`}
                  >
                    <strong>
                      {ok ? 'Bravo !' : `C’est ${item.reponse}.`}
                    </strong>{' '}
                    Justification : {item.justification}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity 4 : Questions ouvertes 1 à 5 */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="h-6 w-6 text-amber-700" aria-hidden="true" />
          <h3 className="font-display text-2xl font-bold text-slate-900">
            4. Questions de compréhension (1 à 5)
          </h3>
        </div>
        <p className="text-base text-slate-600">
          Écris ta réponse puis clique sur « Valider » pour voir la réponse
          modèle.
        </p>

        <div className="space-y-4">
          {GUADELOUPE_QUESTIONS_OUVERTES.map((q) => {
            const val = openAnswers[q.id] || '';
            const validated = Boolean(openValidated[q.id]);

            return (
              <div
                key={q.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
              >
                <p className="text-lg font-bold text-slate-900">
                  {q.numero}. {q.question}
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    aria-label={q.question}
                    value={val}
                    onChange={(e) =>
                      setOpenAnswers((prev) => ({
                        ...prev,
                        [q.id]: e.target.value,
                      }))
                    }
                    placeholder="Écris ta réponse ici..."
                    className="flex-1 min-h-[48px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-base text-slate-900"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setOpenValidated((prev) => ({ ...prev, [q.id]: true }));
                      markSectionProgress();
                    }}
                    className="px-5 py-2.5 min-h-[48px] rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-base cursor-pointer shrink-0"
                  >
                    Valider
                  </button>
                </div>

                {validated && (
                  <div
                    role="status"
                    className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2"
                  >
                    <p className="text-sm font-bold text-emerald-800">
                      Réponse modèle :
                    </p>
                    <p className="text-lg font-semibold text-emerald-950">
                      {q.reponseModele}
                    </p>
                    <SpeakButton
                      text={q.reponseModele}
                      label="Écouter la réponse modèle"
                      compact
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity 5 : Questions personnelles 6 à 10 */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5">
          <MessageSquare
            className="h-6 w-6 text-indigo-600"
            aria-hidden="true"
          />
          <h3 className="font-display text-2xl font-bold text-slate-900">
            5. Et toi ? Questions personnelles (6 à 10)
          </h3>
        </div>
        <p className="text-base text-slate-600">
          Réponds librement selon tes goûts. Clique sur une aide de phrase pour
          commencer plus vite !
        </p>

        <div className="space-y-4">
          {GUADELOUPE_QUESTIONS_PERSONNELLES.map((q) => {
            const val = persoAnswers[q.id] || '';
            const saved = Boolean(persoSaved[q.id]);

            return (
              <div
                key={q.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
              >
                <p className="text-lg font-bold text-slate-900">
                  {q.numero}. {q.question}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-indigo-800">
                    Aides pour commencer :
                  </span>
                  {q.aides.map((aide) => (
                    <button
                      key={aide}
                      type="button"
                      onClick={() =>
                        setPersoAnswers((prev) => ({
                          ...prev,
                          [q.id]: aide.replace('...', ' '),
                        }))
                      }
                      className="px-3 py-1.5 min-h-[38px] rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-900 text-sm font-semibold cursor-pointer"
                    >
                      {aide}
                    </button>
                  ))}
                </div>

                <textarea
                  rows={2}
                  aria-label={q.question}
                  value={val}
                  onChange={(e) => {
                    setPersoSaved((prev) => ({ ...prev, [q.id]: false }));
                    setPersoAnswers((prev) => ({
                      ...prev,
                      [q.id]: e.target.value,
                    }));
                  }}
                  placeholder="Écris ta phrase personnelle..."
                  className="w-full p-3.5 rounded-xl border border-slate-300 bg-white text-base text-slate-900"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={!val.trim()}
                    onClick={() => {
                      setPersoSaved((prev) => ({ ...prev, [q.id]: true }));
                      markSectionProgress();
                    }}
                    className="px-4 py-2 min-h-[44px] rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
                  >
                    Enregistrer ma réponse
                  </button>
                  {saved && (
                    <span className="text-base font-semibold text-emerald-700 inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      Super ! Ta réponse personnelle est enregistrée.
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {mainActivitiesDone && (
        <ActivityEndScreen
          titre="Dossier La Guadeloupe terminé !"
          scoreText={`${totalScore} / ${totalItems} bonnes réponses (activités 1 à 3)`}
          etoiles={earnedStars}
          pointsGagnes={50}
          onRestart={resetGuadeloupe}
          onNext={onNextTexte}
          nextLabel="Activité suivante : Texte 1"
        />
      )}
    </div>
  );
}
