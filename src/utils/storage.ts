/**
 * Gestion de la progression dans localStorage (toujours protégée par try/catch)
 * Aucune donnée personnelle n'est collectée.
 */

export type ActiviteId =
  | 'galerie'
  | 'flashcards'
  | 'association'
  | 'memory'
  | 'quiz'
  | 'ecriture'
  | 'professions'
  | 'gram_lecons'
  | 'gram_tableau'
  | 'gram_feminin'
  | 'gram_origine'
  | 'gram_intrus'
  | 'gram_devinettes'
  | 'gram_production'
  | 'gram_pluriel'
  | 'gram_identite'
  | 'ecrite_guadeloupe'
  | 'ecrite_t1'
  | 'ecrite_t2'
  | 'ecrite_t3'
  | 'ecrite_t4'
  | 'ecrite_t5'
  | 'ecrite_t6'
  | 'orale_video'
  | 'orale_act1'
  | 'orale_act2'
  | 'orale_act3'
  | 'orale_act4'
  | 'orale_act5'
  | 'orale_act6';

export type SectionLabel =
  | 'Vocabulaire'
  | 'Grammaire'
  | 'Compréhension écrite'
  | 'Compréhension orale';

export interface ErreurItem {
  id: string;
  section: SectionLabel;
  question: string;
  reponseCorrecte: string;
  explication: string;
  options?: string[];
  audioText?: string;
}

export interface ProgressionState {
  points: number;
  etoiles: number;
  activitesTerminees: Partial<Record<ActiviteId, number>>;
  paysEcoutes: string[];
  flashcardsMaitrisees: string[];
  flashcardsARevoir: string[];
  professionsEcoutees: string[];
  leconsGrammaireVues: string[];
  erreursARevoir: ErreurItem[];
}

export interface BadgeInfo {
  id: string;
  titre: string;
  description: string;
  icone: string;
  debloque: boolean;
}

export const ACTIVITES_META: Record<
  ActiviteId,
  { titre: string; section: SectionLabel; route: 'vocabulaire' | 'grammaire' | 'ecrite' | 'orale' }
> = {
  galerie: { titre: 'Galerie des pays (10+ pays écoutés)', section: 'Vocabulaire', route: 'vocabulaire' },
  flashcards: { titre: 'Cartes mémoire (8+ cartes)', section: 'Vocabulaire', route: 'vocabulaire' },
  association: { titre: 'Jeu : Associer pays et nationalité', section: 'Vocabulaire', route: 'vocabulaire' },
  memory: { titre: 'Jeu de mémory', section: 'Vocabulaire', route: 'vocabulaire' },
  quiz: { titre: 'Quiz de vocabulaire', section: 'Vocabulaire', route: 'vocabulaire' },
  ecriture: { titre: 'Écrire la nationalité', section: 'Vocabulaire', route: 'vocabulaire' },
  professions: { titre: 'Quiz des professions', section: 'Vocabulaire', route: 'vocabulaire' },
  gram_lecons: { titre: 'Les 8 leçons de grammaire', section: 'Grammaire', route: 'grammaire' },
  gram_tableau: { titre: 'Tableau de synthèse des terminaisons', section: 'Grammaire', route: 'grammaire' },
  gram_feminin: { titre: 'Exercice 1 : Accord au féminin', section: 'Grammaire', route: 'grammaire' },
  gram_origine: { titre: 'Exercice 2 : Nationalité selon l’origine', section: 'Grammaire', route: 'grammaire' },
  gram_intrus: { titre: 'Exercice 3 : Chasse à l’intrus', section: 'Grammaire', route: 'grammaire' },
  gram_devinettes: { titre: 'Exercice 4 : Devinettes', section: 'Grammaire', route: 'grammaire' },
  gram_production: { titre: 'Exercice 5 : Production écrite guidée', section: 'Grammaire', route: 'grammaire' },
  gram_pluriel: { titre: 'Exercice 6 : Le pluriel des nationalités', section: 'Grammaire', route: 'grammaire' },
  gram_identite: { titre: 'Atelier « Mon identité »', section: 'Grammaire', route: 'grammaire' },
  ecrite_guadeloupe: { titre: 'Dossier : La Guadeloupe', section: 'Compréhension écrite', route: 'ecrite' },
  ecrite_t1: { titre: 'Texte 1 : Bonjour de Lyon !', section: 'Compréhension écrite', route: 'ecrite' },
  ecrite_t2: { titre: 'Texte 2 : Mon ami Kenji', section: 'Compréhension écrite', route: 'ecrite' },
  ecrite_t3: { titre: 'Texte 3 : Bienvenue en 5e B !', section: 'Compréhension écrite', route: 'ecrite' },
  ecrite_t4: { titre: 'Texte 4 : Une grande famille', section: 'Compréhension écrite', route: 'ecrite' },
  ecrite_t5: { titre: 'Texte 5 : L’équipe des Étoiles', section: 'Compréhension écrite', route: 'ecrite' },
  ecrite_t6: { titre: 'Texte 6 : Salut mon nouveau correspondant !', section: 'Compréhension écrite', route: 'ecrite' },
  orale_video: { titre: 'Vidéo : Karan et ses amis (4 étapes)', section: 'Compréhension orale', route: 'orale' },
  orale_act1: { titre: 'Écoute 1 : Masculin ou féminin ?', section: 'Compréhension orale', route: 'orale' },
  orale_act2: { titre: 'Écoute 2 : Adjectifs identiques (-e)', section: 'Compréhension orale', route: 'orale' },
  orale_act3: { titre: 'Écoute 3 : Dictée de nationalités', section: 'Compréhension orale', route: 'orale' },
  orale_act4: { titre: 'Écoute 4 : Dialogue de Sofia', section: 'Compréhension orale', route: 'orale' },
  orale_act5: { titre: 'Écoute 5 : 4 mini-présentations', section: 'Compréhension orale', route: 'orale' },
  orale_act6: { titre: 'Écoute 6 : Écouter et cliquer', section: 'Compréhension orale', route: 'orale' },
};

