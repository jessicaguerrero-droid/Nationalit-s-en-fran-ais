import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { PAYS } from '../../../data/pays';
import { EXERCICES_ECRITURE } from '../../../data/exercices';
import { ErreurItem } from '../../../utils/storage';
import { ActivityEndScreen } from '../../ActivityEndScreen';
import { SpeakButton } from '../../SpeakButton';

interface EcritureGameProps {
  onComplete: (etoiles: number, points: number) => void;
  onNext?: () => void;
  onRecordError?: (err: ErreurItem) => void;
}

const ACCENTS = ['é', 'è', 'ê', 'ë', 'ï', 'ç'];

export function EcritureGame({
  onComplete,
  onNext,
  onRecordError,
}: EcritureGameProps) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState<{
    status: 'correct' | 'capital' | 'wrong';
    message: string;
  } | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const exercice = EXERCICES_ECRITURE[index];
  const pays = exercice
    ? PAYS.find((p) => p.id === exercice.paysId)
    : undefined;

  const insertChar = (ch: string) => {
    if (checked !== null) return;
    setValue((prev) => prev + ch);
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exercice) return;

    if (checked !== null) {
      handleNext();
      return;
    }

    const cleaned = value.trim();
    if (!cleaned) return;

    if (cleaned === exercice.reponseCorrecte) {
      setScore((s) => s + 1);
      setChecked({
        status: 'correct',
        message: 'Bravo ! C’est parfaitement écrit (avec une minuscule).',
      });
    } else if (cleaned.toLowerCase() === exercice.reponseCorrecte) {
      setChecked({
        status: 'capital',
        message: `Presque ! Attention : l’adjectif de nationalité s’écrit avec une minuscule : « ${exercice.reponseCorrecte} ».`,
      });
      if (onRecordError) {
        onRecordError({
          id: `vocab-ecriture-${exercice.id}`,
          section: 'Vocabulaire',
          question: `${exercice.phraseDebut} ___ ${exercice.phraseFin} (${exercice.genre})`,
          reponseCorrecte: exercice.reponseCorrecte,
          explication: exercice.explication,
          audioText: `${exercice.phraseDebut} ${exercice.reponseCorrecte}.`,
        });
      }
    } else {
      setChecked({
        status: 'wrong',
        message: `Pas tout à fait. La bonne réponse est « ${exercice.reponseCorrecte} ». ${exercice.explication}`,
      });
      if (onRecordError) {
        onRecordError({
          id: `vocab-ecriture-${exercice.id}`,
          section: 'Vocabulaire',
          question: `${exercice.phraseDebut} ___ ${exercice.phraseFin} (${exercice.genre})`,
          reponseCorrecte: exercice.reponseCorrecte,
          explication: exercice.explication,
          audioText: `${exercice.phraseDebut} ${exercice.reponseCorrecte}.`,
        });
      }
    }
  };

  const handleNext = () => {
    if (index + 1 >= EXERCICES_ECRITURE.length) {
      const ratio = score / EXERCICES_ECRITURE.length;
      const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
      onComplete(stars, score * 12);
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setValue('');
      setChecked(null);
      window.setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setValue('');
    setChecked(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const ratio = score / EXERCICES_ECRITURE.length;
    const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
    return (
      <ActivityEndScreen
        titre="Exercice d’écriture terminé !"
        scoreText={`${score} / ${EXERCICES_ECRITURE.length} nationalités écrites correctement`}
        etoiles={stars}
        pointsGagnes={score * 12}
        onRestart={handleRestart}
        onNext={onNext}
        nextLabel="Activité suivante : Professions"
      />
    );
  }

  if (!exercice) return null;

  return (
    <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between text-base font-semibold text-slate-600 tabular-nums">
        <span>
          Phrase {index + 1} sur {EXERCICES_ECRITURE.length}
        </span>
        <span>Score : {score}</span>
      </div>

      <div className="flex items-center gap-4">
        {pays && (
          <span
            className="text-5xl leading-none shrink-0"
            role="img"
            aria-label={pays.nom}
          >
            {pays.drapeau}
          </span>
        )}
        <div>
          <p className="text-base font-semibold text-indigo-700">
            Écris la nationalité au {exercice.genre} (en minuscule) :
          </p>
          <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
            {exercice.phraseDebut}{' '}
            <span className="text-indigo-600 underline decoration-dashed underline-offset-4">
              {checked ? exercice.reponseCorrecte : '______'}
            </span>
            {exercice.phraseFin}
          </h3>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="ecriture-input"
            className="block text-base font-medium text-slate-700 mb-2"
          >
            Ta réponse :
          </label>
          <input
            ref={inputRef}
            id="ecriture-input"
            type="text"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            disabled={checked !== null}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Écris ici en minuscules..."
            className="w-full min-h-[54px] px-4 py-3 rounded-xl border-2 border-slate-300 text-xl font-semibold text-slate-900 focus:border-indigo-500 disabled:bg-slate-50"
          />
        </div>

        {/* Clickable French accent characters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-600 mr-1">Accents utiles :</span>
          {ACCENTS.map((ch) => (
            <button
              key={ch}
              type="button"
              disabled={checked !== null}
              onClick={() => insertChar(ch)}
              className="min-h-[42px] min-w-[42px] px-3 rounded-xl border border-slate-300 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 font-bold text-lg text-slate-900 cursor-pointer disabled:opacity-50"
            >
              {ch}
            </button>
          ))}
        </div>

        {checked === null ? (
          <button
            type="submit"
            disabled={!value.trim()}
            className="w-full sm:w-auto px-6 py-3 min-h-[50px] rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold text-lg cursor-pointer disabled:cursor-not-allowed"
          >
            Vérifier ma réponse
          </button>
        ) : (
          <div
            role="status"
            className={`rounded-2xl border p-5 space-y-3 ${
              checked.status === 'correct'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {checked.status === 'correct' ? (
                <CheckCircle2
                  className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <XCircle
                  className="h-6 w-6 text-amber-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <p className="font-semibold text-lg">{checked.message}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <SpeakButton
                text={`${exercice.phraseDebut} ${exercice.reponseCorrecte}.`}
                label="Écouter la phrase"
                compact
              />
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[46px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base cursor-pointer"
              >
                <span>
                  {index + 1 >= EXERCICES_ECRITURE.length
                    ? 'Voir mon résultat'
                    : 'Phrase suivante'}
                </span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
