import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Highlighter,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GlossaireMot, TexteOriginalA12 } from '../../data/textes';
import { speakFrench } from '../../utils/speech';
import { ErreurItem } from '../../utils/storage';
import { ActivityEndScreen } from '../ActivityEndScreen';
import { SpeakButton } from '../SpeakButton';

interface TexteOriginalViewProps {
  texte: TexteOriginalA12;
  onBack: () => void;
  onComplete: (etoiles: number, points: number) => void;
  onNext?: () => void;
  nextLabel?: string;
  onRecordError?: (err: ErreurItem) => void;
}

function cleanWord(tok: string): string {
  return tok.toLowerCase().replace(/^[«"'(\s]+|[.,!?;:»"')]+$/g, '');
}

export function TexteOriginalView({
  texte,
  onBack,
  onComplete,
  onNext,
  nextLabel = 'Texte suivant',
  onRecordError,
}: TexteOriginalViewProps) {
  const [textMode, setTextMode] = useState<'lecture' | 'reperage'>('lecture');
  const [activeGlossaire, setActiveGlossaire] = useState<GlossaireMot | null>(
    null
  );
  const [reading, setReading] = useState(false);

  // Activity 1: Repérage des adjectifs de nationalité
  const [foundTokens, setFoundTokens] = useState<Record<number, boolean>>({});
  const [reperageFeedback, setReperageFeedback] = useState<string | null>(null);

  // Activity 2: QCM
  const [qcmAnswers, setQcmAnswers] = useState<Record<string, string>>({});

  // Activity 3: Vrai / Faux
  const [vfAnswers, setVfAnswers] = useState<Record<string, 'Vrai' | 'Faux'>>(
    {}
  );

  const tokens = texte.contenu.split(/(\s+)/);

  // Count how many tokens in the text match the target nationality adjectives
  const targetTokenIndices = tokens.reduce<number[]>((acc, tok, idx) => {
    const w = cleanWord(tok);
    if (texte.nationalites.some((n) => n.mot === w)) {
      acc.push(idx);
    }
    return acc;
  }, []);

  const foundCount = targetTokenIndices.filter((i) => foundTokens[i]).length;

  const allQcmAnswered = texte.qcm.every((q) => qcmAnswers[q.id]);
  const allVfAnswered = texte.vraiFaux.every((v) => vfAnswers[v.id]);
  const allComprehensionDone = allQcmAnswered && allVfAnswered;
  const qcmOkCount = texte.qcm.filter(
    (q) => qcmAnswers[q.id] === q.reponseCorrecte
  ).length;
  const vfOkCount = texte.vraiFaux.filter(
    (v) => vfAnswers[v.id] === v.reponse
  ).length;
  const totalQ = texte.qcm.length + texte.vraiFaux.length;
  const totalOk = qcmOkCount + vfOkCount;
  const ratio = totalQ > 0 ? totalOk / totalQ : 1;
  const earnedStars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;

  const checkAllDone = (
    nextFound = foundTokens,
    nextQcm = qcmAnswers,
    nextVf = vfAnswers
  ) => {
    const allFound = targetTokenIndices.every((i) => nextFound[i]);
    const allQcm = texte.qcm.every((q) => nextQcm[q.id]);
    const allVf = texte.vraiFaux.every((v) => nextVf[v.id]);
    if (allQcm && (allVf || allFound)) {
      const qcmOk = texte.qcm.filter(
        (q) => nextQcm[q.id] === q.reponseCorrecte
      ).length;
      const vfOk = texte.vraiFaux.filter(
        (v) => nextVf[v.id] === v.reponse
      ).length;
      const r = (qcmOk + vfOk) / (texte.qcm.length + texte.vraiFaux.length);
      const stars = r >= 0.8 ? 3 : r >= 0.5 ? 2 : 1;
      onComplete(stars, 35);
    }
  };

  const handleRestart = () => {
    setFoundTokens({});
    setReperageFeedback(null);
    setQcmAnswers({});
    setVfAnswers({});
  };

  const handleToggleRead = () => {
    if (reading) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setReading(false);
      return;
    }
    setReading(true);
    speakFrench(texte.contenu, () => setReading(false));
  };

  const handleTokenClick = (idx: number, tok: string) => {
    const word = cleanWord(tok);
    if (!word) return;

    if (textMode === 'lecture') {
      const gloss = texte.glossaire.find((g) => g.mot === word);
      if (gloss) {
        setActiveGlossaire(gloss);
      }
      return;
    }

    // Mode repérage : cliquer sur les adjectifs de nationalité
    const nat = texte.nationalites.find((n) => n.mot === word);
    if (nat) {
      const next = { ...foundTokens, [idx]: true };
      setFoundTokens(next);
      setReperageFeedback(
        `Bravo ! « ${nat.mot} » est un adjectif de nationalité (${nat.genre}, ${nat.nombre}).`
      );
      checkAllDone(next, qcmAnswers, vfAnswers);
    } else {
      setReperageFeedback(
        `« ${word} » n’est pas un adjectif de nationalité. Cherche un mot qui dit de quel pays vient la personne !`
      );
    }
  };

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
          <p className="text-base font-semibold text-amber-800">
            {texte.theme} · Niveau A1.2
          </p>
          <h2 className="font-display text-3xl font-bold text-slate-900">
            {texte.icone} {texte.titre}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleToggleRead}
          className={`inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl font-semibold text-base cursor-pointer transition-colors ${
            reading
              ? 'bg-rose-600 hover:bg-rose-700 text-white'
              : 'bg-amber-600 hover:bg-amber-700 text-white'
          }`}
        >
          {reading ? (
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

      {/* Text Card with Lecture (Glossary) / Repérage mode */}
      <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="inline-flex p-1.5 rounded-xl bg-slate-100 border border-slate-200 self-start">
            <button
              type="button"
              onClick={() => setTextMode('lecture')}
              className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg text-base font-semibold cursor-pointer ${
                textMode === 'lecture'
                  ? 'bg-white text-amber-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              <span>Lecture & glossaire</span>
            </button>
            <button
              type="button"
              onClick={() => setTextMode('reperage')}
              className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg text-base font-semibold cursor-pointer ${
                textMode === 'reperage'
                  ? 'bg-white text-indigo-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Highlighter className="h-5 w-5" aria-hidden="true" />
              <span>
                Repérer les nationalités ({foundCount}/
                {targetTokenIndices.length})
              </span>
            </button>
          </div>

          {textMode === 'reperage' && (
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
              <span className="px-2.5 py-1 rounded-lg bg-sky-100 border border-sky-300 text-sky-900">
                Bleu : masculin (m.)
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-rose-100 border border-rose-300 text-rose-900">
                Rose : féminin (f.)
              </span>
            </div>
          )}
        </div>

        <p className="text-sm text-slate-600">
          {textMode === 'lecture'
            ? 'Clique sur les mots soulignés pour voir leur définition simple.'
            : 'Clique directement dans le texte sur tous les adjectifs de nationalité !'}
        </p>

        {/* Interactive Text Tokens */}
        <p className="text-xl text-slate-900 leading-loose">
          {tokens.map((tok, idx) => {
            if (/^\s+$/.test(tok)) return <span key={idx}>{tok}</span>;

            const word = cleanWord(tok);
            const nat = texte.nationalites.find((n) => n.mot === word);
            const isFound = Boolean(foundTokens[idx]);
            const gloss = texte.glossaire.find((g) => g.mot === word);

            if (textMode === 'reperage') {
              if (isFound && nat) {
                const isFem = nat.genre === 'féminin';
                return (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg border font-bold ${
                      isFem
                        ? 'bg-rose-100 border-rose-400 text-rose-950'
                        : 'bg-sky-100 border-sky-400 text-sky-950'
                    }`}
                  >
                    <span>{tok}</span>
                    <span className="text-xs font-semibold">
                      ({isFem ? 'f.' : 'm.'}
                      {nat.nombre === 'pluriel' ? ' pl.' : ''})
                    </span>
                  </span>
                );
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleTokenClick(idx, tok)}
                  className="inline hover:bg-indigo-100 rounded px-0.5 cursor-pointer transition-colors"
                >
                  {tok}
                </button>
              );
            }

            // Lecture mode
            if (gloss) {
              const selected = activeGlossaire?.mot === gloss.mot;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveGlossaire(gloss)}
                  className={`inline font-semibold border-b-2 border-dotted rounded px-0.5 cursor-pointer transition-colors ${
                    selected
                      ? 'bg-amber-200 border-amber-700 text-slate-950'
                      : 'border-amber-500 text-amber-950 hover:bg-amber-100'
                  }`}
                >
                  {tok}
                </button>
              );
            }

            return <span key={idx}>{tok}</span>;
          })}
        </p>

        {/* Glossary display */}
        {textMode === 'lecture' && activeGlossaire && (
          <div
            role="status"
            className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="text-sm font-semibold text-amber-800">
                Définition du glossaire
              </p>
              <p className="text-lg text-slate-900">
                <strong>{activeGlossaire.mot}</strong> :{' '}
                {activeGlossaire.definition}
              </p>
            </div>
            <SpeakButton
              text={`${activeGlossaire.mot}. ${activeGlossaire.definition}`}
              label="Écouter"
              compact
            />
          </div>
        )}

        {/* Repérage feedback */}
        {textMode === 'reperage' && reperageFeedback && (
          <div
            role="status"
            className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4 text-base font-semibold text-indigo-950"
          >
            {reperageFeedback}
          </div>
        )}
      </article>

      {/* Activity 2 : QCM */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <h3 className="font-display text-2xl font-bold text-slate-900">
          Questions à choix multiples
        </h3>

        <div className="space-y-4">
          {texte.qcm.map((q, qIdx) => {
            const picked = qcmAnswers[q.id];
            const ok = picked === q.reponseCorrecte;

            return (
              <div
                key={q.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
              >
                <p className="text-lg font-bold text-slate-900">
                  {qIdx + 1}. {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => {
                    const isThis = picked === opt;
                    const good = opt === q.reponseCorrecte;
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
                        key={opt}
                        type="button"
                        disabled={Boolean(picked)}
                        onClick={() => {
                          const next = { ...qcmAnswers, [q.id]: opt };
                          setQcmAnswers(next);
                          if (opt !== q.reponseCorrecte && onRecordError) {
                            onRecordError({
                              id: `ecrite-${texte.id}-qcm-${q.id}`,
                              section: 'Compréhension écrite',
                              question: `${texte.titre} — ${q.question}`,
                              reponseCorrecte: q.reponseCorrecte,
                              explication: q.explication,
                              options: q.options,
                            });
                          }
                          checkAllDone(foundTokens, next, vfAnswers);
                        }}
                        className={`min-h-[48px] px-4 py-2.5 rounded-xl border-2 text-base font-semibold text-left cursor-pointer disabled:cursor-default flex items-center justify-between gap-2 ${style}`}
                      >
                        <span>{opt}</span>
                        {picked && good && (
                          <CheckCircle2
                            className="h-5 w-5 text-emerald-600 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        {picked && isThis && !good && (
                          <XCircle
                            className="h-5 w-5 text-rose-600 shrink-0"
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
                      {ok
                        ? 'Bravo !'
                        : `Bonne réponse : « ${q.reponseCorrecte} ».`}
                    </strong>{' '}
                    {q.explication}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity 3 : Vrai ou Faux */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <h3 className="font-display text-2xl font-bold text-slate-900">
          Vrai ou faux (avec justification)
        </h3>

        <div className="space-y-4">
          {texte.vraiFaux.map((vf, idx) => {
            const picked = vfAnswers[vf.id];
            const ok = picked === vf.reponse;

            return (
              <div
                key={vf.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
              >
                <p className="text-lg font-bold text-slate-900">
                  {idx + 1}. {vf.affirmation}
                </p>

                <div className="flex flex-wrap gap-3">
                  {(['Vrai', 'Faux'] as const).map((choice) => {
                    const isThis = picked === choice;
                    const good = choice === vf.reponse;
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
                          const next = { ...vfAnswers, [vf.id]: choice };
                          setVfAnswers(next);
                          if (choice !== vf.reponse && onRecordError) {
                            onRecordError({
                              id: `ecrite-${texte.id}-vf-${vf.id}`,
                              section: 'Compréhension écrite',
                              question: `${texte.titre} — Vrai ou faux : « ${vf.affirmation} »`,
                              reponseCorrecte: vf.reponse,
                              explication: vf.justification,
                              options: ['Vrai', 'Faux'],
                            });
                          }
                          checkAllDone(foundTokens, qcmAnswers, next);
                        }}
                        className={`min-h-[46px] min-w-[110px] px-4 py-2 rounded-xl border-2 text-base font-semibold cursor-pointer disabled:cursor-default inline-flex items-center justify-center gap-2 ${style}`}
                      >
                        <span>{choice}</span>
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
                    <strong>{ok ? 'Bravo !' : `C’est ${vf.reponse}.`}</strong>{' '}
                    Justification : {vf.justification}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {allComprehensionDone && (
        <ActivityEndScreen
          titre={`${texte.titre} terminé !`}
          scoreText={`${totalOk} / ${totalQ} bonnes réponses (QCM et Vrai/Faux)`}
          etoiles={earnedStars}
          pointsGagnes={35}
          onRestart={handleRestart}
          onNext={onNext}
          nextLabel={nextLabel}
        />
      )}
    </div>
  );
}
