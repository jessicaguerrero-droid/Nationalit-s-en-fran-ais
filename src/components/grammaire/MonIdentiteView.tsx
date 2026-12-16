import { useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, UserCheck } from 'lucide-react';
import { PAYS, PROFESSIONS } from '../../data/pays';
import { PERSONNAGES_IDENTITE } from '../../data/exercices';
import { ActivityEndScreen } from '../ActivityEndScreen';
import { SpeakButton } from '../SpeakButton';

interface MonIdentiteViewProps {
  onComplete: (etoiles: number, points: number) => void;
  onNextSection?: () => void;
}

function getPrepositionForPays(nomComplet: string): {
  prep: 'en' | 'au' | 'aux';
  texte: string;
  regle: string;
} {
  if (nomComplet.startsWith('les ')) {
    return {
      prep: 'aux',
      texte: `aux ${nomComplet.slice(4)}`,
      regle: 'pays au pluriel (les) → aux',
    };
  }
  if (nomComplet.startsWith("l'")) {
    return {
      prep: 'en',
      texte: `en ${nomComplet.slice(2)}`,
      regle: "pays commençant par une voyelle (l') → en",
    };
  }
  if (nomComplet.startsWith('la ')) {
    return {
      prep: 'en',
      texte: `en ${nomComplet.slice(3)}`,
      regle: 'pays féminin (la) → en',
    };
  }
  // nomComplet starts with 'le '
  return {
    prep: 'au',
    texte: `au ${nomComplet.slice(3)}`,
    regle: 'pays masculin (le) → au',
  };
}

