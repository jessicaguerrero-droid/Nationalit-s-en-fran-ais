import { useState } from 'react';
import { Menu, Star, X } from 'lucide-react';

export type SectionId =
  | 'accueil'
  | 'vocabulaire'
  | 'grammaire'
  | 'ecrite'
  | 'orale'
  | 'carnet';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  points: number;
  etoiles: number;
  onOpenBadges: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'vocabulaire', label: 'Vocabulaire' },
  { id: 'grammaire', label: 'Grammaire' },
  { id: 'ecrite', label: 'Compréhension écrite' },
  { id: 'orale', label: 'Compréhension orale' },
  { id: 'carnet', label: 'Mon carnet' },
];

export function Navbar({
  activeSection,
  onNavigate,
  points,
  etoiles,
  onOpenBadges,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (section: SectionId) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 xl:gap-6">
        {/* Zone 1 : Brand title (one line) */}
        <button
          type="button"
          onClick={() => handleSelect('accueil')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 hover:text-indigo-600 transition-colors cursor-pointer whitespace-nowrap shrink-0 text-left"
        >
          Les nationalités en français
        </button>

        {/* Zone 2 : 5 concise section links */}
        <nav
          aria-label="Navigation principale"
          className="hidden xl:flex items-center gap-4 2xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 text-base font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'text-indigo-700 border-indigo-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3 : 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBadges}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 font-semibold text-base transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
          >
            <Star
              className="h-5 w-5 text-amber-500 fill-amber-400 shrink-0"
              aria-hidden="true"
            />
            <span>
              {etoiles} · {points} pts
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="xl:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menu mobile"
          className="xl:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-2"
        >
          <button
            type="button"
            onClick={() => handleSelect('accueil')}
            className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-base cursor-pointer ${
              activeSection === 'accueil'
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Accueil
          </button>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-base cursor-pointer ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
