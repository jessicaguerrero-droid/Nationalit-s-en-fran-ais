import { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  HelpCircle,
  Layers,
  PenLine,
  RotateCcw,
  SearchX,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  EX_ACCORD_FEMININ,
  EX_DEVINETTES,
  EX_INTRUS,
  EX_ORIGINE,
  EX_PLURIEL_CHOIX,
  EX_PLURIEL_DRAG,
  EX_PLURIEL_DRAG_TILES,
  EX_PLURIEL_TRANSFORMER,
  EX_PRODUCTION_GUIDEE,
} from '../../data/exercices';
import { ActiviteId, ErreurItem } from '../../utils/storage';
import { ActivityEndScreen } from '../ActivityEndScreen';
import { SpeakButton } from '../SpeakButton';

type ExerciceTab =
  | 'feminin'
  | 'origine'
  | 'intrus'
  | 'devinettes'
  | 'production'
  | 'pluriel';

interface ExercicesGrammaireViewProps {
  activitesTerminees: Partial<Record<ActiviteId, number>>;
  onCompleteActivity: (id: ActiviteId, etoiles: number, points: number) => void;
  onRecordError?: (err: ErreurItem) => void;
  onOpenIdentite?: () => void;
}

const ACCENTS = ['é', 'è', 'ê', 'ë', 'ï', 'ç'];

