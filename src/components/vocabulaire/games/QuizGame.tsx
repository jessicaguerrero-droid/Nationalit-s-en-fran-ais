import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { PAYS } from '../../../data/pays';
import { QUIZ_VOCABULAIRE } from '../../../data/exercices';
import { ErreurItem } from '../../../utils/storage';
import { ActivityEndScreen } from '../../ActivityEndScreen';
import { SpeakButton } from '../../SpeakButton';

interface QuizGameProps {
  onComplete: (etoiles: number, points: number) => void;
  onNext?: () => void;
  onRecordError?: (err: ErreurItem) => void;
}

export function QuizGame({ onComplete, onNext, onRecordError }: QuizGameProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = QUIZ_VOCABULAIRE[index];
  const pays = question
    ? PAYS.find((p) => p.id === question.paysId)
    : undefined;

  const handleChoose = (opt: string) => {
    if (selected !== null || !question) return;
    setSelected(opt);
    if (opt === question.reponseCorrecte) {
      setScore((prev) => prev + 1);
    } else if (onRecordError) {
      onRecordError({
        id: `vocab-quiz-${question.id}`,
        section: 'Vocabulaire',
        question: question.question,
        reponseCorrecte: question.reponseCorrecte,
        explication: question.explication,
        options: question.options,
        audioText: `${question.question.replace('...', '')} ${question.reponseCorrecte}.`,
      });
    }
  };

  const handleNext = () => {
    if (index + 1 >= QUIZ_VOCABULAIRE.length) {
      const ratio = score / QUIZ_VOCABULAIRE.length;
      const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
      onComplete(stars, score * 10);
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const ratio = score / QUIZ_VOCABULAIRE.length;
    const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
    return (
      <ActivityEndScreen
        titre="Quiz de vocabulaire terminé !"
        scoreText={`${score} / ${QUIZ_VOCABULAIRE.length} bonnes réponses`}
        etoiles={stars}
        pointsGagnes={score * 10}
        onRestart={handleRestart}
        onNext={onNext}
        nextLabel="Activité suivante : Écrire"
      />
    );
  }

  if (!question) return null;

  return (
    <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between text-base font-semibold text-slate-600 tabular-nums">
        <span>
          Question {index + 1} sur {QUIZ_VOCABULAIRE.length}
        </span>
        <span>Score : {score}</span>
      </div>

      <div className="flex items-start gap-4">
        {pays && (
          <span
            className="text-5xl leading-none shrink-0"
            role="img"
            aria-label={pays.nom}
          >
            {pays.drapeau}
          </span>
        )}
        <div className="space-y-3">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {question.question}
          </h3>
          <SpeakButton
            text={question.question.replace('...', '')}
            label="Écouter la phrase"
            compact
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {question.options.map((opt) => {
          const isSelected = selected === opt;
          const isCorrect = opt === question.reponseCorrecte;
          let classes =
            'bg-white border-slate-300 text-slate-900 hover:bg-slate-50 hover:border-indigo-400';

          if (selected !== null) {
            if (isCorrect) {
              classes =
                'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
            } else if (isSelected) {
              classes = 'bg-rose-50 border-rose-500 text-rose-950';
            } else {
              classes = 'bg-slate-50 border-slate-200 text-slate-400';
            }
          }

          return (
            <button
              key={opt}
              type="button"
              disabled={selected !== null}
              onClick={() => handleChoose(opt)}
              className={`min-h-[58px] px-5 py-3.5 rounded-2xl border-2 text-xl font-semibold text-left transition-colors cursor-pointer disabled:cursor-default flex items-center justify-between gap-2 ${classes}`}
            >
              <span>{opt}</span>
              {selected !== null && isCorrect && (
                <CheckCircle2
                  className="h-6 w-6 text-emerald-600 shrink-0"
                  aria-hidden="true"
                />
              )}
              {selected !== null && isSelected && !isCorrect && (
                <XCircle
                  className="h-6 w-6 text-rose-600 shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div
          role="status"
          className={`rounded-2xl border p-5 space-y-2 ${
            selected === question.reponseCorrecte
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          <p className="font-bold text-lg">
            {selected === question.reponseCorrecte
              ? 'Bravo ! Super réponse !'
              : `Attention ! La bonne réponse est « ${question.reponseCorrecte} ».`}
          </p>
          <p className="text-base">{question.explication}</p>
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <SpeakButton
              text={`${question.question.replace('...', '')} ${question.reponseCorrecte}.`}
              label="Écouter la phrase complète"
              compact
            />
            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2.5 min-h-[46px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base cursor-pointer"
            >
              {index + 1 >= QUIZ_VOCABULAIRE.length
                ? 'Voir mon résultat'
                : 'Question suivante'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