const STORAGE_KEY = 'fle_nationalites_progression_v1';

export const DEFAULT_PROGRESSION: ProgressionState = {
  points: 0,
  etoiles: 0,
  activitesTerminees: {},
  paysEcoutes: [],
  flashcardsMaitrisees: [],
  flashcardsARevoir: [],
  professionsEcoutees: [],
  leconsGrammaireVues: [],
  erreursARevoir: [],
};

export function loadProgression(): ProgressionState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESSION };
    const parsed = JSON.parse(raw) as Partial<ProgressionState>;
    return {
      points: typeof parsed.points === 'number' ? parsed.points : 0,
      etoiles: typeof parsed.etoiles === 'number' ? parsed.etoiles : 0,
      activitesTerminees:
        parsed.activitesTerminees && typeof parsed.activitesTerminees === 'object'
          ? parsed.activitesTerminees
          : {},
      paysEcoutes: Array.isArray(parsed.paysEcoutes) ? parsed.paysEcoutes : [],
      flashcardsMaitrisees: Array.isArray(parsed.flashcardsMaitrisees)
        ? parsed.flashcardsMaitrisees
        : [],
      flashcardsARevoir: Array.isArray(parsed.flashcardsARevoir)
        ? parsed.flashcardsARevoir
        : [],
      professionsEcoutees: Array.isArray(parsed.professionsEcoutees)
        ? parsed.professionsEcoutees
        : [],
      leconsGrammaireVues: Array.isArray(parsed.leconsGrammaireVues)
        ? parsed.leconsGrammaireVues
        : [],
      erreursARevoir: Array.isArray(parsed.erreursARevoir)
        ? parsed.erreursARevoir
        : [],
    };
  } catch {
    return { ...DEFAULT_PROGRESSION };
  }
}

export function saveProgression(state: ProgressionState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors (navigation privée ou quota plein)
  }
}

export function resetProgressionStorage(): ProgressionState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return { ...DEFAULT_PROGRESSION };
}

export const VOCABULAIRE_ACTIVITES: ActiviteId[] = [
  'galerie',
  'flashcards',
  'association',
  'memory',
  'quiz',
  'ecriture',
  'professions',
];

export const GRAMMAIRE_ACTIVITES: ActiviteId[] = [
  'gram_lecons',
  'gram_tableau',
  'gram_feminin',
  'gram_origine',
  'gram_intrus',
  'gram_devinettes',
  'gram_production',
  'gram_pluriel',
  'gram_identite',
];

export const ECRITE_ACTIVITES: ActiviteId[] = [
  'ecrite_guadeloupe',
  'ecrite_t1',
  'ecrite_t2',
  'ecrite_t3',
  'ecrite_t4',
  'ecrite_t5',
  'ecrite_t6',
];