function AccentBar({
  onPick,
  disabled,
}: {
  onPick: (ch: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-sm text-slate-500 mr-1">Accents :</span>
      {ACCENTS.map((ch) => (
        <button
          key={ch}
          type="button"
          disabled={disabled}
          onClick={() => onPick(ch)}
          className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-teal-50 hover:border-teal-400 font-bold text-base text-slate-900 cursor-pointer disabled:opacity-40"
        >
          {ch}
        </button>
      ))}
    </div>
  );
}

function normalizeProductionText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[.,!?;:]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function ExercicesGrammaireView({
  activitesTerminees,
  onCompleteActivity,
  onRecordError,
  onOpenIdentite,
}: ExercicesGrammaireViewProps) {
  const [activeEx, setActiveEx] = useState<ExerciceTab>('feminin');

  // Ex 1: Accord au féminin
  const [afInputs, setAfInputs] = useState<Record<string, string>>({});
  const [afChecked, setAfChecked] = useState<Record<string, boolean>>({});
  const [focusedAfId, setFocusedAfId] = useState<string | null>(null);

  // Ex 2: Origine
  const [orInputs, setOrInputs] = useState<Record<string, string>>({});
  const [orChecked, setOrChecked] = useState<Record<string, boolean>>({});
  const [focusedOrId, setFocusedOrId] = useState<string | null>(null);

  // Ex 3: Chasse à l'intrus
  const [intrusPicked, setIntrusPicked] = useState<Record<string, string>>({});

  // Ex 4: Devinettes
  const [devIn1, setDevIn1] = useState<Record<string, string>>({});
  const [devIn2, setDevIn2] = useState<Record<string, string>>({});
  const [devChecked, setDevChecked] = useState<Record<string, boolean>>({});

  // Ex 5: Production guidée
  const [prodInputs, setProdInputs] = useState<Record<string, string>>({});
  const [prodChecked, setProdChecked] = useState<Record<string, boolean>>({});

  // Ex 6: Pluriel (3 mini-jeux)
  const [plurielSub, setPlurielSub] = useState<'transformer' | 'choix' | 'drag'>(
    'transformer'
  );
  const [ptInputs, setPtInputs] = useState<Record<string, string>>({});
  const [ptChecked, setPtChecked] = useState<Record<string, boolean>>({});
  const [pcPicked, setPcPicked] = useState<Record<string, string>>({});
  const [dragSelectedTile, setDragSelectedTile] = useState<string | null>(null);
  const [dragDropped, setDragDropped] = useState<Record<string, string>>({});
  const [dragChecked, setDragChecked] = useState(false);

  const MENU: {
    id: ExerciceTab;
    actId: ActiviteId;
    label: string;
    icon: typeof Sparkles;
  }[] = [
    {
      id: 'feminin',
      actId: 'gram_feminin',
      label: 'Ex. 1 · Féminin',
      icon: Sparkles,
    },
    {
      id: 'origine',
      actId: 'gram_origine',
      label: 'Ex. 2 · Origine',
      icon: Compass,
    },
    {
      id: 'intrus',
      actId: 'gram_intrus',
      label: 'Ex. 3 · Intrus',
      icon: SearchX,
    },
    {
      id: 'devinettes',
      actId: 'gram_devinettes',
      label: 'Ex. 4 · Devinettes',
      icon: HelpCircle,
    },
    {
      id: 'production',
      actId: 'gram_production',
      label: 'Ex. 5 · Écrire',
      icon: PenLine,
    },
    {
      id: 'pluriel',
      actId: 'gram_pluriel',
      label: 'Ex. 6 · Pluriel',
      icon: Layers,
    },
  ];

  // Handlers Ex 1
  const verifyAf = (id: string) => {
    const next = { ...afChecked, [id]: true };
    setAfChecked(next);
    const item = EX_ACCORD_FEMININ.find((x) => x.id === id);
    if (item && (afInputs[id] || '').trim() !== item.reponseCorrecte && onRecordError) {
      onRecordError({
        id: `gram-fem-${item.id}`,
        section: 'Grammaire',
        question: `${item.phraseDebut} ___ (féminin)`,
        reponseCorrecte: item.reponseCorrecte,
        explication: item.explication,
        audioText: `${item.phraseDebut} ${item.reponseCorrecte}.`,
      });
    }
    const doneCount = EX_ACCORD_FEMININ.filter((x) => next[x.id]).length;
    if (doneCount === EX_ACCORD_FEMININ.length) {
      const okCount = EX_ACCORD_FEMININ.filter(
        (x) => (afInputs[x.id] || '').trim() === x.reponseCorrecte
      ).length;
      const stars = okCount >= 8 ? 3 : okCount >= 5 ? 2 : 1;
      onCompleteActivity('gram_feminin', stars, okCount * 6);
    }
  };

  // Handlers Ex 2
  const verifyOr = (id: string) => {
    const next = { ...orChecked, [id]: true };
    setOrChecked(next);
    const item = EX_ORIGINE.find((x) => x.id === id);
    if (item && (orInputs[id] || '').trim() !== item.reponseCorrecte && onRecordError) {
      onRecordError({
        id: `gram-ori-${item.id}`,
        section: 'Grammaire',
        question: `${item.personne} (${item.villeEtPays}) : ${item.pronom} est ___`,
        reponseCorrecte: item.reponseCorrecte,
        explication: item.explication,
        audioText: `${item.pronom} est ${item.reponseCorrecte}.`,
      });
    }
    const doneCount = EX_ORIGINE.filter((x) => next[x.id]).length;
    if (doneCount === EX_ORIGINE.length) {
      const okCount = EX_ORIGINE.filter(
        (x) => (orInputs[x.id] || '').trim() === x.reponseCorrecte
      ).length;
      const stars = okCount >= 6 ? 3 : okCount >= 4 ? 2 : 1;
      onCompleteActivity('gram_origine', stars, okCount * 6);
    }
  };

  // Handlers Ex 3
  const pickIntrus = (exId: string, mot: string) => {
    if (intrusPicked[exId]) return;
    const next = { ...intrusPicked, [exId]: mot };
    setIntrusPicked(next);
    const item = EX_INTRUS.find((x) => x.id === exId);
    if (item && mot !== item.intrus && onRecordError) {
      onRecordError({
        id: `gram-intrus-${item.id}`,
        section: 'Grammaire',
        question: `Trouve l’intrus : ${item.mots.join(' / ')}`,
        reponseCorrecte: item.intrus,
        explication: item.explication,
        options: item.mots,
      });
    }
    if (EX_INTRUS.every((x) => next[x.id])) {
      const okCount = EX_INTRUS.filter(
        (x) => next[x.id] === x.intrus
      ).length;
      const stars = okCount >= 3 ? 3 : okCount >= 2 ? 2 : 1;
      onCompleteActivity('gram_intrus', stars, okCount * 10);
    }
  };

  // Handlers Ex 4
  const verifyDev = (id: string) => {
    const next = { ...devChecked, [id]: true };
    setDevChecked(next);
    const item = EX_DEVINETTES.find((x) => x.id === id);
    if (item && onRecordError) {
      const v1 = (devIn1[id] || '').trim().toLowerCase() === item.reponse1;
      const v2 =
        item.type === 'simple' ||
        (devIn2[id] || '').trim().toLowerCase() === item.reponse2;
      if (!v1 || !v2) {
        const expected =
          item.type === 'double'
            ? `${item.reponse1} et ${item.reponse2}`
            : item.reponse1;
        onRecordError({
          id: `gram-dev-${item.id}`,
          section: 'Grammaire',
          question: `${item.indice} (${item.phraseDebut} ___)`,
          reponseCorrecte: expected,
          explication: item.explication,
        });
      }
    }
    if (EX_DEVINETTES.every((x) => next[x.id])) {
      const okCount = EX_DEVINETTES.filter((x) => {
        const v1 = (devIn1[x.id] || '').trim().toLowerCase() === x.reponse1;
        const v2 =
          x.type === 'simple' ||
          (devIn2[x.id] || '').trim().toLowerCase() === x.reponse2;
        return v1 && v2;
      }).length;
      const stars = okCount >= 4 ? 3 : okCount >= 2 ? 2 : 1;
      onCompleteActivity('gram_devinettes', stars, okCount * 10);
    }
  };

  // Handlers Ex 5
  const verifyProd = (id: string) => {
    const next = { ...prodChecked, [id]: true };
    setProdChecked(next);
    if (EX_PRODUCTION_GUIDEE.every((item) => next[item.id])) {
      onCompleteActivity('gram_production', 3, 40);
    }
  };

  const evaluateProd = (itemId: string): { ok: boolean; missing: string[] } => {
    const item = EX_PRODUCTION_GUIDEE.find((p) => p.id === itemId);
    if (!item) return { ok: false, missing: [] };
    const norm = normalizeProductionText(prodInputs[itemId] || '');
    const missing = item.motsClesObligatoires.filter(
      (kw) => !norm.includes(kw.toLowerCase())
    );
    return { ok: missing.length === 0, missing };
  };

  // Handlers Ex 6
  const checkPluralComplete = (
    nextPt = ptChecked,
    nextPc = pcPicked,
    isDragDone = dragChecked
  ) => {
    const ptDone = EX_PLURIEL_TRANSFORMER.every((x) => nextPt[x.id]);
    const pcDone = EX_PLURIEL_CHOIX.every((x) => nextPc[x.id]);
    if (ptDone || (pcDone && isDragDone)) {
      onCompleteActivity('gram_pluriel', 3, 45);
    }
  };

  const afAllDone = EX_ACCORD_FEMININ.every((x) => afChecked[x.id]);
  const afScore = EX_ACCORD_FEMININ.filter(
    (x) => (afInputs[x.id] || '').trim() === x.reponseCorrecte
  ).length;

  const orAllDone = EX_ORIGINE.every((x) => orChecked[x.id]);
  const orScore = EX_ORIGINE.filter(
    (x) => (orInputs[x.id] || '').trim() === x.reponseCorrecte
  ).length;

  const intrusAllDone = EX_INTRUS.every((x) => intrusPicked[x.id]);
  const intrusScore = EX_INTRUS.filter(
    (x) => intrusPicked[x.id] === x.intrus
  ).length;

  const devAllDone = EX_DEVINETTES.every((x) => devChecked[x.id]);
  const devScore = EX_DEVINETTES.filter((x) => {
    const v1 = (devIn1[x.id] || '').trim().toLowerCase() === x.reponse1;
    const v2 =
      x.type === 'simple' ||
      (devIn2[x.id] || '').trim().toLowerCase() === x.reponse2;
    return v1 && v2;
  }).length;

  const prodAllDone = EX_PRODUCTION_GUIDEE.every((x) => prodChecked[x.id]);
  const prodScore = EX_PRODUCTION_GUIDEE.filter(
    (x) => evaluateProd(x.id).ok
  ).length;

  const plurielAllDone =
    EX_PLURIEL_TRANSFORMER.every((x) => ptChecked[x.id]) &&
    EX_PLURIEL_CHOIX.every((x) => pcPicked[x.id]) &&
    dragChecked;

  return (
    <div className="space-y-6">
      {/* Sub-navigation for the 6 exercises */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {MENU.map((m) => {
          const Icon = m.icon;
          const active = activeEx === m.id;
          const stars = activitesTerminees[m.actId];
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveEx(m.id)}
              className={`rounded-2xl border-2 p-3.5 text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                active
                  ? 'bg-teal-700 border-teal-700 text-white shadow-xs'
                  : 'bg-white border-slate-200 hover:border-teal-400 text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <Icon
                  className={`h-5 w-5 ${active ? 'text-white' : 'text-teal-700'}`}
                  aria-hidden="true"
                />
                {stars && (
                  <span
                    className={`text-sm font-bold tabular-nums ${
                      active ? 'text-teal-100' : 'text-emerald-700'
                    }`}
                  >
                    {stars} ★
                  </span>
                )}
              </div>
              <span className="font-display text-base font-bold leading-snug">
                {m.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* EX 1 : ACCORD AU FÉMININ */}
      {activeEx === 'feminin' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Exercice 1 : L’accord au féminin
              </h2>
              <p className="text-base text-slate-600">
                Écris chaque nationalité au féminin, toujours en minuscules.
              </p>
            </div>
            <AccentBar
              onPick={(ch) => {
                if (!focusedAfId || afChecked[focusedAfId]) return;
                setAfInputs((prev) => ({
                  ...prev,
                  [focusedAfId]: (prev[focusedAfId] || '') + ch,
                }));
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EX_ACCORD_FEMININ.map((item, idx) => {
              const val = afInputs[item.id] || '';
              const checked = Boolean(afChecked[item.id]);
              const clean = val.trim();
              const exact = clean === item.reponseCorrecte;
              const capOnly =
                !exact && clean.toLowerCase() === item.reponseCorrecte;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3"
                >
                  <p className="text-lg font-semibold text-slate-900">
                    {idx + 1}. {item.phraseDebut}{' '}
                    <span className="text-teal-700">___</span>.
                  </p>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      aria-label={`${item.phraseDebut}`}
                      disabled={checked}
                      value={val}
                      onFocus={() => setFocusedAfId(item.id)}
                      onChange={(e) =>
                        setAfInputs((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && clean) verifyAf(item.id);
                      }}
                      placeholder="En minuscule..."
                      className="flex-1 min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base font-semibold text-slate-900"
                    />
                    {!checked && (
                      <button
                        type="button"
                        disabled={!clean}
                        onClick={() => verifyAf(item.id)}
                        className="px-4 py-2 min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
                      >
                        Vérifier
                      </button>
                    )}
                  </div>

                  {checked && (
                    <div
                      role="status"
                      className={`rounded-xl border px-3.5 py-2.5 text-base ${
                        exact
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      {exact ? (
                        <span className="font-semibold">
                          Bravo ! « {item.reponseCorrecte} » est exact.
                        </span>
                      ) : capOnly ? (
                        <span>
                          <strong>Presque !</strong> Attention à la minuscule :{' '}
                          <strong>« {item.reponseCorrecte} »</strong>.
                        </span>
                      ) : (
                        <span>
                          <strong>Réponse : « {item.reponseCorrecte} ».</strong>{' '}
                          {item.explication}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {afAllDone && (
            <ActivityEndScreen
              titre="Exercice 1 terminé !"
              scoreText={`${afScore} / ${EX_ACCORD_FEMININ.length} bonnes réponses`}
              etoiles={afScore >= 8 ? 3 : afScore >= 5 ? 2 : 1}
              pointsGagnes={afScore * 6}
              onRestart={() => {
                setAfInputs({});
                setAfChecked({});
              }}
              onNext={() => setActiveEx('origine')}
              nextLabel="Activité suivante : Ex. 2 Origine"
            />
          )}
        </div>
      )}

      {/* EX 2 : NATIONALITÉ SELON L'ORIGINE */}
      {activeEx === 'origine' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Exercice 2 : Trouve la nationalité selon l’origine
              </h2>
              <p className="text-base text-slate-600">
                Lis le prénom, la ville et le pays, puis écris la nationalité
                accordée (en minuscule).
              </p>
            </div>
            <AccentBar
              onPick={(ch) => {
                if (!focusedOrId || orChecked[focusedOrId]) return;
                setOrInputs((prev) => ({
                  ...prev,
                  [focusedOrId]: (prev[focusedOrId] || '') + ch,
                }));
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EX_ORIGINE.map((item) => {
              const val = orInputs[item.id] || '';
              const checked = Boolean(orChecked[item.id]);
              const clean = val.trim();
              const exact = clean === item.reponseCorrecte;
              const capOnly =
                !exact && clean.toLowerCase() === item.reponseCorrecte;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3"
                >
                  <div>
                    <p className="text-lg font-bold text-slate-900">
                      {item.personne}{' '}
                      <span className="font-normal text-slate-600">
                        ({item.villeEtPays})
                      </span>
                    </p>
                    <p className="text-base text-slate-700">
                      {item.pronom} est{' '}
                      <strong className="text-teal-700">___</strong>.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      aria-label={`Nationalité pour ${item.personne}`}
                      disabled={checked}
                      value={val}
                      onFocus={() => setFocusedOrId(item.id)}
                      onChange={(e) =>
                        setOrInputs((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && clean) verifyOr(item.id);
                      }}
                      placeholder="Écris la nationalité..."
                      className="flex-1 min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base font-semibold text-slate-900"
                    />
                    {!checked && (
                      <button
                        type="button"
                        disabled={!clean}
                        onClick={() => verifyOr(item.id)}
                        className="px-4 py-2 min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
                      >
                        Vérifier
                      </button>
                    )}
                  </div>

                  {checked && (
                    <div
                      role="status"
                      className={`rounded-xl border px-3.5 py-2.5 text-base space-y-2 ${
                        exact
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <p>
                        {exact ? (
                          <strong>
                            Bravo ! {item.pronom} est {item.reponseCorrecte}.
                          </strong>
                        ) : capOnly ? (
                          <span>
                            <strong>Presque !</strong> Utilise une minuscule :{' '}
                            <strong>{item.reponseCorrecte}</strong>.
                          </span>
                        ) : (
                          <span>
                            <strong>Réponse : {item.reponseCorrecte}.</strong>{' '}
                            {item.explication}
                          </span>
                        )}
                      </p>
                      <SpeakButton
                        text={`${item.pronom} est ${item.reponseCorrecte}.`}
                        label="Écouter"
                        compact
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {orAllDone && (
            <ActivityEndScreen
              titre="Exercice 2 terminé !"
              scoreText={`${orScore} / ${EX_ORIGINE.length} bonnes réponses`}
              etoiles={orScore >= 6 ? 3 : orScore >= 4 ? 2 : 1}
              pointsGagnes={orScore * 6}
              onRestart={() => {
                setOrInputs({});
                setOrChecked({});
              }}
              onNext={() => setActiveEx('intrus')}
              nextLabel="Activité suivante : Ex. 3 Intrus"
            />
          )}
        </div>
      )}

      {/* EX 3 : CHASSE À L'INTRUS */}
      {activeEx === 'intrus' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Exercice 3 : Chasse à l’intrus
            </h2>
            <p className="text-base text-slate-600">
              Dans chaque liste, clique sur le mot qui n’est pas à sa place.
            </p>
          </div>

          <div className="space-y-5">
            {EX_INTRUS.map((item, idx) => {
              const picked = intrusPicked[item.id];
              const isOk = picked === item.intrus;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-4"
                >
                  <p className="font-display text-lg font-bold text-slate-900">
                    Liste {idx + 1} : trouve l’intrus
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {item.mots.map((mot) => {
                      const isIntrus = mot === item.intrus;
                      const wasPicked = picked === mot;
                      let style =
                        'bg-white border-slate-300 text-slate-900 hover:border-teal-500 hover:bg-teal-50';
                      if (picked) {
                        if (isIntrus) {
                          style =
                            'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold';
                        } else if (wasPicked) {
                          style = 'bg-rose-100 border-rose-500 text-rose-950';
                        } else {
                          style = 'bg-white border-slate-200 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={mot}
                          type="button"
                          disabled={Boolean(picked)}
                          onClick={() => pickIntrus(item.id, mot)}
                          className={`min-h-[48px] px-4 py-2.5 rounded-xl border-2 text-lg font-semibold transition-colors cursor-pointer disabled:cursor-default inline-flex items-center gap-2 ${style}`}
                        >
                          <span>{mot}</span>
                          {picked && isIntrus && (
                            <CheckCircle2
                              className="h-5 w-5 text-emerald-700"
                              aria-hidden="true"
                            />
                          )}
                          {picked && wasPicked && !isIntrus && (
                            <XCircle
                              className="h-5 w-5 text-rose-700"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {picked && (
                    <div
                      role="status"
                      className={`rounded-xl border px-4 py-3 text-base ${
                        isOk
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <strong>
                        {isOk
                          ? 'Bravo !'
                          : `L’intrus était « ${item.intrus} ».`}
                      </strong>{' '}
                      {item.explication}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {intrusAllDone && (
            <ActivityEndScreen
              titre="Exercice 3 terminé !"
              scoreText={`${intrusScore} / ${EX_INTRUS.length} intrus trouvés`}
              etoiles={intrusScore >= 3 ? 3 : intrusScore >= 2 ? 2 : 1}
              pointsGagnes={intrusScore * 10}
              onRestart={() => setIntrusPicked({})}
              onNext={() => setActiveEx('devinettes')}
              nextLabel="Activité suivante : Ex. 4 Devinettes"
            />
          )}
        </div>
      )}

      {/* EX 4 : DEVINETTES */}
      {activeEx === 'devinettes' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Exercice 4 : Devinettes (métiers et nationalités)
            </h2>
            <p className="text-base text-slate-600">
              Lis chaque devinette et écris le mot qui convient (en minuscule).
            </p>
          </div>

          <div className="space-y-4">
            {EX_DEVINETTES.map((item, idx) => {
              const checked = Boolean(devChecked[item.id]);
              const v1 = (devIn1[item.id] || '').trim().toLowerCase();
              const v2 = (devIn2[item.id] || '').trim().toLowerCase();
              const ok =
                v1 === item.reponse1 &&
                (item.type === 'simple' || v2 === item.reponse2);

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
                >
                  <p className="text-lg font-bold text-slate-900">
                    {idx + 1}. {item.indice}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 text-lg font-semibold text-slate-800">
                    <span>{item.phraseDebut}</span>
                    <input
                      type="text"
                      aria-label={`Réponse 1 devinette ${idx + 1}`}
                      disabled={checked}
                      value={devIn1[item.id] || ''}
                      onChange={(e) =>
                        setDevIn1((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                      placeholder={
                        item.type === 'double' ? 'nationalité...' : 'métier...'
                      }
                      className="min-h-[46px] w-48 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base font-semibold text-slate-900"
                    />
                    {item.type === 'double' && (
                      <>
                        <span>et</span>
                        <input
                          type="text"
                          aria-label={`Réponse 2 devinette ${idx + 1}`}
                          disabled={checked}
                          value={devIn2[item.id] || ''}
                          onChange={(e) =>
                            setDevIn2((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }))
                          }
                          placeholder="profession..."
                          className="min-h-[46px] w-48 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base font-semibold text-slate-900"
                        />
                      </>
                    )}
                    <span>.</span>

                    {!checked && (
                      <button
                        type="button"
                        disabled={
                          !v1 || (item.type === 'double' && !v2)
                        }
                        onClick={() => verifyDev(item.id)}
                        className="px-4 py-2 min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
                      >
                        Vérifier
                      </button>
                    )}
                  </div>

                  {checked && (
                    <div
                      role="status"
                      className={`rounded-xl border px-4 py-3 text-base space-y-2 ${
                        ok
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <p>
                        {ok ? (
                          <strong>Bravo ! Bonne devinette !</strong>
                        ) : (
                          <span>
                            <strong>
                              Réponse :{' '}
                              {item.type === 'double'
                                ? `${item.reponse1} et ${item.reponse2}`
                                : item.reponse1}
                              .
                            </strong>{' '}
                            {item.explication}
                          </span>
                        )}
                      </p>
                      <SpeakButton
                        text={`${item.phraseDebut} ${
                          item.type === 'double'
                            ? `${item.reponse1} et ${item.reponse2}`
                            : item.reponse1
                        }.`}
                        label="Écouter"
                        compact
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {devAllDone && (
            <ActivityEndScreen
              titre="Exercice 4 terminé !"
              scoreText={`${devScore} / ${EX_DEVINETTES.length} devinettes réussies`}
              etoiles={devScore >= 4 ? 3 : devScore >= 2 ? 2 : 1}
              pointsGagnes={devScore * 10}
              onRestart={() => {
                setDevIn1({});
                setDevIn2({});
                setDevChecked({});
              }}
              onNext={() => setActiveEx('production')}
              nextLabel="Activité suivante : Ex. 5 Écrire"
            />
          )}
        </div>
      )}

      {/* EX 5 : PRODUCTION ÉCRITE GUIDÉE */}
      {activeEx === 'production' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Exercice 5 : Production écrite guidée
            </h2>
            <p className="text-base text-slate-600">
              Observe bien le modèle, puis présente les trois personnages.
            </p>
          </div>

          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 space-y-2">
            <p className="text-sm font-bold text-sky-900">Modèle à suivre :</p>
            <p className="text-lg sm:text-xl font-bold text-slate-900">
              « Sam habite à New York, aux États-Unis. Il est américain et il est
              étudiant. »
            </p>
            <SpeakButton
              text="Sam habite à New York, aux États-Unis. Il est américain et il est étudiant."
              label="Écouter le modèle"
              compact
            />
          </div>

          <div className="space-y-5">
            {EX_PRODUCTION_GUIDEE.map((item) => {
              const val = prodInputs[item.id] || '';
              const checked = Boolean(prodChecked[item.id]);
              const result = checked ? evaluateProd(item.id) : null;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
                >
                  <p className="font-display text-xl font-bold text-slate-900">
                    {item.personnage}{' '}
                    <span className="font-normal text-slate-600 text-lg">
                      ({item.ville}, {item.paysAvecArticle}, {item.profession})
                    </span>
                  </p>

                  <textarea
                    rows={2}
                    aria-label={`Phrase pour ${item.personnage}`}
                    disabled={checked}
                    value={val}
                    onChange={(e) =>
                      setProdInputs((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    placeholder={`${item.personnage} habite à ${item.ville}...`}
                    className="w-full p-3.5 rounded-xl border border-slate-300 bg-white text-lg text-slate-900"
                  />

                  {!checked ? (
                    <button
                      type="button"
                      disabled={!val.trim()}
                      onClick={() => verifyProd(item.id)}
                      className="px-5 py-2.5 min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
                    >
                      Comparer avec le corrigé
                    </button>
                  ) : (
                    <div
                      role="status"
                      className={`rounded-xl border p-4 space-y-2 ${
                        result?.ok
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <p className="font-bold text-lg">
                        {result?.ok
                          ? 'Bravo ! Ta phrase contient tous les bons accords !'
                          : `Voici le corrigé (vérifie : ${result?.missing.join(', ')}) :`}
                      </p>
                      <p className="text-lg font-semibold bg-white rounded-xl border border-slate-200 p-3 text-slate-900">
                        {item.phraseAttendue}
                      </p>
                      <SpeakButton
                        text={item.phraseAttendue}
                        label="Écouter le corrigé"
                        compact
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {prodAllDone && (
            <ActivityEndScreen
              titre="Exercice 5 terminé !"
              scoreText={`${prodScore} / ${EX_PRODUCTION_GUIDEE.length} présentations complètes`}
              etoiles={prodScore >= 3 ? 3 : prodScore >= 2 ? 2 : 1}
              pointsGagnes={40}
              onRestart={() => {
                setProdInputs({});
                setProdChecked({});
              }}
              onNext={() => setActiveEx('pluriel')}
              nextLabel="Activité suivante : Ex. 6 Pluriel"
            />
          )}
        </div>
      )}

      {/* EX 6 : LE PLURIEL (3 DÉFIS) */}
      {activeEx === 'pluriel' && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Exercice 6 : Le pluriel des nationalités
              </h2>
              <p className="text-base text-slate-600">
                Entraîne-toi avec trois activités différentes sur le pluriel.
              </p>
            </div>

            <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-100 border border-slate-200 gap-1">
              {[
                { id: 'transformer' as const, label: '1. Transformer' },
                { id: 'choix' as const, label: '2. Choisir' },
                { id: 'drag' as const, label: '3. Glisser-déposer' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPlurielSub(t.id)}
                  className={`px-3.5 py-2 min-h-[42px] rounded-lg text-base font-semibold cursor-pointer ${
                    plurielSub === t.id
                      ? 'bg-white text-teal-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* 6A : Transformer au pluriel */}
          {plurielSub === 'transformer' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EX_PLURIEL_TRANSFORMER.map((item) => {
                const val = ptInputs[item.id] || '';
                const checked = Boolean(ptChecked[item.id]);
                const ok =
                  val.trim().toLowerCase() === item.reponseCorrecte;

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3"
                  >
                    <p className="text-lg font-bold text-slate-900">
                      {item.singulier} <span aria-hidden="true">→</span> ...
                    </p>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        aria-label={`Pluriel de ${item.singulier}`}
                        disabled={checked}
                        value={val}
                        onChange={(e) =>
                          setPtInputs((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        placeholder="Écris au pluriel..."
                        className="flex-1 min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base font-semibold text-slate-900"
                      />
                      {!checked && (
                        <button
                          type="button"
                          disabled={!val.trim()}
                          onClick={() => {
                            const next = { ...ptChecked, [item.id]: true };
                            setPtChecked(next);
                            checkPluralComplete(next, pcPicked, dragChecked);
                          }}
                          className="px-4 py-2 min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
                        >
                          Vérifier
                        </button>
                      )}
                    </div>
                    {checked && (
                      <div
                        role="status"
                        className={`rounded-xl border px-3.5 py-2.5 text-base ${
                          ok
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-amber-50 border-amber-200 text-amber-950'
                        }`}
                      >
                        <strong>
                          {ok
                            ? 'Bravo !'
                            : `Réponse : « ${item.reponseCorrecte} ».`}
                        </strong>{' '}
                        {item.explication}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 6B : Choisir la bonne forme */}
          {plurielSub === 'choix' && (
            <div className="space-y-4">
              {EX_PLURIEL_CHOIX.map((item) => {
                const picked = pcPicked[item.id];
                const ok = picked === item.reponseCorrecte;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
                  >
                    <p className="text-lg font-bold text-slate-900">
                      {item.phraseDebut}{' '}
                      <span className="text-teal-700">___</span>{' '}
                      <span className="font-normal text-slate-600">
                        {item.indice}
                      </span>
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {item.options.map((opt) => {
                        const isThis = picked === opt;
                        const good = opt === item.reponseCorrecte;
                        let style =
                          'bg-white border-slate-300 text-slate-900 hover:border-teal-500';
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
                              const next = { ...pcPicked, [item.id]: opt };
                              setPcPicked(next);
                              if (opt !== item.reponseCorrecte && onRecordError) {
                                onRecordError({
                                  id: `gram-plur-choix-${item.id}`,
                                  section: 'Grammaire',
                                  question: `${item.phraseDebut} ___ ${item.indice}`,
                                  reponseCorrecte: item.reponseCorrecte,
                                  explication: item.explication,
                                  options: item.options,
                                });
                              }
                              checkPluralComplete(ptChecked, next, dragChecked);
                            }}
                            className={`min-h-[46px] px-3 py-2 rounded-xl border-2 text-base font-semibold cursor-pointer disabled:cursor-default ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <p
                        role="status"
                        className={`text-base font-medium ${
                          ok ? 'text-emerald-800' : 'text-amber-900'
                        }`}
                      >
                        <strong>
                          {ok
                            ? 'Bravo !'
                            : `Réponse : « ${item.reponseCorrecte} ».`}
                        </strong>{' '}
                        {item.explication}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 6C : Glisser-déposer des terminaisons */}
          {plurielSub === 'drag' && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4 space-y-3">
                <p className="text-base font-semibold text-indigo-950">
                  Glisse une terminaison dans chaque case (ou clique sur une
                  étiquette puis sur la case) :
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {EX_PLURIEL_DRAG_TILES.map((tile) => {
                    const selected = dragSelectedTile === tile;
                    return (
                      <button
                        key={tile}
                        type="button"
                        draggable={!dragChecked}
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', tile);
                          setDragSelectedTile(tile);
                        }}
                        onClick={() =>
                          setDragSelectedTile((prev) =>
                            prev === tile ? null : tile
                          )
                        }
                        className={`min-h-[46px] px-4 py-2 rounded-xl border-2 font-display text-lg font-bold cursor-grab active:cursor-grabbing transition-colors ${
                          selected
                            ? 'bg-indigo-600 border-indigo-600 text-white'
                            : 'bg-white border-indigo-300 text-indigo-900 hover:bg-indigo-100'
                        }`}
                      >
                        {tile}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                {EX_PLURIEL_DRAG.map((item) => {
                  const placed = dragDropped[item.id];
                  const ok = placed === item.terminaisonAttendue;

                  return (
                    <div
                      key={item.id}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (dragChecked) return;
                        const tile =
                          e.dataTransfer.getData('text/plain') ||
                          dragSelectedTile;
                        if (!tile) return;
                        setDragDropped((prev) => ({
                          ...prev,
                          [item.id]: tile,
                        }));
                        setDragSelectedTile(null);
                      }}
                      className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-lg font-bold text-slate-900">
                          {item.debutMot}
                          <button
                            type="button"
                            disabled={dragChecked}
                            onClick={() => {
                              if (dragSelectedTile) {
                                setDragDropped((prev) => ({
                                  ...prev,
                                  [item.id]: dragSelectedTile,
                                }));
                                setDragSelectedTile(null);
                              }
                            }}
                            className={`ml-1.5 inline-flex items-center justify-center min-w-[100px] min-h-[40px] px-3 rounded-xl border-2 border-dashed font-display text-base font-bold align-middle cursor-pointer ${
                              dragChecked
                                ? ok
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 border-solid'
                                  : 'bg-rose-50 border-rose-500 text-rose-900 border-solid'
                                : placed
                                ? 'bg-indigo-50 border-indigo-400 text-indigo-900 border-solid'
                                : 'bg-white border-slate-400 text-slate-500'
                            }`}
                          >
                            {placed || 'Déposer ici'}
                          </button>
                        </p>
                        <p className="text-sm text-slate-600 mt-1">
                          {item.contexte}
                        </p>
                        {dragChecked && !ok && (
                          <p className="text-sm font-semibold text-amber-900 mt-1">
                            Bonne terminaison : {item.terminaisonAttendue} —{' '}
                            {item.explication}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {!dragChecked ? (
                  <button
                    type="button"
                    disabled={EX_PLURIEL_DRAG.some((x) => !dragDropped[x.id])}
                    onClick={() => {
                      setDragChecked(true);
                      checkPluralComplete(ptChecked, pcPicked, true);
                    }}
                    className="px-5 py-3 min-h-[48px] rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white font-semibold text-base cursor-pointer disabled:cursor-not-allowed"
                  >
                    Vérifier les terminaisons
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setDragDropped({});
                      setDragChecked(false);
                      setDragSelectedTile(null);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base cursor-pointer"
                  >
                    <RotateCcw className="h-5 w-5" aria-hidden="true" />
                    <span>Recommencer</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {plurielAllDone && (
            <ActivityEndScreen
              titre="Exercice 6 sur le pluriel terminé !"
              scoreText="Les 3 défis du pluriel sont terminés"
              etoiles={3}
              pointsGagnes={45}
              onRestart={() => {
                setPtInputs({});
                setPtChecked({});
                setPcPicked({});
                setDragDropped({});
                setDragChecked(false);
                setDragSelectedTile(null);
                setPlurielSub('transformer');
              }}
              onNext={onOpenIdentite}
              nextLabel="Activité suivante : Mon identité"
            />
          )}
        </div>
      )}
    </div>
  );
}
