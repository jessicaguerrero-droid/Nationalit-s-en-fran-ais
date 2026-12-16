import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  LECONS_GRAMMAIRE,
  PREPOSITIONS_EXEMPLES,
  TABLEAU_PLURIEL_EXEMPLES,
  TABLEAU_SYNTHESE,
} from '../../data/exercices';
import { ErreurItem } from '../../utils/storage';
import { speakFrench } from '../../utils/speech';
import { SpeakButton } from '../SpeakButton';

interface LeconsGrammaireViewProps {
  leconsVues: string[];
  onCompleteLesson: (lessonId: string) => void;
  onCompleteTableauSynthese: (etoiles: number, points: number) => void;
  onRecordError?: (err: ErreurItem) => void;
  onGoToExercices?: () => void;
}

export function LeconsGrammaireView({
  leconsVues,
  onCompleteLesson,
  onCompleteTableauSynthese,
  onRecordError,
  onGoToExercices,
}: LeconsGrammaireViewProps) {
  const [lessonIndex, setLessonIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [highlightEndings, setHighlightEndings] = useState(true);

  // State for Tableau de synthèse (Leçon 7)
  const [synthEndings, setSynthEndings] = useState<Record<string, string>>({});
  const [synthExamples, setSynthExamples] = useState<Record<string, string>>({});
  const [synthChecked, setSynthChecked] = useState(false);

  const lesson = LECONS_GRAMMAIRE[lessonIndex];

  const handleAnswer = (qId: string, option: string) => {
    if (answers[qId]) return;
    const nextAnswers = { ...answers, [qId]: option };
    setAnswers(nextAnswers);

    if (lesson) {
      const qObj = lesson.miniExercices.find((q) => q.id === qId);
      if (qObj && option !== qObj.reponseCorrecte && onRecordError) {
        onRecordError({
          id: `gram-lecon-${qObj.id}`,
          section: 'Grammaire',
          question: qObj.question,
          reponseCorrecte: qObj.reponseCorrecte,
          explication: qObj.explication,
          options: qObj.options,
          audioText: `${qObj.question.replace('___', qObj.reponseCorrecte)}`,
        });
      }

      const allAnswered = lesson.miniExercices.every(
        (q) => nextAnswers[q.id] !== undefined
      );
      if (allAnswered) {
        onCompleteLesson(lesson.id);
      }
    }
  };

  const renderHighlightedWord = (word: string) => {
    if (!highlightEndings) return word;
    const suffixes = [
      'éenne',
      'ienne',
      'grecque',
      'turque',
      'aises',
      'oises',
      'aines',
      'andes',
      'oles',
      'aise',
      'oise',
      'aine',
      'ande',
      'ole',
      'es',
      's',
      'e',
    ];
    for (const suf of suffixes) {
      if (word.endsWith(suf) && word.length > suf.length) {
        const stem = word.slice(0, word.length - suf.length);
        return (
          <>
            {stem}
            <span className="text-indigo-700 underline decoration-indigo-400 decoration-2 underline-offset-4">
              {suf}
            </span>
          </>
        );
      }
    }
    return word;
  };

  const handleCheckSynthese = () => {
    setSynthChecked(true);
    const correctRows = TABLEAU_SYNTHESE.filter((row) => {
      const endOk = synthEndings[row.id] === row.terminaisonFemininAttendue;
      const exOk =
        (synthExamples[row.id] || '').trim().toLowerCase() ===
        row.exempleFemininAttendu;
      return endOk && exOk;
    }).length;
    const ratio = correctRows / TABLEAU_SYNTHESE.length;
    const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
    onCompleteTableauSynthese(stars, correctRows * 5);
  };

  if (!lesson) return null;

  return (
    <div className="space-y-6">
      {/* Lesson stepper bar */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4">
        <p className="text-sm font-semibold text-slate-500 mb-3">
          Choisis une leçon ({leconsVues.length} / {LECONS_GRAMMAIRE.length}{' '}
          terminées) :
        </p>
        <div className="flex flex-wrap gap-2">
          {LECONS_GRAMMAIRE.map((item, idx) => {
            const active = idx === lessonIndex;
            const done = leconsVues.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLessonIndex(idx)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl text-base font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-teal-700 border-teal-700 text-white'
                    : done
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>Leçon {item.numero}</span>
                {done && !active && (
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-600 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Lesson Card */}
      <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-base font-semibold text-teal-700 flex items-center gap-2">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              <span>
                Leçon {lesson.numero} sur {LECONS_GRAMMAIRE.length}
              </span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {lesson.titre}
            </h2>
            <p className="text-lg text-slate-600">{lesson.resume}</p>
          </div>
        </div>

        {/* Rule box */}
        <div className="rounded-2xl bg-teal-50 border border-teal-200 p-5">
          <p className="text-sm font-semibold text-teal-800">Règle à retenir</p>
          <p className="font-display text-xl font-bold text-teal-950 mt-1">
            {lesson.regle}
          </p>
        </div>

        {/* Examples grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {lesson.exemples.map((ex, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-lg font-semibold text-slate-900">
                  {ex.masculin} <span aria-hidden="true">→</span>{' '}
                  <span className="text-teal-800">{ex.feminin}</span>
                </p>
                {ex.note && (
                  <p className="text-sm text-slate-600 mt-0.5">{ex.note}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => speakFrench(`${ex.masculin}. ${ex.feminin}.`)}
                aria-label={`Écouter ${ex.masculin} et ${ex.feminin}`}
                className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-xl bg-white border border-slate-200 hover:bg-teal-50 text-teal-700 cursor-pointer shrink-0"
              >
                <Volume2 className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        {/* Special Interactive Table for Lesson 6 (Le pluriel) */}
        {lesson.id === 'lecon-6' && (
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Tableau interactif du singulier et du pluriel
                </h3>
                <p className="text-base text-slate-600">
                  Clique sur un mot pour l’écouter et observe les terminaisons.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHighlightEndings((h) => !h)}
                className={`px-4 py-2 min-h-[44px] rounded-xl text-base font-semibold border cursor-pointer ${
                  highlightEndings
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-white border-slate-300 text-slate-800'
                }`}
              >
                {highlightEndings
                  ? 'Masquer les couleurs'
                  : 'Colorier les terminaisons'}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden border border-slate-200">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-sm sm:text-base">
                    <th className="p-3.5 font-bold border-b border-slate-200">
                      Pays
                    </th>
                    <th className="p-3.5 font-bold border-b border-slate-200">
                      Singulier masculin
                    </th>
                    <th className="p-3.5 font-bold border-b border-slate-200">
                      Singulier féminin
                    </th>
                    <th className="p-3.5 font-bold border-b border-slate-200">
                      Pluriel masculin
                    </th>
                    <th className="p-3.5 font-bold border-b border-slate-200">
                      Pluriel féminin
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-base sm:text-lg">
                  {TABLEAU_PLURIEL_EXEMPLES.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50">
                      <td className="p-3.5 font-semibold text-slate-800">
                        {row.pays}
                        <span className="block text-xs sm:text-sm font-normal text-slate-500">
                          {row.note}
                        </span>
                      </td>
                      {[
                        row.singulierM,
                        row.singulierF,
                        row.plurielM,
                        row.plurielF,
                      ].map((cell, cIdx) => (
                        <td key={cIdx} className="p-3.5">
                          <button
                            type="button"
                            onClick={() => speakFrench(cell)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-indigo-50 font-semibold text-slate-900 cursor-pointer"
                          >
                            <span>{renderHighlightedWord(cell)}</span>
                            <Volume2
                              className="h-4 w-4 text-indigo-500 shrink-0"
                              aria-hidden="true"
                            />
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Special Interactive Synthesis Table for Lesson 7 */}
        {lesson.id === 'lecon-7' && (
          <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Tableau de synthèse à compléter en ligne
                </h3>
                <p className="text-base text-slate-600">
                  Choisis la terminaison au féminin et écris l’exemple en
                  minuscules.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCheckSynthese}
                className="px-5 py-2.5 min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-base cursor-pointer"
              >
                Vérifier le tableau
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden border border-slate-200">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-sm sm:text-base">
                    <th className="p-3 font-bold border-b border-slate-200">
                      Masculin
                    </th>
                    <th className="p-3 font-bold border-b border-slate-200">
                      Féminin (choisis)
                    </th>
                    <th className="p-3 font-bold border-b border-slate-200">
                      Exemple masculin
                    </th>
                    <th className="p-3 font-bold border-b border-slate-200">
                      Exemple féminin (écris)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-base">
                  {TABLEAU_SYNTHESE.map((row) => {
                    const endVal = synthEndings[row.id] || '';
                    const exVal = synthExamples[row.id] || '';
                    const endCorrect = endVal === row.terminaisonFemininAttendue;
                    const exCorrect =
                      exVal.trim().toLowerCase() === row.exempleFemininAttendu;

                    return (
                      <tr key={row.id}>
                        <td className="p-3 font-bold text-slate-900">
                          {row.terminaisonMasculin}
                        </td>
                        <td className="p-3">
                          <select
                            aria-label={`Terminaison féminine pour ${row.terminaisonMasculin}`}
                            value={endVal}
                            onChange={(e) => {
                              setSynthChecked(false);
                              setSynthEndings((prev) => ({
                                ...prev,
                                [row.id]: e.target.value,
                              }));
                            }}
                            className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-base font-semibold bg-white ${
                              synthChecked
                                ? endCorrect
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                  : 'border-rose-400 bg-rose-50 text-rose-900'
                                : 'border-slate-300 text-slate-900'
                            }`}
                          >
                            <option value="">Choisir...</option>
                            {row.optionsFeminin.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="p-3 font-medium text-slate-800">
                          {row.exempleMasculin}
                        </td>
                        <td className="p-3 space-y-1">
                          <input
                            type="text"
                            aria-label={`Exemple féminin pour ${row.exempleMasculin}`}
                            value={exVal}
                            onChange={(e) => {
                              setSynthChecked(false);
                              setSynthExamples((prev) => ({
                                ...prev,
                                [row.id]: e.target.value,
                              }));
                            }}
                            placeholder="Écris en minuscule..."
                            className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-base font-semibold ${
                              synthChecked
                                ? exCorrect
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                  : 'border-rose-400 bg-rose-50 text-rose-900'
                                : 'border-slate-300 text-slate-900'
                            }`}
                          />
                          {synthChecked && (!endCorrect || !exCorrect) && (
                            <p className="text-sm text-rose-800">
                              Réponse :{' '}
                              <strong>
                                {row.terminaisonFemininAttendue} (
                                {row.exempleFemininAttendu})
                              </strong>
                            </p>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Special Prepositions Visual Guide for Lesson 8 */}
        {lesson.id === 'lecon-8' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-2">
              <p className="font-display text-xl font-bold text-sky-950">
                en + pays féminin
              </p>
              <p className="text-base text-slate-700">
                (et pays commençant par une voyelle)
              </p>
              <ul className="space-y-1 text-base font-semibold text-sky-900">
                {PREPOSITIONS_EXEMPLES.filter((p) => p.preposition === 'en').map(
                  (p) => (
                    <li key={p.id}>• {p.exemple}</li>
                  )
                )}
              </ul>
            </div>

            <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4 space-y-2">
              <p className="font-display text-xl font-bold text-indigo-950">
                au + pays masculin
              </p>
              <p className="text-base text-slate-700">
                (pays avec « le » qui commencent par une consonne)
              </p>
              <ul className="space-y-1 text-base font-semibold text-indigo-900">
                {PREPOSITIONS_EXEMPLES.filter((p) => p.preposition === 'au').map(
                  (p) => (
                    <li key={p.id}>• {p.exemple}</li>
                  )
                )}
              </ul>
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 space-y-2">
              <p className="font-display text-xl font-bold text-amber-950">
                aux + pays pluriel
              </p>
              <p className="text-base text-slate-700">(pays avec « les »)</p>
              <ul className="space-y-1 text-base font-semibold text-amber-900">
                {PREPOSITIONS_EXEMPLES.filter(
                  (p) => p.preposition === 'aux'
                ).map((p) => (
                  <li key={p.id}>• {p.exemple}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Mini-exercises right after the lesson */}
        <div className="pt-4 border-t border-slate-200 space-y-4">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Mini-exercice immédiat
          </h3>

          <div className="space-y-5">
            {lesson.miniExercices.map((q) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.reponseCorrecte;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-lg font-bold text-slate-900">
                      {q.question}
                    </p>
                    <SpeakButton
                      text={q.question.replace('___', '').replace('...', '')}
                      label="Écouter"
                      compact
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {q.options.map((opt) => {
                      const picked = userAns === opt;
                      const good = opt === q.reponseCorrecte;
                      let btnStyle =
                        'bg-white border-slate-300 text-slate-900 hover:border-teal-500';
                      if (userAns !== undefined) {
                        if (good) {
                          btnStyle =
                            'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                        } else if (picked) {
                          btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                        } else {
                          btnStyle = 'bg-white border-slate-200 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={userAns !== undefined}
                          onClick={() => handleAnswer(q.id, opt)}
                          className={`min-h-[48px] px-4 py-2.5 rounded-xl border-2 text-base font-semibold transition-colors cursor-pointer disabled:cursor-default flex items-center justify-center gap-1.5 ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {userAns !== undefined && good && (
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-600 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {userAns !== undefined && picked && !good && (
                            <XCircle
                              className="h-4 w-4 text-rose-600 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {userAns !== undefined && (
                    <div
                      role="status"
                      className={`rounded-xl border px-4 py-3 text-base ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <strong>
                        {isCorrect
                          ? 'Bravo !'
                          : `Pas tout à fait : la réponse est « ${q.reponseCorrecte} ».`}
                      </strong>{' '}
                      {q.explication}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Prev / Next lesson buttons */}
        <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            disabled={lessonIndex === 0}
            onClick={() => setLessonIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-800 font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span>Leçon précédente</span>
          </button>

          {lessonIndex >= LECONS_GRAMMAIRE.length - 1 && onGoToExercices ? (
            <button
              type="button"
              onClick={onGoToExercices}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-base cursor-pointer"
            >
              <span>Activité suivante : Exercices (1 à 6)</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              disabled={lessonIndex >= LECONS_GRAMMAIRE.length - 1}
              onClick={() =>
                setLessonIndex((i) =>
                  Math.min(LECONS_GRAMMAIRE.length - 1, i + 1)
                )
              }
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-40 text-white font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Leçon suivante</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}
