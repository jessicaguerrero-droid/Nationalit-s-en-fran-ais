import { useState } from 'react';
import {
  CheckCircle2,
  HelpCircle,
  Volume2,
  XCircle,
} from 'lucide-react';
import { PROFESSIONS, ProfessionItem } from '../../data/pays';
import { QUIZ_PROFESSIONS } from '../../data/exercices';
import { speakFrench } from '../../utils/speech';
import { ErreurItem } from '../../utils/storage';
import { ActivityEndScreen } from '../ActivityEndScreen';
import { SpeakButton } from '../SpeakButton';

interface ProfessionsViewProps {
  professionsEcoutees: string[];
  onListenProfession: (id: string) => void;
  onCompleteQuiz: (etoiles: number, points: number) => void;
  onRecordError?: (err: ErreurItem) => void;
  onNextSection?: () => void;
}

export function ProfessionsView({
  professionsEcoutees,
  onListenProfession,
  onCompleteQuiz,
  onRecordError,
  onNextSection,
}: ProfessionsViewProps) {
  const [mode, setMode] = useState<'lexique' | 'quiz'>('lexique');
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_PROFESSIONS[qIndex];

  const handleAnswer = (option: string) => {
    if (selected !== null || !currentQuestion) return;
    setSelected(option);
    if (option === currentQuestion.reponseCorrecte) {
      setScore((prev) => prev + 1);
    } else if (onRecordError) {
      onRecordError({
        id: `vocab-prof-${currentQuestion.id}`,
        section: 'Vocabulaire',
        question: `${currentQuestion.definition} — ${currentQuestion.phrase}`,
        reponseCorrecte: currentQuestion.reponseCorrecte,
        explication: currentQuestion.explication,
        options: currentQuestion.options,
        audioText: currentQuestion.definition,
      });
    }
  };

  const handleNext = () => {
    if (qIndex + 1 >= QUIZ_PROFESSIONS.length) {
      const total = QUIZ_PROFESSIONS.length;
      const ratio = score / total;
      const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
      onCompleteQuiz(stars, score * 10);
      setFinished(true);
    } else {
      setQIndex((prev) => prev + 1);
      setSelected(null);
    }
  };

  const restartQuiz = () => {
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="space-y-6">
      {/* Header + Mode Switch */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Lexique des professions
          </h2>
          <p className="mt-1 text-base text-slate-600">
            Découvre {PROFESSIONS.length} métiers, leur définition et leur
            prononciation.
          </p>
        </div>

        <div className="inline-flex p-1.5 rounded-xl bg-slate-100 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setMode('lexique')}
            className={`px-4 py-2 min-h-[44px] rounded-lg text-base font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'lexique'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Les 13 professions
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg text-base font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'quiz'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
            <span>Quiz des métiers</span>
          </button>
        </div>
      </div>

      {mode === 'lexique' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROFESSIONS.map((prof: ProfessionItem) => {
            const listened = professionsEcoutees.includes(prof.id);
            const titleText = prof.invariable
              ? prof.masculin
              : `${prof.masculin} / ${prof.feminin}`;
            const speechText = prof.invariable
              ? `${prof.masculin}. ${prof.definition}`
              : `${prof.masculin}, ${prof.feminin}. ${prof.definition}`;

            return (
              <article
                key={prof.id}
                className={`rounded-2xl bg-white border p-6 flex flex-col justify-between gap-4 ${
                  listened ? 'border-emerald-300' : 'border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-4xl leading-none shrink-0"
                        aria-hidden="true"
                      >
                        {prof.icone}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold text-slate-900">
                          {titleText}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {prof.invariable
                            ? 'Identique au masculin et au féminin'
                            : 'Change au féminin'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onListenProfession(prof.id);
                        speakFrench(
                          prof.invariable
                            ? prof.masculin
                            : `${prof.masculin}, ${prof.feminin}`
                        );
                      }}
                      aria-label={`Écouter le métier : ${titleText}`}
                      className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 cursor-pointer shrink-0"
                    >
                      <Volume2 className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="text-base text-slate-700">{prof.definition}</p>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-base text-slate-800">
                    <span className="text-sm text-slate-500 block">
                      Exemple avec nationalité :
                    </span>
                    <span className="font-medium">{prof.exemple}</span>
                  </div>
                </div>

                <SpeakButton
                  text={speechText}
                  label="Écouter tout"
                  compact
                  onSpoken={() => onListenProfession(prof.id)}
                />
              </article>
            );
          })}
        </div>
      ) : finished ? (
        <ActivityEndScreen
          titre="Quiz des professions terminé !"
          scoreText={`${score} / ${QUIZ_PROFESSIONS.length} bonnes réponses`}
          etoiles={
            score / QUIZ_PROFESSIONS.length >= 0.8
              ? 3
              : score / QUIZ_PROFESSIONS.length >= 0.5
              ? 2
              : 1
          }
          pointsGagnes={score * 10}
          onRestart={restartQuiz}
          onNext={onNextSection}
          nextLabel="Section suivante : Grammaire"
        />
      ) : (
        currentQuestion && (
          <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between text-base text-slate-600 tabular-nums">
              <span>
                Question {qIndex + 1} / {QUIZ_PROFESSIONS.length}
              </span>
              <span>Score : {score}</span>
            </div>

            <div className="space-y-3">
              <p className="text-base font-semibold text-indigo-700">
                Devine la profession ({currentQuestion.genre}) :
              </p>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {currentQuestion.definition}
              </h3>
              <p className="text-xl text-slate-800">{currentQuestion.phrase}</p>
              <SpeakButton
                text={currentQuestion.definition}
                label="Écouter la définition"
                compact
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentQuestion.options.map((opt) => {
                const isSelected = selected === opt;
                const isCorrect = opt === currentQuestion.reponseCorrecte;
                let style =
                  'bg-white border-slate-300 text-slate-900 hover:bg-slate-50 hover:border-indigo-400';

                if (selected !== null) {
                  if (isCorrect) {
                    style =
                      'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                  } else if (isSelected) {
                    style = 'bg-rose-50 border-rose-500 text-rose-950';
                  } else {
                    style = 'bg-slate-50 border-slate-200 text-slate-400';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selected !== null}
                    onClick={() => handleAnswer(opt)}
                    className={`min-h-[56px] px-5 py-3.5 rounded-xl border-2 text-lg font-semibold text-left transition-colors cursor-pointer disabled:cursor-default flex items-center justify-between gap-2 ${style}`}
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
                className={`rounded-2xl border p-4 space-y-2 ${
                  selected === currentQuestion.reponseCorrecte
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <p className="font-bold text-lg">
                  {selected === currentQuestion.reponseCorrecte
                    ? 'Bravo ! Bonne réponse !'
                    : `Presque ! La bonne réponse est « ${currentQuestion.reponseCorrecte} ».`}
                </p>
                <p className="text-base">{currentQuestion.explication}</p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <SpeakButton
                    text={`${currentQuestion.phrase.replace('...', '')} ${currentQuestion.reponseCorrecte}`}
                    label="Écouter la réponse"
                    compact
                  />
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2.5 min-h-[46px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base cursor-pointer"
                  >
                    {qIndex + 1 >= QUIZ_PROFESSIONS.length
                      ? 'Voir mon résultat'
                      : 'Question suivante'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}
