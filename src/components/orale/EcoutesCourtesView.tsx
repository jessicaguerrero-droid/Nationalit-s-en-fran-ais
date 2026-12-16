import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  RotateCcw,
  Snail,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ACT1_MASC_FEM,
  ACT2_IDENTIQUES,
  ACT3_DICTEE,
  ACT4_DIALOGUE,
  ACT5_MINI_PRESENTATIONS,
  ACT6_ECOUTER_CLIQUER,
} from '../../data/video';
import {
  hasFrenchVoice,
  isSpeechSupported,
  speakFrenchWithRate,
} from '../../utils/speech';
import { ActiviteId, ErreurItem } from '../../utils/storage';
import { ActivityEndScreen } from '../ActivityEndScreen';

interface EcoutesCourtesViewProps {
  activitesTerminees: Partial<Record<ActiviteId, number>>;
  onCompleteActivity: (id: ActiviteId, etoiles: number, points: number) => void;
  onRecordError?: (err: ErreurItem) => void;
  onFinishAll?: () => void;
}

type ShortTab = 'act1' | 'act2' | 'act3' | 'act4' | 'act5' | 'act6';

const ACCENTS = ['é', 'è', 'ê', 'ë', 'ï', 'ç'];

function AudioControls({
  text,
  onPlayed,
}: {
  text: string;
  onPlayed?: () => void;
}) {
  const [lastRate, setLastRate] = useState(0.92);
  const [speaking, setSpeaking] = useState(false);

  const play = (rate: number) => {
    setLastRate(rate);
    setSpeaking(true);
    if (onPlayed) onPlayed();
    speakFrenchWithRate(text, rate, () => setSpeaking(false));
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={() => play(0.92)}
        className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[46px] rounded-xl font-semibold text-base cursor-pointer transition-colors ${
          speaking
            ? 'bg-rose-600 text-white'
            : 'bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-900'
        }`}
      >
        <Volume2 className="h-5 w-5" aria-hidden="true" />
        <span>Écouter</span>
      </button>

      <button
        type="button"
        onClick={() => play(0.68)}
        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[46px] rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 font-semibold text-base cursor-pointer"
      >
        <Snail className="h-5 w-5" aria-hidden="true" />
        <span>Plus lentement</span>
      </button>

      <button
        type="button"
        onClick={() => play(lastRate)}
        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[46px] rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-base cursor-pointer"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        <span>Réécouter</span>
      </button>
    </div>
  );
}

export function EcoutesCourtesView({
  activitesTerminees,
  onCompleteActivity,
  onRecordError,
  onFinishAll,
}: EcoutesCourtesViewProps) {
  const [activeTab, setActiveTab] = useState<ShortTab>('act1');
  const [frenchVoiceAvailable, setFrenchVoiceAvailable] = useState(true);

  // Check if a French voice exists in browser speechSynthesis
  useEffect(() => {
    if (!isSpeechSupported()) {
      setFrenchVoiceAvailable(false);
      return;
    }
    const check = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        setFrenchVoiceAvailable(hasFrenchVoice());
      }
    };
    check();
    window.speechSynthesis.onvoiceschanged = check;
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  // Act 1 : Masculin ou féminin ?
  const [a1Index, setA1Index] = useState(0);
  const [a1Picked, setA1Picked] = useState<'masculin' | 'féminin' | null>(null);
  const [a1Score, setA1Score] = useState(0);
  const [a1Done, setA1Done] = useState(false);

  // Act 2 : Je ne l'entends pas !
  const [a2Answers, setA2Answers] = useState<Record<string, string>>({});

  // Act 3 : Dictée
  const [a3Index, setA3Index] = useState(0);
  const [a3Input, setA3Input] = useState('');
  const [a3Checked, setA3Checked] = useState(false);
  const [a3Score, setA3Score] = useState(0);
  const [a3Done, setA3Done] = useState(false);

  // Act 4 : Dialogue Sofia
  const [a4Answers, setA4Answers] = useState<Record<string, string>>({});
  const [a4Order, setA4Order] = useState<string[]>([
    ACT4_DIALOGUE.phrasesDansOrdre[2],
    ACT4_DIALOGUE.phrasesDansOrdre[0],
    ACT4_DIALOGUE.phrasesDansOrdre[3],
    ACT4_DIALOGUE.phrasesDansOrdre[1],
  ]);
  const [a4OrderChecked, setA4OrderChecked] = useState(false);

  // Act 5 : Associer 4 mini-présentations audio
  const [a5SelectedAudio, setA5SelectedAudio] = useState<string | null>(null);
  const [a5Matches, setA5Matches] = useState<Record<string, string>>({});

  // Act 6 : Écouter et cliquer (drapeau puis nationalité)
  const [a6Index, setA6Index] = useState(0);
  const [a6FlagPicked, setA6FlagPicked] = useState<string | null>(null);
  const [a6NatPicked, setA6NatPicked] = useState<string | null>(null);
  const [a6Score, setA6Score] = useState(0);
  const [a6Done, setA6Done] = useState(false);

  const MENU: { id: ShortTab; actId: ActiviteId; label: string }[] = [
    { id: 'act1', actId: 'orale_act1', label: '1. Masculin / Féminin' },
    { id: 'act2', actId: 'orale_act2', label: '2. Identiques (-e)' },
    { id: 'act3', actId: 'orale_act3', label: '3. Dictée' },
    { id: 'act4', actId: 'orale_act4', label: '4. Dialogue Sofia' },
    { id: 'act5', actId: 'orale_act5', label: '5. Mini-présentations' },
    { id: 'act6', actId: 'orale_act6', label: '6. Écouter et cliquer' },
  ];

  // Act 1 current
  const a1Item = ACT1_MASC_FEM[a1Index];

  // Act 3 current
  const a3Item = ACT3_DICTEE[a3Index];

  // Act 6 current
  const a6Item = ACT6_ECOUTER_CLIQUER[a6Index];

  const moveOrderItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= a4Order.length) return;
    const copy = [...a4Order];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setA4Order(copy);
    setA4OrderChecked(false);
  };

  return (
    <div className="space-y-6">
      {/* Clear warning if browser lacks a French TTS voice */}
      {!frenchVoiceAvailable && (
        <div
          role="alert"
          className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 flex items-start gap-3 text-amber-950"
        >
          <AlertTriangle
            className="h-6 w-6 text-amber-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="font-bold text-base">
              Voix française non détectée sur ce navigateur
            </p>
            <p className="text-base">
              Pour profiter pleinement des exercices d’écoute, utilise un
              navigateur avec une voix française (Chrome, Edge ou Safari).
            </p>
          </div>
        </div>
      )}

      {/* Activity selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {MENU.map((m) => {
          const active = activeTab === m.id;
          const stars = activitesTerminees[m.actId];
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveTab(m.id)}
              className={`rounded-2xl border-2 p-3.5 text-left cursor-pointer flex flex-col justify-between gap-2 transition-colors ${
                active
                  ? 'bg-rose-600 border-rose-600 text-white'
                  : 'bg-white border-slate-200 hover:border-rose-300 text-slate-900'
              }`}
            >
              <span className="font-display text-base font-bold leading-snug">
                {m.label}
              </span>
              {stars && (
                <span
                  className={`text-sm font-bold tabular-nums ${
                    active ? 'text-rose-100' : 'text-emerald-700'
                  }`}
                >
                  {stars} ★
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ==================== ACT 1 : MASCULIN OU FÉMININ ==================== */}
      {activeTab === 'act1' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6 max-w-2xl mx-auto">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              1. Masculin ou féminin ?
            </h3>
            <p className="text-base text-slate-600">
              Écoute la phrase et choisis si tu entends le masculin ou le féminin.
            </p>
          </div>

          {a1Done ? (
            <ActivityEndScreen
              titre="Écoute 1 terminée !"
              scoreText={`${a1Score} / ${ACT1_MASC_FEM.length} bonnes réponses`}
              etoiles={a1Score >= 5 ? 3 : a1Score >= 3 ? 2 : 1}
              pointsGagnes={a1Score * 8}
              onRestart={() => {
                setA1Index(0);
                setA1Picked(null);
                setA1Score(0);
                setA1Done(false);
              }}
              onNext={() => setActiveTab('act2')}
              nextLabel="Activité suivante : Identiques (-e)"
            />
          ) : (
            a1Item && (
              <div className="space-y-5">
                <p className="text-base font-semibold text-slate-600 tabular-nums">
                  Audio {a1Index + 1} sur {ACT1_MASC_FEM.length}
                </p>

                <AudioControls text={a1Item.audio} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {(['masculin', 'féminin'] as const).map((choice) => {
                    const isThis = a1Picked === choice;
                    const good = choice === a1Item.reponse;
                    let style =
                      'bg-white border-slate-300 text-slate-900 hover:border-rose-400';
                    if (a1Picked) {
                      if (good) {
                        style =
                          'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                      } else if (isThis) {
                        style = 'bg-rose-50 border-rose-500 text-rose-950';
                      }
                    }

                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={a1Picked !== null}
                        onClick={() => {
                          setA1Picked(choice);
                          if (choice === a1Item.reponse) {
                            setA1Score((s) => s + 1);
                          } else if (onRecordError) {
                            onRecordError({
                              id: `orale-act1-${a1Item.id}`,
                              section: 'Compréhension orale',
                              question: `Écoute la phrase : est-ce masculin ou féminin ?`,
                              reponseCorrecte: a1Item.reponse,
                              explication: `${a1Item.audio} — ${a1Item.explication}`,
                              options: ['masculin', 'féminin'],
                              audioText: a1Item.audio,
                            });
                          }
                        }}
                        className={`min-h-[56px] px-5 py-3 rounded-2xl border-2 text-xl font-semibold capitalize cursor-pointer disabled:cursor-default ${style}`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>

                {a1Picked && (
                  <div
                    role="status"
                    className={`rounded-2xl border p-4 space-y-2 ${
                      a1Picked === a1Item.reponse
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    <p className="font-bold text-lg">
                      Phrase entendue : « {a1Item.audio} »
                    </p>
                    <p className="text-base">{a1Item.explication}</p>
                    <button
                      type="button"
                      onClick={() => {
                        if (a1Index + 1 >= ACT1_MASC_FEM.length) {
                          const stars = a1Score >= 5 ? 3 : 2;
                          onCompleteActivity('orale_act1', stars, a1Score * 8);
                          setA1Done(true);
                        } else {
                          setA1Index((i) => i + 1);
                          setA1Picked(null);
                        }
                      }}
                      className="px-5 py-2.5 min-h-[44px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
                    >
                      Suivant
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* ==================== ACT 2 : JE NE L'ENTENDS PAS ==================== */}
      {activeTab === 'act2' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              2. « Je ne l’entends pas ! »
            </h3>
            <p className="text-base text-slate-600">
              Écoute les deux phrases (« Il est… » et « Elle est… »). Est-ce
              que la nationalité change à l’oral ?
            </p>
          </div>

          <div className="space-y-4">
            {ACT2_IDENTIQUES.map((item) => {
              const ans = a2Answers[item.id];
              const ok = ans === 'identique';
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-4"
                >
                  <AudioControls text={item.audio} />

                  <div className="flex flex-wrap gap-3">
                    {[
                      {
                        val: 'identique',
                        label: 'C’est identique (le mot ne change pas)',
                      },
                      {
                        val: 'different',
                        label: 'On entend un son différent',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        disabled={Boolean(ans)}
                        onClick={() => {
                          const next = { ...a2Answers, [item.id]: opt.val };
                          setA2Answers(next);
                          if (ACT2_IDENTIQUES.every((x) => next[x.id])) {
                            onCompleteActivity('orale_act2', 3, 30);
                          }
                        }}
                        className={`min-h-[46px] px-4 py-2 rounded-xl border-2 text-base font-semibold cursor-pointer disabled:cursor-default ${
                          ans === opt.val
                            ? ok
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                              : 'bg-rose-50 border-rose-500 text-rose-950'
                            : 'bg-white border-slate-300 text-slate-900 hover:border-rose-400'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {ans && (
                    <p
                      role="status"
                      className="text-base font-medium text-emerald-950 bg-emerald-50 border border-emerald-200 rounded-xl p-3"
                    >
                      Exact ! « {item.audio} » — L’adjectif{' '}
                      <strong>« {item.mot} »</strong> finit par -e : il se
                      prononce et s’écrit pareil au masculin et au féminin !
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {ACT2_IDENTIQUES.every((x) => a2Answers[x.id]) && (
            <ActivityEndScreen
              titre="Écoute 2 terminée !"
              scoreText={`${ACT2_IDENTIQUES.filter((x) => a2Answers[x.id] === 'identique').length} / ${ACT2_IDENTIQUES.length} bonnes réponses`}
              etoiles={3}
              pointsGagnes={30}
              onRestart={() => setA2Answers({})}
              onNext={() => setActiveTab('act3')}
              nextLabel="Activité suivante : Dictée"
            />
          )}
        </div>
      )}

      {/* ==================== ACT 3 : DICTÉE ==================== */}
      {activeTab === 'act3' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6 max-w-2xl mx-auto">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              3. Dictée de nationalités
            </h3>
            <p className="text-base text-slate-600">
              Écoute la nationalité et écris-la avec les bons accents et une
              minuscule.
            </p>
          </div>

          {a3Done ? (
            <ActivityEndScreen
              titre="Dictée terminée !"
              scoreText={`${a3Score} / ${ACT3_DICTEE.length} mots bien orthographiés`}
              etoiles={a3Score >= 5 ? 3 : a3Score >= 3 ? 2 : 1}
              pointsGagnes={a3Score * 10}
              onRestart={() => {
                setA3Index(0);
                setA3Input('');
                setA3Checked(false);
                setA3Score(0);
                setA3Done(false);
              }}
              onNext={() => setActiveTab('act4')}
              nextLabel="Activité suivante : Dialogue Sofia"
            />
          ) : (
            a3Item && (
              <div className="space-y-4">
                <p className="text-base font-semibold text-slate-600 tabular-nums">
                  Mot {a3Index + 1} sur {ACT3_DICTEE.length} · Indice :{' '}
                  {a3Item.indice}
                </p>

                <AudioControls text={a3Item.mot} />

                <input
                  type="text"
                  aria-label="Écris le mot entendu"
                  disabled={a3Checked}
                  value={a3Input}
                  onChange={(e) => setA3Input(e.target.value)}
                  placeholder="Écris la nationalité en minuscule..."
                  className="w-full min-h-[52px] px-4 py-2.5 rounded-xl border-2 border-slate-300 text-xl font-semibold text-slate-900"
                />

                <div className="flex flex-wrap gap-2">
                  {ACCENTS.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      disabled={a3Checked}
                      onClick={() => setA3Input((prev) => prev + ch)}
                      className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-rose-50 font-bold text-base cursor-pointer"
                    >
                      {ch}
                    </button>
                  ))}
                </div>

                {!a3Checked ? (
                  <button
                    type="button"
                    disabled={!a3Input.trim()}
                    onClick={() => {
                      setA3Checked(true);
                      if (a3Input.trim() === a3Item.mot) {
                        setA3Score((s) => s + 1);
                      } else if (onRecordError) {
                        onRecordError({
                          id: `orale-act3-${a3Item.id}`,
                          section: 'Compréhension orale',
                          question: `Dictée audio (${a3Item.indice}) : écris la nationalité entendue.`,
                          reponseCorrecte: a3Item.mot,
                          explication: `Attention aux accents et à la minuscule : « ${a3Item.mot} ».`,
                          audioText: a3Item.mot,
                        });
                      }
                    }}
                    className="px-5 py-3 min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer"
                  >
                    Vérifier
                  </button>
                ) : (
                  <div
                    role="status"
                    className={`rounded-2xl border p-4 space-y-2 ${
                      a3Input.trim() === a3Item.mot
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    <p className="font-bold text-lg">
                      {a3Input.trim() === a3Item.mot
                        ? `Bravo ! « ${a3Item.mot} » est exact.`
                        : a3Input.trim().toLowerCase() === a3Item.mot
                        ? `Presque ! N’oublie pas la minuscule : « ${a3Item.mot} ».`
                        : `La bonne orthographe est « ${a3Item.mot} ».`}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (a3Index + 1 >= ACT3_DICTEE.length) {
                          const stars = a3Score >= 5 ? 3 : 2;
                          onCompleteActivity('orale_act3', stars, a3Score * 10);
                          setA3Done(true);
                        } else {
                          setA3Index((i) => i + 1);
                          setA3Input('');
                          setA3Checked(false);
                        }
                      }}
                      className="px-5 py-2.5 min-h-[44px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
                    >
                      Mot suivant
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* ==================== ACT 4 : DIALOGUE SOFIA ==================== */}
      {activeTab === 'act4' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              4. Dialogue de présentation A1.2
            </h3>
            <p className="text-base text-slate-600">
              Écoute la présentation de Sofia, réponds aux questions et remets
              les phrases dans l’ordre !
            </p>
          </div>

          <AudioControls text={ACT4_DIALOGUE.texteComplet} />

          {/* Questions */}
          <div className="space-y-4">
            <h4 className="font-display text-xl font-bold text-slate-900">
              a) Questions de compréhension
            </h4>
            {ACT4_DIALOGUE.questions.map((q) => {
              const picked = a4Answers[q.id];
              const ok = picked === q.reponse;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3"
                >
                  <p className="text-lg font-bold text-slate-900">
                    {q.question}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {q.options.map((opt) => {
                      const isThis = picked === opt;
                      const good = opt === q.reponse;
                      let style =
                        'bg-white border-slate-300 text-slate-900 hover:border-rose-400';
                      if (picked) {
                        if (good) {
                          style =
                            'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                        } else if (isThis) {
                          style = 'bg-rose-50 border-rose-500 text-rose-950';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={Boolean(picked)}
                          onClick={() => {
                            setA4Answers((prev) => ({ ...prev, [q.id]: opt }));
                            if (opt !== q.reponse && onRecordError) {
                              onRecordError({
                                id: `orale-act4-${q.id}`,
                                section: 'Compréhension orale',
                                question: `Dialogue de Sofia — ${q.question}`,
                                reponseCorrecte: q.reponse,
                                explication: `Réécoute la présentation de Sofia.`,
                                options: q.options,
                                audioText: ACT4_DIALOGUE.texteComplet,
                              });
                            }
                          }}
                          className={`min-h-[44px] px-3 py-2 rounded-xl border-2 text-base font-semibold cursor-pointer disabled:cursor-default ${style}`}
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
                      {ok
                        ? 'Bravo !'
                        : `Réponse : ${q.reponse}.`}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Remise en ordre */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h4 className="font-display text-xl font-bold text-slate-900">
              b) Remets les phrases de Sofia dans l’ordre (avec les flèches)
            </h4>
            <div className="space-y-2.5">
              {a4Order.map((line, idx) => {
                const correctLine = ACT4_DIALOGUE.phrasesDansOrdre[idx];
                const ok = line === correctLine;
                return (
                  <div
                    key={line}
                    className={`rounded-2xl border-2 p-3.5 flex items-center justify-between gap-3 ${
                      a4OrderChecked
                        ? ok
                          ? 'bg-emerald-50 border-emerald-400'
                          : 'bg-rose-50 border-rose-400'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <span className="text-lg font-semibold text-slate-900">
                      {idx + 1}. {line}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        aria-label="Monter"
                        onClick={() => moveOrderItem(idx, -1)}
                        className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowUp className="h-5 w-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === a4Order.length - 1}
                        aria-label="Descendre"
                        onClick={() => moveOrderItem(idx, 1)}
                        className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowDown className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setA4OrderChecked(true);
                const allOk = a4Order.every(
                  (l, i) => l === ACT4_DIALOGUE.phrasesDansOrdre[i]
                );
                if (allOk) onCompleteActivity('orale_act4', 3, 35);
              }}
              className="px-5 py-3 min-h-[48px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
            >
              Vérifier l’ordre
            </button>
          </div>

          {a4OrderChecked &&
            ACT4_DIALOGUE.questions.every((q) => a4Answers[q.id]) && (
              <ActivityEndScreen
                titre="Dialogue de Sofia terminé !"
                scoreText={`${
                  ACT4_DIALOGUE.questions.filter(
                    (q) => a4Answers[q.id] === q.reponse
                  ).length
                } / ${ACT4_DIALOGUE.questions.length} questions réussies`}
                etoiles={
                  ACT4_DIALOGUE.questions.filter(
                    (q) => a4Answers[q.id] === q.reponse
                  ).length >= 3
                    ? 3
                    : 2
                }
                pointsGagnes={35}
                onRestart={() => {
                  setA4Answers({});
                  setA4OrderChecked(false);
                }}
                onNext={() => setActiveTab('act5')}
                nextLabel="Activité suivante : Mini-présentations"
              />
            )}
        </div>
      )}

      {/* ==================== ACT 5 : 4 MINI-PRÉSENTATIONS ==================== */}
      {activeTab === 'act5' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              5. Associe chaque audio à la bonne personne
            </h3>
            <p className="text-base text-slate-600">
              Écoute un audio à gauche, clique sur « Sélectionner cet audio »,
              puis clique sur la fiche correspondante à droite.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              {ACT5_MINI_PRESENTATIONS.map((mp) => {
                const matched = Boolean(a5Matches[mp.id]);
                const selected = a5SelectedAudio === mp.id;
                return (
                  <div
                    key={mp.id}
                    className={`rounded-2xl border-2 p-4 space-y-3 ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300'
                        : selected
                        ? 'bg-rose-50 border-rose-500'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-lg font-bold text-slate-900">
                        {mp.titreAudio}
                      </span>
                      <button
                        type="button"
                        disabled={matched}
                        onClick={() => setA5SelectedAudio(mp.id)}
                        className={`px-3.5 py-1.5 min-h-[40px] rounded-xl text-sm font-semibold cursor-pointer ${
                          matched
                            ? 'bg-emerald-200 text-emerald-950'
                            : selected
                            ? 'bg-rose-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-800'
                        }`}
                      >
                        {matched
                          ? 'Associé ✓'
                          : selected
                          ? 'Sélectionné'
                          : 'Associer cet audio'}
                      </button>
                    </div>
                    <AudioControls text={mp.audio} />
                  </div>
                );
              })}
            </div>

            <div className="space-y-3">
              {[...ACT5_MINI_PRESENTATIONS]
                .sort((a, b) => a.personne.localeCompare(b.personne))
                .map((card) => {
                  const matched = Boolean(a5Matches[card.id]);
                  return (
                    <button
                      key={card.id}
                      type="button"
                      disabled={matched || !a5SelectedAudio}
                      onClick={() => {
                        if (!a5SelectedAudio) return;
                        if (a5SelectedAudio === card.id) {
                          const next = { ...a5Matches, [card.id]: card.id };
                          setA5Matches(next);
                          setA5SelectedAudio(null);
                          if (
                            ACT5_MINI_PRESENTATIONS.every((x) => next[x.id])
                          ) {
                            onCompleteActivity('orale_act5', 3, 40);
                          }
                        } else {
                          setA5SelectedAudio(null);
                        }
                      }}
                      className={`w-full text-left rounded-2xl border-2 p-5 min-h-[88px] flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${
                        matched
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                          : a5SelectedAudio
                          ? 'bg-white border-rose-300 hover:bg-rose-50 text-slate-900'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className="text-lg font-bold">{card.personne}</span>
                      {matched && (
                        <CheckCircle2
                          className="h-6 w-6 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
            </div>
          </div>

          {ACT5_MINI_PRESENTATIONS.every((x) => a5Matches[x.id]) && (
            <ActivityEndScreen
              titre="Mini-présentations terminées !"
              scoreText="Les 4 audios ont été associés"
              etoiles={3}
              pointsGagnes={40}
              onRestart={() => {
                setA5Matches({});
                setA5SelectedAudio(null);
              }}
              onNext={() => setActiveTab('act6')}
              nextLabel="Activité suivante : Écouter et cliquer"
            />
          )}
        </div>
      )}

      {/* ==================== ACT 6 : ÉCOUTER ET CLIQUER ==================== */}
      {activeTab === 'act6' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6 max-w-3xl mx-auto">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              6. Écouter et cliquer : drapeau puis nationalité
            </h3>
            <p className="text-base text-slate-600">
              Écoute le nom du pays, clique sur le bon drapeau, puis sur sa
              nationalité !
            </p>
          </div>

          {a6Done ? (
            <ActivityEndScreen
              titre="Écouter et cliquer terminé !"
              scoreText={`${a6Score} / ${ACT6_ECOUTER_CLIQUER.length} bonnes séries`}
              etoiles={a6Score >= 4 ? 3 : a6Score >= 2 ? 2 : 1}
              pointsGagnes={a6Score * 8}
              onRestart={() => {
                setA6Index(0);
                setA6FlagPicked(null);
                setA6NatPicked(null);
                setA6Score(0);
                setA6Done(false);
              }}
              onNext={onFinishAll}
              nextLabel="Voir Mon carnet"
            />
          ) : (
            a6Item && (
              <div className="space-y-6">
                <p className="text-base font-semibold text-slate-600 tabular-nums">
                  Pays {a6Index + 1} sur {ACT6_ECOUTER_CLIQUER.length}
                </p>

                <AudioControls text={a6Item.audio} />

                <div className="space-y-2">
                  <p className="text-base font-bold text-slate-800">
                    1. Clique sur le bon drapeau :
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {ACT6_ECOUTER_CLIQUER.map((opt) => {
                      const picked = a6FlagPicked === opt.paysId;
                      const good = opt.paysId === a6Item.paysId;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={a6FlagPicked !== null}
                          onClick={() => setA6FlagPicked(opt.paysId)}
                          aria-label={`Drapeau ${opt.audio}`}
                          className={`min-h-[72px] min-w-[84px] text-5xl rounded-2xl border-2 flex items-center justify-center cursor-pointer disabled:cursor-default ${
                            a6FlagPicked
                              ? good
                                ? 'bg-emerald-50 border-emerald-500'
                                : picked
                                ? 'bg-rose-50 border-rose-500'
                                : 'bg-white border-slate-200 opacity-50'
                              : 'bg-white border-slate-300 hover:border-rose-400'
                          }`}
                        >
                          {opt.drapeau}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {a6FlagPicked && (
                  <div className="space-y-2">
                    <p className="text-base font-bold text-slate-800">
                      2. Maintenant, clique sur la bonne nationalité :
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {ACT6_ECOUTER_CLIQUER.map((opt) => {
                        const picked = a6NatPicked === opt.paysId;
                        const good = opt.paysId === a6Item.paysId;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={a6NatPicked !== null}
                            onClick={() => {
                              setA6NatPicked(opt.paysId);
                              if (
                                a6FlagPicked === a6Item.paysId &&
                                opt.paysId === a6Item.paysId
                              ) {
                                setA6Score((s) => s + 1);
                              } else if (onRecordError) {
                                onRecordError({
                                  id: `orale-act6-${a6Item.id}`,
                                  section: 'Compréhension orale',
                                  question: `Écoute le pays (${a6Item.drapeau}) : quelle est la nationalité ?`,
                                  reponseCorrecte: a6Item.nationalite,
                                  explication: `${a6Item.audio} → ${a6Item.nationalite}.`,
                                  options: ACT6_ECOUTER_CLIQUER.map(
                                    (x) => x.nationalite
                                  ),
                                  audioText: a6Item.audio,
                                });
                              }
                            }}
                            className={`min-h-[50px] px-4 py-2.5 rounded-xl border-2 text-lg font-semibold text-left cursor-pointer disabled:cursor-default ${
                              a6NatPicked
                                ? good
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                                  : picked
                                  ? 'bg-rose-50 border-rose-500 text-rose-950'
                                  : 'bg-white border-slate-200 text-slate-400'
                                : 'bg-white border-slate-300 hover:border-rose-400 text-slate-900'
                            }`}
                          >
                            {opt.nationalite}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {a6NatPicked && (
                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                    <span className="text-base font-bold text-slate-900 inline-flex items-center gap-2">
                      {a6FlagPicked === a6Item.paysId &&
                      a6NatPicked === a6Item.paysId ? (
                        <>
                          <CheckCircle2
                            className="h-5 w-5 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span>
                            Bravo ! {a6Item.audio} → {a6Item.nationalite}
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle
                            className="h-5 w-5 text-amber-600"
                            aria-hidden="true"
                          />
                          <span>
                            Réponse : {a6Item.drapeau} {a6Item.audio} →{' '}
                            {a6Item.nationalite}
                          </span>
                        </>
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        if (a6Index + 1 >= ACT6_ECOUTER_CLIQUER.length) {
                          const stars = a6Score >= 4 ? 3 : 2;
                          onCompleteActivity('orale_act6', stars, a6Score * 8);
                          setA6Done(true);
                        } else {
                          setA6Index((i) => i + 1);
                          setA6FlagPicked(null);
                          setA6NatPicked(null);
                        }
                      }}
                      className="px-5 py-2.5 min-h-[44px] rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base cursor-pointer"
                    >
                      Suivant
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
