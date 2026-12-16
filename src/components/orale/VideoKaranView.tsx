import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Lock,
  RotateCcw,
  Sparkles,
  Video,
  XCircle,
} from 'lucide-react';
import { PAYS, PROFESSIONS } from '../../data/pays';
import {
  ETAPE1_DEFINITIONS,
  ETAPE1_MOTS,
  ETAPE1_PREDICTION,
  ETAPE2_QUESTIONS,
  ETAPE3_ECOUTE_ATTENTIVE,
  ETAPE3_OPTIONS_NATIONALITE,
  ETAPE3_OPTIONS_PAYS,
  ETAPE3_OPTIONS_RELATION,
  ETAPE3_OPTIONS_VILLE,
  ETAPE3_TABLEAU,
  ETAPE3_TROUS,
  ETAPE3_VRAI_FAUX,
  ETAPE4_CATEGORISATION,
  ETAPE4_PREPOSITIONS,
  ETAPE4_TRANSFORMATIONS,
  VIDEO_KARAN,
} from '../../data/video';
import { ErreurItem } from '../../utils/storage';
import { ActivityEndScreen } from '../ActivityEndScreen';
import { SpeakButton } from '../SpeakButton';

interface VideoKaranViewProps {
  onCompleteVideo: (etoiles: number, points: number) => void;
  onNextEcoutes?: () => void;
  onRecordError?: (err: ErreurItem) => void;
}

const ACCENTS = ['é', 'è', 'ê', 'ë', 'ï', 'ç'];

