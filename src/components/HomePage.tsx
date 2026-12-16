import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  FileText,
  Globe2,
  Headphones,
  Lock,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  BadgeInfo,
  computeGlobalPercent,
  countCompletedIn,
  ECRITE_ACTIVITES,
  GRAMMAIRE_ACTIVITES,
  ORALE_ACTIVITES,
  ProgressionState,
  TOTAL_ACTIVITES_ECRITE,
  TOTAL_ACTIVITES_GLOBAL,
  TOTAL_ACTIVITES_GRAMMAIRE,
  TOTAL_ACTIVITES_ORALE,
  TOTAL_ACTIVITES_VOCABULAIRE,
  VOCABULAIRE_ACTIVITES,
} from '../utils/storage';
import { SectionId } from './Navbar';
import { SpeakButton } from './SpeakButton';

interface HomePageProps {
  progression: ProgressionState;
  badges: BadgeInfo[];
  onNavigate: (section: SectionId) => void;
  onOpenBadges: () => void;
}

export function HomePage({
  progression,
  badges,
  onNavigate,
  onOpenBadges,
}: HomePageProps) {
  const globalPercent = computeGlobalPercent(progression);
  const vocabDone = countCompletedIn(progression, VOCABULAIRE_ACTIVITES);
  const gramDone = countCompletedIn(progression, GRAMMAIRE_ACTIVITES);
  const ecriteDone = countCompletedIn(progression, ECRITE_ACTIVITES);
  const oraleDone = countCompletedIn(progression, ORALE_ACTIVITES);
  const completedCount = vocabDone + gramDone + ecriteDone + oraleDone;
  const unlockedBadges = badges.filter((b) => b.debloque);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Hero banner */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-base font-semibold text-indigo-700">
              Français langue étrangère · Niveau A1.2
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
              Apprends les nationalités en français
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
              Découvre les pays du monde, écoute la prononciation et entraîne-toi
              avec des cartes et des jeux.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('vocabulaire')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[52px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-lg transition-colors cursor-pointer"
              >
                <span>Commencer le vocabulaire</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenBadges}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[52px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-lg transition-colors cursor-pointer"
              >
                <Award className="h-5 w-5 text-amber-500" aria-hidden="true" />
                <span>Voir mes badges</span>
              </button>
            </div>
          </div>

          {/* Spelling golden rule card */}
          <div className="lg:col-span-5 rounded-2xl bg-sky-50 border border-sky-200 p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-sky-900 font-display text-xl font-bold">
              <Sparkles className="h-6 w-6 text-sky-600 shrink-0" aria-hidden="true" />
              <h2>Règle d’orthographe</h2>
            </div>
            <p className="text-base sm:text-lg text-slate-800">
              L’adjectif de nationalité s’écrit toujours avec une{' '}
              <strong className="text-sky-900 underline decoration-sky-400 decoration-2 underline-offset-4">
                minuscule
              </strong>
              .
            </p>
            <div className="rounded-xl bg-white border border-sky-200 p-4 space-y-2">
              <p className="text-lg text-slate-900">
                Exemple : « Elle est <strong className="text-indigo-700">espagnole</strong>. »
              </p>
              <p className="text-base text-slate-600">
                (Le nom d’habitant prend une majuscule : « une Espagnole ».)
              </p>
              <div className="pt-1">
                <SpeakButton
                  text="Elle est espagnole."
                  label="Écouter l’exemple"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global progress + Stars + Badges strip */}
      <section
        aria-label="Ta progression globale"
        className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Ta progression globale
              </h2>
              <span className="font-display text-lg font-bold text-indigo-700 tabular-nums">
                {globalPercent} % ({completedCount}/{TOTAL_ACTIVITES_GLOBAL} activités)
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={globalPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Barre de progression globale"
              className="h-4 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200"
            >
              <div
                className="h-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${Math.max(globalPercent, 4)}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 shrink-0">
            <div className="flex items-center gap-2 text-lg font-semibold text-slate-800 tabular-nums">
              <Star
                className="h-6 w-6 text-amber-500 fill-amber-400"
                aria-hidden="true"
              />
              <span>{progression.etoiles} étoiles</span>
            </div>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <div className="text-lg font-semibold text-indigo-700 tabular-nums">
              {progression.points} points
            </div>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={onOpenBadges}
              className="text-lg font-semibold text-emerald-700 hover:underline cursor-pointer tabular-nums"
            >
              {unlockedBadges.length}/{badges.length} badges
            </button>
          </div>
        </div>

        {/* Mon carnet / Mode révision bar */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-base text-slate-700 tabular-nums">
            <strong>Mon carnet :</strong> {progression.erreursARevoir.length}{' '}
            erreur{progression.erreursARevoir.length > 1 ? 's' : ''} à réviser ·{' '}
            {progression.flashcardsARevoir.length} mot
            {progression.flashcardsARevoir.length > 1 ? 's' : ''} à revoir ·{' '}
            {completedCount} activité{completedCount > 1 ? 's' : ''} réussie
            {completedCount > 1 ? 's' : ''}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('carnet')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[46px] rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-900 font-semibold text-base cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookMarked className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            <span>Ouvrir Mon carnet</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 4 Big Section Cards */}
      <section aria-label="Les 4 sections du cours" className="space-y-5">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Choisis une section
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Vocabulaire (Available) */}
          <button
            type="button"
            onClick={() => onNavigate('vocabulaire')}
            className="group text-left rounded-3xl bg-white border-2 border-indigo-200 hover:border-indigo-500 p-7 sm:p-8 transition-all cursor-pointer flex flex-col justify-between gap-6 shadow-xs hover:shadow-md"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="h-14 w-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <Globe2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <span className="text-base font-semibold text-emerald-700 tabular-nums">
                  Disponible · {vocabDone}/{TOTAL_ACTIVITES_VOCABULAIRE} activités
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                  Vocabulaire
                </h3>
                <p className="mt-2 text-lg text-slate-600">
                  Explore 47 pays, joue avec les cartes mémoire, teste-toi avec 4
                  jeux et découvre 13 professions.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-lg font-bold text-indigo-700">
              <span>Ouvrir la section</span>
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* 2. Grammaire (Available) */}
          <button
            type="button"
            onClick={() => onNavigate('grammaire')}
            className="group text-left rounded-3xl bg-white border-2 border-teal-200 hover:border-teal-500 p-7 sm:p-8 transition-all cursor-pointer flex flex-col justify-between gap-6 shadow-xs hover:shadow-md"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="h-14 w-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                  <BookOpen className="h-8 w-8" aria-hidden="true" />
                </div>
                <span className="text-base font-semibold text-emerald-700 tabular-nums">
                  Disponible · {gramDone}/{TOTAL_ACTIVITES_GRAMMAIRE} activités
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                  Grammaire
                </h3>
                <p className="mt-2 text-lg text-slate-600">
                  8 leçons illustrées, tableaux interactifs, 6 séries d’exercices
                  sur le féminin, le pluriel, les prépositions et « Mon identité ».
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-lg font-bold text-teal-800">
              <span>Ouvrir la section</span>
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* 3. Compréhension écrite (Available) */}
          <button
            type="button"
            onClick={() => onNavigate('ecrite')}
            className="group text-left rounded-3xl bg-white border-2 border-amber-200 hover:border-amber-500 p-7 sm:p-8 transition-all cursor-pointer flex flex-col justify-between gap-6 shadow-xs hover:shadow-md"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="h-14 w-14 rounded-2xl bg-amber-600 text-white flex items-center justify-center shrink-0">
                  <FileText className="h-8 w-8" aria-hidden="true" />
                </div>
                <span className="text-base font-semibold text-emerald-700 tabular-nums">
                  Disponible · {ecriteDone}/{TOTAL_ACTIVITES_ECRITE} textes
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-amber-800 transition-colors">
                  Compréhension écrite
                </h3>
                <p className="mt-2 text-lg text-slate-600">
                  Le dossier sur la Guadeloupe et 6 textes courts avec lecture
                  vocale, glossaire cliquable et repérage des nationalités.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-lg font-bold text-amber-800">
              <span>Ouvrir la section</span>
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* 4. Compréhension orale (Available) */}
          <button
            type="button"
            onClick={() => onNavigate('orale')}
            className="group text-left rounded-3xl bg-white border-2 border-rose-200 hover:border-rose-500 p-7 sm:p-8 transition-all cursor-pointer flex flex-col justify-between gap-6 shadow-xs hover:shadow-md"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="h-14 w-14 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                  <Headphones className="h-8 w-8" aria-hidden="true" />
                </div>
                <span className="text-base font-semibold text-emerald-700 tabular-nums">
                  Disponible · {oraleDone}/{TOTAL_ACTIVITES_ORALE} activités
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-rose-700 transition-colors">
                  Compréhension orale
                </h3>
                <p className="mt-2 text-lg text-slate-600">
                  La vidéo de Karan en 4 étapes (avec tableau, quiz et production)
                  et 6 activités audio avec vitesse normale ou lente.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-lg font-bold text-rose-700">
              <span>Ouvrir la section</span>
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>
      </section>

      {/* Visible Badges Showcase on Home Page */}
      <section
        aria-label="Tes badges"
        className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <Award className="h-6 w-6 text-amber-500" aria-hidden="true" />
              <span>
                Tes badges ({unlockedBadges.length} / {badges.length})
              </span>
            </h2>
            <p className="text-base text-slate-600">
              Termine des activités pour débloquer tous les badges du cours.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBadges}
            className="text-base font-semibold text-indigo-700 hover:underline cursor-pointer"
          >
            Voir le détail
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl border p-4 flex flex-col justify-between gap-2.5 ${
                badge.debloque
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-slate-50 border-slate-200 opacity-85'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-3xl leading-none shrink-0" aria-hidden="true">
                  {badge.icone}
                </span>
                <p className="font-display font-bold text-base text-slate-900 leading-snug">
                  {badge.titre}
                </p>
              </div>
              <p
                className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                  badge.debloque ? 'text-emerald-800' : 'text-slate-500'
                }`}
              >
                {badge.debloque ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Débloqué</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>À débloquer</span>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