export function MonIdentiteView({
  onComplete,
  onNextSection,
}: MonIdentiteViewProps) {
  const [persId, setPersId] = useState(PERSONNAGES_IDENTITE[0].id);
  const [customPrenom, setCustomPrenom] = useState('');
  const [customGenre, setCustomGenre] = useState<'masculin' | 'féminin'>(
    'féminin'
  );
  const [paysId, setPaysId] = useState('france');
  const [profId, setProfId] = useState('etudiant');
  const [savedToast, setSavedToast] = useState(false);

  const selectedPers =
    PERSONNAGES_IDENTITE.find((p) => p.id === persId) || PERSONNAGES_IDENTITE[0];
  const useCustom = customPrenom.trim().length > 0;
  const prenom = useCustom ? customPrenom.trim() : selectedPers.nom;
  const genre = useCustom ? customGenre : selectedPers.genre;
  const pronom = genre === 'féminin' ? 'Elle' : 'Il';
  const pronomLower = genre === 'féminin' ? 'elle' : 'il';

  const pays = PAYS.find((p) => p.id === paysId) || PAYS[0];
  const profession =
    PROFESSIONS.find((pr) => pr.id === profId) || PROFESSIONS[0];

  const natAccordee = genre === 'féminin' ? pays.feminin : pays.masculin;
  const profAccordee =
    genre === 'féminin' ? profession.feminin : profession.masculin;

  const prepInfo = useMemo(
    () => getPrepositionForPays(pays.nomComplet),
    [pays.nomComplet]
  );

  const phraseComplete = `${prenom} habite ${prepInfo.texte}. ${pronom} est ${natAccordee} et ${pronomLower} est ${profAccordee}.`;
  const firstLetter = prenom.charAt(0).toLowerCase();
  const jeHabite = ['a', 'e', 'i', 'o', 'u', 'y', 'é', 'è', 'h'].includes(
    firstLetter
  )
    ? "J'habite"
    : "J'habite";
  const phraseJe = `Je m'appelle ${prenom}. ${jeHabite} ${prepInfo.texte}. Je suis ${natAccordee} et je suis ${profAccordee}.`;

  const handleValidate = () => {
    setSavedToast(true);
    onComplete(3, 25);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-6">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Atelier « Mon identité »
        </h2>
        <p className="mt-1 text-base text-slate-600">
          Choisis un personnage (ou écris ton prénom), un pays et une
          profession. Le site fait tous les accords automatiquement !
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column : Selectors */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Personnage */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
            <h3 className="font-display text-xl font-bold text-slate-900">
              1. Choisis un personnage ou écris un prénom
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {PERSONNAGES_IDENTITE.map((p) => {
                const active = !useCustom && persId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setCustomPrenom('');
                      setPersId(p.id);
                      setSavedToast(false);
                    }}
                    className={`min-h-[48px] px-3.5 py-2.5 rounded-xl border-2 text-base font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-teal-700 border-teal-700 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-900 hover:border-teal-400'
                    }`}
                  >
                    {p.nom} ({p.pronom.toLowerCase()})
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
              <div>
                <label
                  htmlFor="custom-prenom"
                  className="block text-sm font-semibold text-slate-600 mb-1"
                >
                  Ou écris ton prénom :
                </label>
                <input
                  id="custom-prenom"
                  type="text"
                  value={customPrenom}
                  onChange={(e) => {
                    setCustomPrenom(e.target.value);
                    setSavedToast(false);
                  }}
                  placeholder="Ex. : Camille"
                  className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-slate-300 text-base text-slate-900"
                />
              </div>

              {useCustom && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCustomGenre('féminin')}
                    className={`flex-1 min-h-[46px] rounded-xl border-2 font-semibold text-base cursor-pointer ${
                      customGenre === 'féminin'
                        ? 'bg-teal-700 border-teal-700 text-white'
                        : 'bg-white border-slate-300 text-slate-800'
                    }`}
                  >
                    Elle (féminin)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomGenre('masculin')}
                    className={`flex-1 min-h-[46px] rounded-xl border-2 font-semibold text-base cursor-pointer ${
                      customGenre === 'masculin'
                        ? 'bg-teal-700 border-teal-700 text-white'
                        : 'bg-white border-slate-300 text-slate-800'
                    }`}
                  >
                    Il (masculin)
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 2. Pays & 3. Profession */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
              <label
                htmlFor="select-pays"
                className="font-display text-xl font-bold text-slate-900 block"
              >
                2. Choisis un pays
              </label>
              <select
                id="select-pays"
                value={paysId}
                onChange={(e) => {
                  setPaysId(e.target.value);
                  setSavedToast(false);
                }}
                className="w-full min-h-[50px] px-3.5 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-lg font-semibold text-slate-900"
              >
                {PAYS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.drapeau} {p.nomComplet}
                  </option>
                ))}
              </select>
              <p className="text-sm text-slate-600">
                Préposition : <strong>{prepInfo.texte}</strong> (
                {prepInfo.regle})
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
              <label
                htmlFor="select-prof"
                className="font-display text-xl font-bold text-slate-900 block"
              >
                3. Choisis une profession
              </label>
              <select
                id="select-prof"
                value={profId}
                onChange={(e) => {
                  setProfId(e.target.value);
                  setSavedToast(false);
                }}
                className="w-full min-h-[50px] px-3.5 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-lg font-semibold text-slate-900"
              >
                {PROFESSIONS.map((pr) => (
                  <option key={pr.id} value={pr.id}>
                    {pr.icone}{' '}
                    {genre === 'féminin' ? pr.feminin : pr.masculin}
                  </option>
                ))}
              </select>
              <p className="text-sm text-slate-600">{profession.definition}</p>
            </div>
          </div>
        </div>

        {/* Right column : Live generated card */}
        <div className="lg:col-span-5 rounded-3xl bg-teal-50 border-2 border-teal-300 p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-display text-xl font-bold text-teal-950">
              <UserCheck className="h-6 w-6 text-teal-700" aria-hidden="true" />
              <span>Ta phrase complète</span>
            </span>
            <span className="text-4xl leading-none" aria-hidden="true">
              {pays.drapeau} {profession.icone}
            </span>
          </div>

          <div className="rounded-2xl bg-white border border-teal-200 p-5 space-y-3">
            <p className="text-xl font-bold text-slate-900 leading-relaxed">
              {prenom} habite{' '}
              <span className="text-sky-700 underline decoration-sky-300 decoration-2 underline-offset-4">
                {prepInfo.texte}
              </span>
              . {pronom} est{' '}
              <span className="text-indigo-700 underline decoration-indigo-300 decoration-2 underline-offset-4">
                {natAccordee}
              </span>{' '}
              et {pronomLower} est{' '}
              <span className="text-teal-700 underline decoration-teal-300 decoration-2 underline-offset-4">
                {profAccordee}
              </span>
              .
            </p>
            <p className="text-base text-slate-600 border-t border-slate-100 pt-3">
              À la 1<sup>re</sup> personne : « {phraseJe} »
            </p>
          </div>

          <ul className="space-y-1.5 text-base text-teal-950">
            <li>
              • Préposition : <strong>{prepInfo.texte}</strong> ({prepInfo.regle})
            </li>
            <li>
              • Nationalité ({genre}) : <strong>{natAccordee}</strong> (en
              minuscule)
            </li>
            <li>
              • Profession ({genre}) : <strong>{profAccordee}</strong>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <SpeakButton
              text={phraseComplete}
              label="Écouter la phrase"
            />
            <button
              type="button"
              onClick={handleValidate}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-base cursor-pointer"
            >
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <span>Valider mon identité</span>
            </button>
          </div>

          {savedToast && (
            <div
              role="status"
              className="rounded-xl bg-emerald-100 border border-emerald-300 px-4 py-3 text-base font-semibold text-emerald-950 flex items-center gap-2"
            >
              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>Bravo ! Ton identité est enregistrée (+3 ★).</span>
            </div>
          )}
        </div>
      </div>

      {savedToast && (
        <ActivityEndScreen
          titre="Identité validée !"
          scoreText={`${prenom} · ${natAccordee} · ${profAccordee}`}
          etoiles={3}
          pointsGagnes={25}
          message="Bravo ! Tous tes accords et ta préposition sont corrects."
          onRestart={() => setSavedToast(false)}
          onNext={onNextSection}
          nextLabel="Section suivante : Compréhension écrite"
        />
      )}
    </div>
  );
}