export function VideoKaranView({
  onCompleteVideo,
  onNextEcoutes,
  onRecordError,
}: VideoKaranViewProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [step4Finished, setStep4Finished] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  // Étape 1
  const [e1Mots, setE1Mots] = useState<Record<string, string>>({});
  const [e1Checked, setE1Checked] = useState(false);
  const [prediction, setPrediction] = useState<string>('');

  // Étape 2
  const [e2Answers, setE2Answers] = useState<Record<string, string>>({});

  // Étape 3a : Tableau
  const [tabValues, setTabValues] = useState<
    Record<
      string,
      { relation?: string; ville?: string; pays?: string; nationalite?: string }
    >
  >({});
  const [tabChecked, setTabChecked] = useState(false);

  // Étape 3b : Vrai/Faux + justification
  const [vfChoices, setVfChoices] = useState<
    Record<string, { rep?: 'Vrai' | 'Faux'; just?: string }>
  >({});
  const [vfChecked, setVfChecked] = useState(false);

  // Étape 3c : Trous
  const [trousInputs, setTrousInputs] = useState<Record<string, string>>({});
  const [trousChecked, setTrousChecked] = useState(false);
  const [focusedTrouId, setFocusedTrouId] = useState<string | null>(null);

  // Étape 3d : Écoute attentive
  const [attentiveAnswers, setAttentiveAnswers] = useState<
    Record<string, string>
  >({});

  // Étape 4a : Catégorisation glisser-déposer
  const [selectedCatWord, setSelectedCatWord] = useState<string | null>(null);
  const [catPlaced, setCatPlaced] = useState<Record<string, string>>({});
  const [catChecked, setCatChecked] = useState(false);

  // Étape 4b : Transformer
  const [transInputs, setTransInputs] = useState<Record<string, string>>({});
  const [transChecked, setTransChecked] = useState(false);

  // Étape 4c : Prépositions
  const [prepInputs, setPrepInputs] = useState<Record<string, string>>({});
  const [prepChecked, setPrepChecked] = useState(false);

  // Étape 4d : Production personnelle & ami fictif
  const [monNom, setMonNom] = useState('');
  const [monPays, setMonPays] = useState('');
  const [maNat, setMaNat] = useState('');
  const [monIntroSaved, setMonIntroSaved] = useState(false);

  const [amiNom, setAmiNom] = useState('');
  const [amiGenre, setAmiGenre] = useState<'masculin' | 'féminin'>('féminin');
  const [amiVille, setAmiVille] = useState('');
  const [amiPaysId, setAmiPaysId] = useState('espagne');
  const [amiNatInput, setAmiNatInput] = useState('');
  const [amiProfId, setAmiProfId] = useState('journaliste');
  const [amiFeedback, setAmiFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handleCheckAmi = () => {
    const paysObj = PAYS.find((p) => p.id === amiPaysId);
    const profObj = PROFESSIONS.find((pr) => pr.id === amiProfId);
    if (!paysObj || !profObj) return;

    const expectedNat =
      amiGenre === 'féminin' ? paysObj.feminin : paysObj.masculin;
    const expectedProf =
      amiGenre === 'féminin' ? profObj.feminin : profObj.masculin;
    const cleanNat = amiNatInput.trim();

    if (cleanNat === expectedNat) {
      setAmiFeedback({
        ok: true,
        message: `Bravo ! ${amiNom || 'Ton ami(e)'} habite à ${
          amiVille || 'sa ville'
        } (${paysObj.nomComplet}). ${
          amiGenre === 'féminin' ? 'Elle' : 'Il'
        } est ${expectedNat} et ${
          amiGenre === 'féminin' ? 'elle' : 'il'
        } est ${expectedProf}.`,
      });
    } else if (cleanNat.toLowerCase() === expectedNat) {
      setAmiFeedback({
        ok: false,
        message: `Presque ! N’oublie pas la minuscule pour l’adjectif de nationalité : « ${expectedNat} ».`,
      });
    } else {
      setAmiFeedback({
        ok: false,
        message: `Vérifie l’accord au ${amiGenre} pour ${paysObj.nomComplet} : la bonne forme est « ${expectedNat} ».`,
      });
    }
  };

  const handleFinishStep4 = () => {
    setStep4Finished(true);
    onCompleteVideo(3, 70);
  };

  const resetVideo = () => {
    setStep(1);
    setStep4Finished(false);
    setShowTranscript(false);
    setE1Mots({});
    setE1Checked(false);
    setPrediction('');
    setE2Answers({});
    setTabValues({});
    setTabChecked(false);
    setVfChoices({});
    setVfChecked(false);
    setTrousInputs({});
    setTrousChecked(false);
    setAttentiveAnswers({});
    setCatPlaced({});
    setCatChecked(false);
    setTransInputs({});
    setTransChecked(false);
    setPrepInputs({});
    setPrepChecked(false);
  };

  return (
    <div className="space-y-6">
      {/* Stepper */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Video className="h-6 w-6 text-rose-600" aria-hidden="true" />
            <span>Vidéo : {VIDEO_KARAN.titre}</span>
          </h2>
          <button
            type="button"
            disabled={!step4Finished}
            onClick={() => setShowTranscript((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl font-semibold text-base border transition-colors ${
              step4Finished
                ? 'bg-indigo-50 border-indigo-300 text-indigo-900 hover:bg-indigo-100 cursor-pointer'
                : 'bg-slate-100 border-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            {step4Finished ? (
              <Eye className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Lock className="h-5 w-5" aria-hidden="true" />
            )}
            <span>
              {step4Finished
                ? showTranscript
                  ? 'Masquer la transcription'
                  : 'Voir la transcription'
                : 'Transcription disponible après l’étape 4'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {[
            { num: 1 as const, label: 'Étape 1 · Avant' },
            { num: 2 as const, label: 'Étape 2 · 1re écoute' },
            { num: 3 as const, label: 'Étape 3 · 2e écoute' },
            { num: 4 as const, label: 'Étape 4 · Après' },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`min-h-[46px] px-3.5 py-2 rounded-xl border-2 text-base font-semibold cursor-pointer transition-colors ${
                step === s.num
                  ? 'bg-rose-600 border-rose-600 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-rose-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transcript (ONLY active and visible after step 4 is finished) */}
      {step4Finished && showTranscript && (
        <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-6 space-y-3">
          <h3 className="font-display text-xl font-bold text-indigo-950">
            Transcription de la vidéo
          </h3>
          <p className="text-lg text-slate-900 leading-relaxed">
            {VIDEO_KARAN.transcription}
          </p>
          <SpeakButton
            text={VIDEO_KARAN.transcription}
            label="Écouter le texte"
            compact
          />
        </div>
      )}

      {/* Video Player (shown during Étapes 2, 3, and 4) */}
      {step >= 2 && (
        <div className="rounded-3xl bg-white border border-slate-200 p-4 sm:p-6 space-y-3">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900">
            <iframe
              className="w-full h-full"
              src={VIDEO_KARAN.embedUrl}
              title={VIDEO_KARAN.titre}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="text-base text-slate-600">
            Regarde et écoute la vidéo, puis réponds aux questions ci-dessous.
          </p>
        </div>
      )}

      {/* ==================== ÉTAPE 1 : AVANT DE REGARDER ==================== */}
      {step === 1 && (
        <div className="space-y-6">
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                1. Vocabulaire utile : associe chaque mot à sa définition
              </h3>
              <p className="text-base text-slate-600">
                Prépare-toi avant de regarder la vidéo !
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 grid grid-cols-1 md:grid-cols-2 gap-2 text-base text-slate-800">
              {ETAPE1_DEFINITIONS.map((d) => (
                <p key={d.lettre}>
                  <strong className="text-rose-700">{d.lettre}.</strong> {d.texte}
                </p>
              ))}
            </div>

            <div className="space-y-3">
              {ETAPE1_MOTS.map((m) => {
                const val = e1Mots[m.id] || '';
                const ok = val === m.lettreAttendue;

                return (
                  <div
                    key={m.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl leading-none" aria-hidden="true">
                        {m.icone}
                      </span>
                      <span className="font-display text-lg font-bold text-slate-900">
                        {m.mot}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        aria-label={`Définition pour ${m.mot}`}
                        value={val}
                        onChange={(e) => {
                          setE1Checked(false);
                          setE1Mots((prev) => ({
                            ...prev,
                            [m.id]: e.target.value,
                          }));
                        }}
                        className={`min-h-[46px] px-3.5 py-2 rounded-xl border-2 text-base font-semibold bg-white max-w-md ${
                          e1Checked
                            ? ok
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                              : 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-slate-300 text-slate-900'
                        }`}
                      >
                        <option value="">Choisir...</option>
                        {ETAPE1_DEFINITIONS.map((d) => (
                          <option key={d.lettre} value={d.lettre}>
                            {d.lettre} — {d.texte}
                          </option>
                        ))}
                      </select>

                      {e1Checked && !ok && (
                        <span className="text-sm font-semibold text-amber-900">
                          Réponse : {m.lettreAttendue}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setE1Checked(true)}
              className="px-5 py-3 min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
            >
              Vérifier le vocabulaire
            </button>
          </section>

          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-4">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              2. Fais une prédiction (à corriger après la 1re écoute)
            </h3>
            <p className="text-lg font-semibold text-slate-800">
              {ETAPE1_PREDICTION.question}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ETAPE1_PREDICTION.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPrediction(opt)}
                  className={`min-h-[54px] px-4 py-3 rounded-xl border-2 text-base font-semibold text-left cursor-pointer transition-colors ${
                    prediction === opt
                      ? 'bg-rose-50 border-rose-500 text-rose-950'
                      : 'bg-white border-slate-300 text-slate-900 hover:border-rose-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {prediction && (
              <p className="text-base font-semibold text-indigo-800">
                Prédiction enregistrée : « {prediction} ». Passe à l’étape 2 pour
                regarder la vidéo et vérifier !
              </p>
            )}
          </section>
        </div>
      )}

      {/* ==================== ÉTAPE 2 : 1re ÉCOUTE ==================== */}
      {step === 2 && (
        <div className="space-y-6">
          {/* Correction of Prediction */}
          <section className="rounded-2xl bg-indigo-50 border border-indigo-200 p-5 space-y-2">
            <h3 className="font-display text-xl font-bold text-indigo-950">
              Vérification de ta prédiction
            </h3>
            {prediction ? (
              <p className="text-base text-slate-800">
                Tu avais choisi : <strong>« {prediction} »</strong>.{' '}
                {prediction === ETAPE1_PREDICTION.reponseCorrecte
                  ? 'Bravo, tu avais raison ! Dans la vidéo, Karan parle bien de ses amis et de leurs pays.'
                  : `Après la 1re écoute, on découvre que la bonne réponse est : « ${ETAPE1_PREDICTION.reponseCorrecte} ».`}
              </p>
            ) : (
              <p className="text-base text-slate-800">
                Dans cette vidéo, Karan parle{' '}
                <strong>de ses amis et de leurs pays</strong>.
              </p>
            )}
          </section>

          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              1re écoute : compréhension générale (3 questions)
            </h3>

            <div className="space-y-4">
              {ETAPE2_QUESTIONS.map((q) => {
                const picked = e2Answers[q.id];
                const ok = picked === q.reponseCorrecte;
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
                  >
                    <p className="text-lg font-bold text-slate-900">
                      {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt) => {
                        const isThis = picked === opt;
                        const good = opt === q.reponseCorrecte;
                        let style =
                          'bg-white border-slate-300 text-slate-900 hover:border-rose-400';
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
                              setE2Answers((prev) => ({
                                ...prev,
                                [q.id]: opt,
                              }));
                              if (opt !== q.reponseCorrecte && onRecordError) {
                                onRecordError({
                                  id: `orale-video-e2-${q.id}`,
                                  section: 'Compréhension orale',
                                  question: `Vidéo de Karan — ${q.question}`,
                                  reponseCorrecte: q.reponseCorrecte,
                                  explication: q.explication,
                                  options: q.options,
                                });
                              }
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
                            : `Réponse : « ${q.reponseCorrecte} ».`}
                        </strong>{' '}
                        {q.explication}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ==================== ÉTAPE 3 : 2e ÉCOUTE (DÉTAILS) ==================== */}
      {step === 3 && (
        <div className="space-y-6">
          {/* 3a : Tableau à compléter */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                a) Tableau à compléter (menus déroulants)
              </h3>
              <p className="text-base text-slate-600">
                Les cases « — » sont déjà remplies quand l’information n’est pas
                dans la vidéo.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-slate-200 rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-sm sm:text-base">
                    <th className="p-3 font-bold border-b border-slate-200">
                      Personne
                    </th>
                    <th className="p-3 font-bold border-b border-slate-200">
                      Relation avec Karan
                    </th>
                    <th className="p-3 font-bold border-b border-slate-200">
                      Ville
                    </th>
                    <th className="p-3 font-bold border-b border-slate-200">
                      Pays
                    </th>
                    <th className="p-3 font-bold border-b border-slate-200">
                      Nationalité
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-base">
                  {ETAPE3_TABLEAU.map((row) => {
                    const user = tabValues[row.id] || {};
                    const renderSelect = (
                      field: 'relation' | 'ville' | 'pays' | 'nationalite',
                      expected: string,
                      options: string[]
                    ) => {
                      if (expected === '—') {
                        return (
                          <span className="text-slate-500 font-semibold">
                            —
                          </span>
                        );
                      }
                      const val = user[field] || '';
                      const ok = val === expected;
                      return (
                        <div className="space-y-1">
                          <select
                            aria-label={`${field} pour ${row.personne}`}
                            value={val}
                            onChange={(e) => {
                              setTabChecked(false);
                              setTabValues((prev) => ({
                                ...prev,
                                [row.id]: {
                                  ...prev[row.id],
                                  [field]: e.target.value,
                                },
                              }));
                            }}
                            className={`w-full min-h-[42px] px-2.5 py-1.5 rounded-xl border-2 text-base font-semibold bg-white ${
                              tabChecked
                                ? ok
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                  : 'border-rose-400 bg-rose-50 text-rose-900'
                                : 'border-slate-300 text-slate-900'
                            }`}
                          >
                            <option value="">Choisir...</option>
                            {options.map((o) => (
                              <option key={o} value={o}>
                                {o}
                              </option>
                            ))}
                          </select>
                          {tabChecked && !ok && (
                            <p className="text-xs font-semibold text-amber-900">
                              → {expected}
                            </p>
                          )}
                        </div>
                      );
                    };

                    return (
                      <tr key={row.id}>
                        <td className="p-3 font-bold text-slate-900">
                          {row.personne}
                        </td>
                        <td className="p-3">
                          {renderSelect(
                            'relation',
                            row.relation,
                            ETAPE3_OPTIONS_RELATION
                          )}
                        </td>
                        <td className="p-3">
                          {renderSelect('ville', row.ville, ETAPE3_OPTIONS_VILLE)}
                        </td>
                        <td className="p-3">
                          {renderSelect('pays', row.pays, ETAPE3_OPTIONS_PAYS)}
                        </td>
                        <td className="p-3">
                          {renderSelect(
                            'nationalite',
                            row.nationalite,
                            ETAPE3_OPTIONS_NATIONALITE
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={() => setTabChecked(true)}
              className="px-5 py-3 min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
            >
              Vérifier le tableau
            </button>
          </section>

          {/* 3b : Vrai ou faux avec justification choisie dans une liste */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              b) Vrai ou faux (avec justification)
            </h3>

            <div className="space-y-4">
              {ETAPE3_VRAI_FAUX.map((item) => {
                const user = vfChoices[item.id] || {};
                const repOk = user.rep === item.reponse;
                const justOk = user.just === item.justificationAttendue;

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
                  >
                    <p className="text-lg font-bold text-slate-900">
                      {item.affirmation}
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      {(['Vrai', 'Faux'] as const).map((choice) => (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => {
                            setVfChecked(false);
                            setVfChoices((prev) => ({
                              ...prev,
                              [item.id]: { ...prev[item.id], rep: choice },
                            }));
                          }}
                          className={`min-h-[44px] min-w-[96px] px-4 py-2 rounded-xl border-2 text-base font-semibold cursor-pointer ${
                            user.rep === choice
                              ? 'bg-rose-600 border-rose-600 text-white'
                              : 'bg-white border-slate-300 text-slate-900 hover:border-rose-400'
                          }`}
                        >
                          {choice}
                        </button>
                      ))}

                      <select
                        aria-label={`Justification pour ${item.affirmation}`}
                        value={user.just || ''}
                        onChange={(e) => {
                          setVfChecked(false);
                          setVfChoices((prev) => ({
                            ...prev,
                            [item.id]: { ...prev[item.id], just: e.target.value },
                          }));
                        }}
                        className="flex-1 min-w-[240px] min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-base text-slate-900"
                      >
                        <option value="">Choisis la justification...</option>
                        {item.optionsJustification.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {vfChecked && (
                      <p
                        className={`text-base font-semibold ${
                          repOk && justOk
                            ? 'text-emerald-800'
                            : 'text-amber-900'
                        }`}
                      >
                        {repOk && justOk
                          ? 'Bravo ! Réponse et justification exactes.'
                          : `Correction : ${item.reponse} — ${item.justificationAttendue}`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setVfChecked(true)}
              className="px-5 py-3 min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
            >
              Vérifier le Vrai ou Faux
            </button>
          </section>

          {/* 3c : Phrases à trous */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  c) Phrases à trous (écris le mot entendu)
                </h3>
                <p className="text-base text-slate-600">
                  Écris la nationalité en minuscule.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ACCENTS.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      if (!focusedTrouId || trousChecked) return;
                      setTrousInputs((prev) => ({
                        ...prev,
                        [focusedTrouId]: (prev[focusedTrouId] || '') + ch,
                      }));
                    }}
                    className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-rose-50 font-bold text-base cursor-pointer"
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {ETAPE3_TROUS.map((t) => {
                const val = (trousInputs[t.id] || '').trim();
                const ok = val === t.reponse;

                return (
                  <div
                    key={t.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center gap-2 text-lg text-slate-900"
                  >
                    <span>{t.avant}</span>
                    <input
                      type="text"
                      aria-label={`${t.avant} ___ ${t.apres}`}
                      value={trousInputs[t.id] || ''}
                      onFocus={() => setFocusedTrouId(t.id)}
                      onChange={(e) => {
                        setTrousChecked(false);
                        setTrousInputs((prev) => ({
                          ...prev,
                          [t.id]: e.target.value,
                        }));
                      }}
                      placeholder="..."
                      className={`min-h-[44px] w-44 px-3 py-1.5 rounded-xl border-2 text-base font-bold bg-white ${
                        trousChecked
                          ? ok
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                            : 'border-rose-400 bg-rose-50 text-rose-900'
                          : 'border-slate-300'
                      }`}
                    />
                    <span>{t.apres}</span>
                    {trousChecked && !ok && (
                      <span className="text-base font-semibold text-amber-900 ml-2">
                        → {t.reponse}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setTrousChecked(true);
                if (onRecordError) {
                  ETAPE3_TROUS.forEach((t) => {
                    if ((trousInputs[t.id] || '').trim() !== t.reponse) {
                      onRecordError({
                        id: `orale-video-trou-${t.id}`,
                        section: 'Compréhension orale',
                        question: `Vidéo de Karan — ${t.avant} ___ ${t.apres}`,
                        reponseCorrecte: t.reponse,
                        explication: 'Réécoute bien la présentation dans la vidéo (attention à la minuscule).',
                        audioText: `${t.avant} ${t.reponse} ${t.apres}`,
                      });
                    }
                  });
                }
              }}
              className="px-5 py-3 min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
            >
              Vérifier les phrases à trous
            </button>
          </section>

          {/* 3d : Écoute attentive */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              d) Écoute attentive : « Il est ___ / Elle est ___ »
            </h3>

            <div className="space-y-4">
              {ETAPE3_ECOUTE_ATTENTIVE.map((item) => {
                const picked = attentiveAnswers[item.id];
                const ok = picked === item.reponse;

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
                  >
                    <p className="text-base text-slate-600">{item.indice}</p>
                    <p className="text-xl font-bold text-slate-900">
                      {item.phrase}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {item.options.map((opt) => {
                        const isThis = picked === opt;
                        const good = opt === item.reponse;
                        let style =
                          'bg-white border-slate-300 text-slate-900 hover:border-rose-400';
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
                              setAttentiveAnswers((prev) => ({
                                ...prev,
                                [item.id]: opt,
                              }));
                              if (opt !== item.reponse && onRecordError) {
                                onRecordError({
                                  id: `orale-video-att-${item.id}`,
                                  section: 'Compréhension orale',
                                  question: `Vidéo de Karan — ${item.phrase}`,
                                  reponseCorrecte: item.reponse,
                                  explication: item.explication,
                                  options: item.options,
                                });
                              }
                            }}
                            className={`min-h-[46px] px-4 py-2 rounded-xl border-2 text-lg font-semibold cursor-pointer disabled:cursor-default ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <p
                        className={`text-base font-medium ${
                          ok ? 'text-emerald-800' : 'text-amber-900'
                        }`}
                      >
                        <strong>
                          {ok ? 'Bravo !' : `Réponse : « ${item.reponse} ».`}
                        </strong>{' '}
                        {item.explication}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ==================== ÉTAPE 4 : APRÈS L'ÉCOUTE ==================== */}
      {step === 4 && (
        <div className="space-y-6">
          {/* 4a : Classer par glisser-déposer */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                a) Classe les nationalités entendues (glisser-déposer)
              </h3>
              <p className="text-base text-slate-600">
                Glisse chaque nationalité dans la bonne colonne (ou clique sur
                un mot puis sur la colonne).
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              {ETAPE4_CATEGORISATION.mots.map((m) => {
                const placed = Boolean(catPlaced[m.mot]);
                const selected = selectedCatWord === m.mot;
                return (
                  <button
                    key={m.mot}
                    type="button"
                    draggable={!catChecked}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', m.mot);
                      setSelectedCatWord(m.mot);
                    }}
                    onClick={() =>
                      setSelectedCatWord((prev) =>
                        prev === m.mot ? null : m.mot
                      )
                    }
                    className={`min-h-[44px] px-4 py-2 rounded-xl border-2 font-semibold text-base cursor-grab active:cursor-grabbing ${
                      selected
                        ? 'bg-rose-600 border-rose-600 text-white'
                        : placed
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
                        : 'bg-white border-slate-300 text-slate-900 hover:border-rose-400'
                    }`}
                  >
                    {m.mot}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ETAPE4_CATEGORISATION.categories.map((cat) => {
                const wordsInCat = ETAPE4_CATEGORISATION.mots.filter(
                  (m) => catPlaced[m.mot] === cat.id
                );

                return (
                  <div
                    key={cat.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (catChecked) return;
                      const word =
                        e.dataTransfer.getData('text/plain') || selectedCatWord;
                      if (!word) return;
                      setCatPlaced((prev) => ({ ...prev, [word]: cat.id }));
                      setSelectedCatWord(null);
                    }}
                    onClick={() => {
                      if (!catChecked && selectedCatWord) {
                        setCatPlaced((prev) => ({
                          ...prev,
                          [selectedCatWord]: cat.id,
                        }));
                        setSelectedCatWord(null);
                      }
                    }}
                    className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-4 min-h-[140px] space-y-2.5 cursor-pointer hover:border-rose-400"
                  >
                    <p className="font-display text-base font-bold text-slate-900">
                      {cat.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {wordsInCat.map((w) => {
                        const ok = w.categorie === cat.id;
                        return (
                          <span
                            key={w.mot}
                            className={`px-3 py-1 rounded-xl border text-base font-semibold ${
                              catChecked
                                ? ok
                                  ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                                  : 'bg-rose-100 border-rose-400 text-rose-950'
                                : 'bg-white border-indigo-300 text-indigo-950'
                            }`}
                          >
                            {w.mot}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setCatChecked(true)}
                className="px-5 py-3 min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
              >
                Vérifier le classement
              </button>
              <button
                type="button"
                onClick={() => {
                  setCatPlaced({});
                  setCatChecked(false);
                  setSelectedCatWord(null);
                }}
                className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-base cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Recommencer</span>
              </button>
            </div>
          </section>

          {/* 4b : Transformer */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              b) Transforme les phrases
            </h3>

            <div className="space-y-3">
              {ETAPE4_TRANSFORMATIONS.map((tr) => {
                const val = (transInputs[tr.id] || '').trim();
                const ok = val === tr.reponse;
                return (
                  <div
                    key={tr.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2"
                  >
                    <p className="text-lg font-semibold text-slate-900">
                      {tr.depart} <span aria-hidden="true">→</span>{' '}
                      <span className="text-rose-700">{tr.cible}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        type="text"
                        aria-label={`Transformation pour ${tr.depart}`}
                        value={transInputs[tr.id] || ''}
                        onChange={(e) => {
                          setTransChecked(false);
                          setTransInputs((prev) => ({
                            ...prev,
                            [tr.id]: e.target.value,
                          }));
                        }}
                        placeholder="Écris la nationalité..."
                        className={`min-h-[44px] w-56 px-3.5 py-1.5 rounded-xl border-2 text-base font-bold bg-white ${
                          transChecked
                            ? ok
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                              : 'border-rose-400 bg-rose-50 text-rose-900'
                            : 'border-slate-300'
                        }`}
                      />
                      {transChecked && (
                        <span
                          className={`text-base font-medium ${
                            ok ? 'text-emerald-800' : 'text-amber-950'
                          }`}
                        >
                          {ok ? 'Bravo !' : `Réponse : ${tr.reponse}.`}{' '}
                          {tr.explication}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setTransChecked(true)}
              className="px-5 py-3 min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
            >
              Vérifier les transformations
            </button>
          </section>

          {/* 4c : Prépositions */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              c) Complète avec « en », « au » ou « aux »
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {ETAPE4_PREPOSITIONS.map((pr) => {
                const val = prepInputs[pr.id] || '';
                const ok = val === pr.reponse;
                return (
                  <div
                    key={pr.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center gap-2 text-lg text-slate-900"
                  >
                    <span>{pr.avant}</span>
                    <select
                      aria-label={`${pr.avant} ___ ${pr.apres}`}
                      value={val}
                      onChange={(e) => {
                        setPrepChecked(false);
                        setPrepInputs((prev) => ({
                          ...prev,
                          [pr.id]: e.target.value,
                        }));
                      }}
                      className={`min-h-[44px] px-3 py-1 rounded-xl border-2 text-base font-bold bg-white ${
                        prepChecked
                          ? ok
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                            : 'border-rose-400 bg-rose-50 text-rose-900'
                          : 'border-slate-300'
                      }`}
                    >
                      <option value="">...</option>
                      <option value="en">en</option>
                      <option value="au">au</option>
                      <option value="aux">aux</option>
                    </select>
                    <span>{pr.apres}</span>
                    {prepChecked && !ok && (
                      <span className="text-sm font-bold text-amber-900">
                        → {pr.reponse}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPrepChecked(true)}
              className="px-5 py-3 min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
            >
              Vérifier les prépositions
            </button>
          </section>

          {/* 4d : Production personnelle & ami fictif */}
          <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                d) Et toi, tu viens d’où ?
              </h3>
              <p className="text-base text-slate-600">
                Complète ta propre présentation, puis présente un ami ou une amie
                fictif.
              </p>
            </div>

            {/* Moi */}
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 space-y-4">
              <p className="font-display text-lg font-bold text-sky-950">
                Modèle : « Je m’appelle … Je viens de … Je suis … »
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  aria-label="Ton prénom"
                  value={monNom}
                  onChange={(e) => {
                    setMonIntroSaved(false);
                    setMonNom(e.target.value);
                  }}
                  placeholder="Ton prénom"
                  className="min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base"
                />
                <input
                  type="text"
                  aria-label="Ton pays"
                  value={monPays}
                  onChange={(e) => {
                    setMonIntroSaved(false);
                    setMonPays(e.target.value);
                  }}
                  placeholder="Ex. : Colombie / France"
                  className="min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base"
                />
                <input
                  type="text"
                  aria-label="Ta nationalité en minuscule"
                  value={maNat}
                  onChange={(e) => {
                    setMonIntroSaved(false);
                    setMaNat(e.target.value);
                  }}
                  placeholder="Nationalité (minuscule)"
                  className="min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={!monNom.trim() || !monPays.trim() || !maNat.trim()}
                  onClick={() => setMonIntroSaved(true)}
                  className="px-4 py-2.5 min-h-[44px] rounded-xl bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer"
                >
                  Afficher ma phrase
                </button>
                {monIntroSaved && (
                  <SpeakButton
                    text={`Je m'appelle ${monNom}. Je viens de ${monPays}. Je suis ${maNat}.`}
                    label="Écouter ma présentation"
                    compact
                  />
                )}
              </div>

              {monIntroSaved && (
                <p className="text-lg font-bold text-slate-900 bg-white rounded-xl border border-sky-200 p-3.5">
                  Je m’appelle {monNom}. Je viens de {monPays}. Je suis{' '}
                  {maNat.toLowerCase()}.
                </p>
              )}
            </div>

            {/* Ami ou amie fictif avec vérification de l'accord */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-4">
              <p className="font-display text-lg font-bold text-slate-900">
                Présente un ami ou une amie fictif (le site vérifie l’accord de
                l’adjectif) :
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <input
                  type="text"
                  aria-label="Prénom de ton ami ou amie"
                  value={amiNom}
                  onChange={(e) => setAmiNom(e.target.value)}
                  placeholder="Prénom (ex. : Elena)"
                  className="min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base"
                />

                <select
                  aria-label="Genre de ton ami ou amie"
                  value={amiGenre}
                  onChange={(e) =>
                    setAmiGenre(e.target.value as 'masculin' | 'féminin')
                  }
                  className="min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base font-semibold"
                >
                  <option value="féminin">Une amie (féminin / elle)</option>
                  <option value="masculin">Un ami (masculin / il)</option>
                </select>

                <input
                  type="text"
                  aria-label="Ville"
                  value={amiVille}
                  onChange={(e) => setAmiVille(e.target.value)}
                  placeholder="Ville (ex. : Madrid)"
                  className="min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base"
                />

                <select
                  aria-label="Pays"
                  value={amiPaysId}
                  onChange={(e) => setAmiPaysId(e.target.value)}
                  className="min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base font-semibold"
                >
                  {PAYS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.drapeau} {p.nomComplet}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  aria-label="Adjectif de nationalité accordé"
                  value={amiNatInput}
                  onChange={(e) => setAmiNatInput(e.target.value)}
                  placeholder="Écris la nationalité..."
                  className="min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base font-semibold"
                />

                <select
                  aria-label="Profession"
                  value={amiProfId}
                  onChange={(e) => setAmiProfId(e.target.value)}
                  className="min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base font-semibold"
                >
                  {PROFESSIONS.map((pr) => (
                    <option key={pr.id} value={pr.id}>
                      {amiGenre === 'féminin' ? pr.feminin : pr.masculin}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                disabled={!amiNatInput.trim()}
                onClick={handleCheckAmi}
                className="px-5 py-2.5 min-h-[46px] rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer"
              >
                Vérifier l’accord de l’adjectif
              </button>

              {amiFeedback && (
                <div
                  role="status"
                  className={`rounded-xl border p-4 space-y-2 ${
                    amiFeedback.ok
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <p className="font-semibold text-base">{amiFeedback.message}</p>
                  {amiFeedback.ok && (
                    <SpeakButton
                      text={amiFeedback.message.replace('Bravo ! ', '')}
                      label="Écouter"
                      compact
                    />
                  )}
                </div>
              )}
            </div>

            {/* Finish Step 4 to unlock transcript */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <p className="text-base text-slate-600">
                Quand tu as terminé cette étape, valide pour débloquer la
                transcription !
              </p>
              <button
                type="button"
                onClick={handleFinishStep4}
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[50px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-lg cursor-pointer"
              >
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <span>
                  {step4Finished
                    ? 'Activité vidéo terminée !'
                    : 'Terminer et voir la transcription'}
                </span>
              </button>
            </div>
          </section>

          {step4Finished && (
            <ActivityEndScreen
              titre="Activité vidéo de Karan terminée !"
              scoreText="Les 4 étapes sont complétées · Transcription débloquée"
              etoiles={3}
              pointsGagnes={70}
              onRestart={resetVideo}
              onNext={onNextEcoutes}
              nextLabel="Activité suivante : 6 écoutes"
            />
          )}
        </div>
      )}

      {/* Navigation between steps */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => setStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4)}
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-800 font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>Étape précédente</span>
        </button>

        <button
          type="button"
          disabled={step === 4}
          onClick={() => setStep((s) => Math.min(4, s + 1) as 1 | 2 | 3 | 4)}
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
        >
          <span>Étape suivante</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
