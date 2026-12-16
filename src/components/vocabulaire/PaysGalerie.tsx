import { useMemo, useState } from 'react';
import { CheckCircle2, Search, Volume2 } from 'lucide-react';
import { Continent, PAYS, PaysItem } from '../../data/pays';
import { speakFrench } from '../../utils/speech';

interface PaysGalerieProps {
  paysEcoutes: string[];
  onListenPays: (paysId: string) => void;
}

const CONTINENTS: ('Tous' | Continent)[] = [
  'Tous',
  'Europe',
  'Afrique',
  'Amériques',
  'Asie',
  'Océanie',
];

function WordAudioButton({
  text,
  prefix,
  onListen,
}: {
  text: string;
  prefix: string;
  onListen: () => void;
}) {
  const [active, setActive] = useState(false);

  const handleSpeak = () => {
    setActive(true);
    onListen();
    speakFrench(text, () => setActive(false));
  };

  return (
    <button
      type="button"
      onClick={handleSpeak}
      aria-label={`Écouter ${prefix} : ${text}`}
      className={`inline-flex items-center justify-between gap-2 w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border text-left transition-colors cursor-pointer ${
        active
          ? 'bg-indigo-600 text-white border-indigo-600'
          : 'bg-slate-50 hover:bg-indigo-50 text-slate-900 border-slate-200 hover:border-indigo-300'
      }`}
    >
      <span className="truncate text-base sm:text-lg">
        <span
          className={`text-sm mr-2 ${
            active ? 'text-indigo-100' : 'text-slate-500'
          }`}
        >
          {prefix}
        </span>
        <strong className="font-semibold">{text}</strong>
      </span>
      <Volume2
        className={`h-5 w-5 shrink-0 ${
          active ? 'text-white' : 'text-indigo-600'
        }`}
        aria-hidden="true"
      />
    </button>
  );
}

export function PaysGalerie({ paysEcoutes, onListenPays }: PaysGalerieProps) {
  const [query, setQuery] = useState('');
  const [continent, setContinent] = useState<'Tous' | Continent>('Tous');

  const filteredPays = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PAYS.filter((p) => {
      if (continent !== 'Tous' && p.continent !== continent) return false;
      if (!q) return true;
      return (
        p.nomComplet.toLowerCase().includes(q) ||
        p.masculin.toLowerCase().includes(q) ||
        p.feminin.toLowerCase().includes(q)
      );
    });
  }, [query, continent]);

  const exploredCount = paysEcoutes.length;
  const objective = 10;

  return (
    <div className="space-y-6">
      {/* Header + exploration tracker */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Galerie des pays et des nationalités
          </h2>
          <p className="mt-1 text-base text-slate-600">
            Clique sur un mot pour l’écouter. Les adjectifs s’écrivent en
            minuscules.
          </p>
        </div>

        <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-4 py-3 shrink-0">
          <p className="text-base font-semibold text-indigo-900 tabular-nums flex items-center gap-2">
            {exploredCount >= objective && (
              <CheckCircle2
                className="h-5 w-5 text-emerald-600 shrink-0"
                aria-hidden="true"
              />
            )}
            <span>
              Pays écoutés : {exploredCount} / {PAYS.length}
            </span>
          </p>
          <p className="text-sm text-indigo-700 mt-0.5">
            {exploredCount >= objective
              ? 'Badge « Explorateur du monde » débloqué !'
              : `Écoute ${objective - exploredCount} pays de plus pour le badge.`}
          </p>
        </div>
      </div>

      {/* Search & Continent filter */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="h-5 w-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="pays-search" className="sr-only">
            Rechercher un pays ou une nationalité
          </label>
          <input
            id="pays-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Chercher un pays ou une nationalité..."
            className="w-full min-h-[48px] pl-11 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-base text-slate-900 placeholder:text-slate-400 focus:border-indigo-500"
          />
        </div>

        <div
          role="group"
          aria-label="Filtrer par continent"
          className="flex flex-wrap items-center gap-2"
        >
          {CONTINENTS.map((c) => {
            const active = continent === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setContinent(c)}
                className={`px-4 py-2 min-h-[44px] rounded-xl text-base font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <p className="text-base text-slate-600 tabular-nums">
        {filteredPays.length} pays affiché{filteredPays.length > 1 ? 's' : ''}
      </p>

      {/* Country grid */}
      {filteredPays.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center">
          <p className="text-lg font-semibold text-slate-800">
            Aucun pays trouvé pour « {query} ».
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setContinent('Tous');
            }}
            className="mt-4 px-5 py-2.5 min-h-[44px] rounded-xl bg-indigo-600 text-white font-semibold text-base cursor-pointer hover:bg-indigo-700"
          >
            Tout afficher
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPays.map((pays: PaysItem) => {
            const listened = paysEcoutes.includes(pays.id);
            return (
              <article
                key={pays.id}
                className={`rounded-2xl bg-white border p-5 flex flex-col gap-3.5 transition-colors ${
                  listened ? 'border-emerald-300' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="text-4xl leading-none shrink-0"
                      role="img"
                      aria-label={`Drapeau : ${pays.nom}`}
                    >
                      {pays.drapeau}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold text-slate-900 truncate">
                        {pays.nomComplet}
                      </h3>
                      <p className="text-sm text-slate-500">{pays.continent}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onListenPays(pays.id);
                      speakFrench(pays.nomComplet);
                    }}
                    aria-label={`Écouter le pays : ${pays.nomComplet}`}
                    className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 cursor-pointer shrink-0"
                    title={`Écouter ${pays.nomComplet}`}
                  >
                    <Volume2 className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="space-y-2 pt-1">
                  <WordAudioButton
                    prefix="Masculin :"
                    text={pays.masculin}
                    onListen={() => onListenPays(pays.id)}
                  />
                  <WordAudioButton
                    prefix="Féminin :"
                    text={pays.feminin}
                    onListen={() => onListenPays(pays.id)}
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