export const ORALE_ACTIVITES: ActiviteId[] = [
  'orale_video',
  'orale_act1',
  'orale_act2',
  'orale_act3',
  'orale_act4',
  'orale_act5',
  'orale_act6',
];

export const TOTAL_ACTIVITES_VOCABULAIRE = VOCABULAIRE_ACTIVITES.length;
export const TOTAL_ACTIVITES_GRAMMAIRE = GRAMMAIRE_ACTIVITES.length;
export const TOTAL_ACTIVITES_ECRITE = ECRITE_ACTIVITES.length;
export const TOTAL_ACTIVITES_ORALE = ORALE_ACTIVITES.length;
export const TOTAL_ACTIVITES_GLOBAL =
  TOTAL_ACTIVITES_VOCABULAIRE +
  TOTAL_ACTIVITES_GRAMMAIRE +
  TOTAL_ACTIVITES_ECRITE +
  TOTAL_ACTIVITES_ORALE;

export function countCompletedIn(
  state: ProgressionState,
  ids: ActiviteId[]
): number {
  return ids.filter((id) => Boolean(state.activitesTerminees[id])).length;
}

export function getBadges(state: ProgressionState): BadgeInfo[] {
  const done = state.activitesTerminees;
  const ecriteDone = countCompletedIn(state, ECRITE_ACTIVITES);
  const oraleDone = countCompletedIn(state, ORALE_ACTIVITES);
  return [
    {
      id: 'explorateur',
      titre: 'Explorateur du monde',
      description: 'Écoute ou explore au moins 10 pays dans la galerie.',
      icone: '🌍',
      debloque: state.paysEcoutes.length >= 10 || Boolean(done.galerie),
    },
    {
      id: 'cartes',
      titre: 'As des cartes',
      description: 'Maîtrise au moins 8 cartes mémoire.',
      icone: '🃏',
      debloque: state.flashcardsMaitrisees.length >= 8 || Boolean(done.flashcards),
    },
    {
      id: 'duo',
      titre: 'Champion des paires',
      description: 'Termine le jeu Associer ou le jeu de Mémory.',
      icone: '🧩',
      debloque: Boolean(done.association) || Boolean(done.memory),
    },
    {
      id: 'quiz',
      titre: 'Super détective',
      description: 'Termine le quiz de vocabulaire.',
      icone: '🎯',
      debloque: Boolean(done.quiz),
    },
    {
      id: 'orthographe',
      titre: 'Pro de la minuscule',
      description: 'Termine l’activité Écrire la nationalité.',
      icone: '✍️',
      debloque: Boolean(done.ecriture),
    },
    {
      id: 'metiers',
      titre: 'Expert des métiers',
      description: 'Termine le quiz des professions.',
      icone: '💼',
      debloque: Boolean(done.professions),
    },
    {
      id: 'grammairien',
      titre: 'As de la grammaire',
      description: 'Complète au moins 4 leçons et le tableau de synthèse.',
      icone: '📘',
      debloque:
        state.leconsGrammaireVues.length >= 4 && Boolean(done.gram_tableau),
    },
    {
      id: 'pluriel',
      titre: 'Champion du pluriel',
      description: 'Réussis les exercices sur le pluriel et les accords.',
      icone: '✨',
      debloque: Boolean(done.gram_pluriel) && Boolean(done.gram_feminin),
    },
    {
      id: 'lecteur',
      titre: 'Lecteur curieux',
      description: 'Termine le dossier La Guadeloupe et au moins 2 textes.',
      icone: '📖',
      debloque: Boolean(done.ecrite_guadeloupe) && ecriteDone >= 3,
    },
    {
      id: 'oreille',
      titre: 'Oreille d’or',
      description: 'Termine la vidéo de Karan et au moins 3 écoutes.',
      icone: '🎧',
      debloque: Boolean(done.orale_video) && oraleDone >= 4,
    },
  ];
}

export function computeGlobalPercent(state: ProgressionState): number {
  const completedCount =
    countCompletedIn(state, VOCABULAIRE_ACTIVITES) +
    countCompletedIn(state, GRAMMAIRE_ACTIVITES) +
    countCompletedIn(state, ECRITE_ACTIVITES) +
    countCompletedIn(state, ORALE_ACTIVITES);
  return Math.min(
    100,
    Math.round((completedCount / TOTAL_ACTIVITES_GLOBAL) * 100)
  );
}
