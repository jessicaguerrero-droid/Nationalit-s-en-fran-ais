/**
 * Fichier de données : Exercices et questions (Vocabulaire et jeux)
 * L'enseignante peut modifier ou ajouter des questions facilement ici.
 */

export interface QuestionQuiz {
  id: string;
  paysId: string;
  question: string;
  options: string[];
  reponseCorrecte: string;
  explication: string;
}

export interface ExerciceEcriture {
  id: string;
  paysId: string;
  genre: 'masculin' | 'féminin';
  phraseDebut: string;
  phraseFin: string;
  reponseCorrecte: string;
  explication: string;
}

export interface QuestionProfession {
  id: string;
  professionId: string;
  definition: string;
  genre: 'masculin' | 'féminin';
  phrase: string;
  options: string[];
  reponseCorrecte: string;
  explication: string;
}

export const QUIZ_VOCABULAIRE: QuestionQuiz[] = [
  {
    id: 'q1',
    paysId: 'japon',
    question: 'Kenji habite à Tokyo, au Japon. Il est...',
    options: ['japonais', 'japonaise', 'Japonais', 'japonien'],
    reponseCorrecte: 'japonais',
    explication: "Avec « il » (masculin), on écrit « japonais », toujours avec une minuscule !",
  },
  {
    id: 'q2',
    paysId: 'espagne',
    question: "Lucía vient d'Espagne. Elle est...",
    options: ['espagnol', 'espagnole', 'espagnolle', 'Espagnole'],
    reponseCorrecte: 'espagnole',
    explication: "Avec « elle » (féminin), on ajoute un -e : « espagnole », en minuscule.",
  },
  {
    id: 'q3',
    paysId: 'grece',
    question: 'Hélène vient de Grèce. Elle est...',
    options: ['grèce', 'grec', 'grecque', 'grecoise'],
    reponseCorrecte: 'grecque',
    explication: "Attention à l'irrégularité : au masculin « grec », au féminin « grecque ».",
  },
  {
    id: 'q4',
    paysId: 'turquie',
    question: 'Elif habite en Turquie. Elle est...',
    options: ['turc', 'turque', 'turquienne', 'turcoise'],
    reponseCorrecte: 'turque',
    explication: "Au féminin, « turc » devient « turque ».",
  },
  {
    id: 'q5',
    paysId: 'etats-unis',
    question: 'Sam vient des États-Unis. Il est...',
    options: ['états-unien', 'américaine', 'américain', 'Américain'],
    reponseCorrecte: 'américain',
    explication: "Pour les États-Unis, l'adjectif masculin est « américain » (avec une minuscule).",
  },
  {
    id: 'q6',
    paysId: 'italie',
    question: "Chiara vient d'Italie. Elle est...",
    options: ['italien', 'italiene', 'italienne', 'italoise'],
    reponseCorrecte: 'italienne',
    explication: 'Les adjectifs en -ien doublent le n au féminin : « italienne ».',
  },
  {
    id: 'q7',
    paysId: 'royaume-uni',
    question: 'Oliver habite au Royaume-Uni. Il est...',
    options: ['britannique', 'royaumien', 'anglaise', 'britanniquais'],
    reponseCorrecte: 'britannique',
    explication: 'Pour le Royaume-Uni, on utilise l’adjectif « britannique ».',
  },
  {
    id: 'q8',
    paysId: 'bresil',
    question: 'Camila vient du Brésil. Elle est...',
    options: ['brésilien', 'brésilienne', 'brésilaise', 'brésiloise'],
    reponseCorrecte: 'brésilienne',
    explication: '« brésilien » se termine par -ien, donc au féminin on écrit « brésilienne ».',
  },
  {
    id: 'q9',
    paysId: 'suisse',
    question: 'Marc vient de Suisse. Il est...',
    options: ['suissien', 'suissais', 'suisse', 'suisset'],
    reponseCorrecte: 'suisse',
    explication: '« suisse » finit déjà par -e : il est identique au masculin et au féminin.',
  },
  {
    id: 'q10',
    paysId: 'coree',
    question: 'Min-ji vient de Corée. Elle est...',
    options: ['coréen', 'coréenne', 'coréaise', 'coréoise'],
    reponseCorrecte: 'coréenne',
    explication: '« coréen » devient « coréenne » au féminin (avec é et deux n).',
  },
  {
    id: 'q11',
    paysId: 'chine',
    question: 'Mei vient de Chine. Elle est...',
    options: ['chinois', 'chinoise', 'chinienne', 'chinéenne'],
    reponseCorrecte: 'chinoise',
    explication: 'Fin en -ois au masculin (« chinois ») → -oise au féminin (« chinoise »).',
  },
  {
    id: 'q12',
    paysId: 'guadeloupe',
    question: 'Nolan vient de la Guadeloupe. Il est...',
    options: ['guadeloupéen', 'guadeloupéenne', 'guadeloupais', 'guadeloupois'],
    reponseCorrecte: 'guadeloupéen',
    explication: 'Au masculin, on écrit « guadeloupéen » (avec un accent aigu sur le premier e).',
  },
];

export const EXERCICES_ECRITURE: ExerciceEcriture[] = [
  {
    id: 'e1',
    paysId: 'france',
    genre: 'féminin',
    phraseDebut: 'Emma vient de France. Elle est',
    phraseFin: '.',
    reponseCorrecte: 'française',
    explication: 'N’oublie pas la cédille (ç) et le -e du féminin : « française ».',
  },
  {
    id: 'e2',
    paysId: 'canada',
    genre: 'masculin',
    phraseDebut: 'Léo vient du Canada. Il est',
    phraseFin: '.',
    reponseCorrecte: 'canadien',
    explication: 'Au masculin, on écrit « canadien » en minuscule.',
  },
  {
    id: 'e3',
    paysId: 'italie',
    genre: 'féminin',
    phraseDebut: "Sofia vient d'Italie. Elle est",
    phraseFin: '.',
    reponseCorrecte: 'italienne',
    explication: 'Fin en -ien → on double le n et on ajoute -e : « italienne ».',
  },
  {
    id: 'e4',
    paysId: 'portugal',
    genre: 'masculin',
    phraseDebut: 'Tiago habite au Portugal. Il est',
    phraseFin: '.',
    reponseCorrecte: 'portugais',
    explication: 'Au masculin, on écrit « portugais » (avec un -s muet à la fin).',
  },
  {
    id: 'e5',
    paysId: 'maroc',
    genre: 'féminin',
    phraseDebut: 'Salma vient du Maroc. Elle est',
    phraseFin: '.',
    reponseCorrecte: 'marocaine',
    explication: 'Au féminin, on ajoute -e à « marocain » → « marocaine ».',
  },
  {
    id: 'e6',
    paysId: 'grece',
    genre: 'féminin',
    phraseDebut: 'Nora vient de Grèce. Elle est',
    phraseFin: '.',
    reponseCorrecte: 'grecque',
    explication: 'Forme particulière : « grec » devient « grecque » au féminin.',
  },
  {
    id: 'e7',
    paysId: 'belgique',
    genre: 'masculin',
    phraseDebut: 'Lucas vient de Belgique. Il est',
    phraseFin: '.',
    reponseCorrecte: 'belge',
    explication: 'L’adjectif pour la Belgique est « belge » (toujours en minuscule).',
  },
  {
    id: 'e8',
    paysId: 'mexique',
    genre: 'féminin',
    phraseDebut: 'Valeria vient du Mexique. Elle est',
    phraseFin: '.',
    reponseCorrecte: 'mexicaine',
    explication: 'Au masculin « mexicain », au féminin « mexicaine ».',
  },
  {
    id: 'e9',
    paysId: 'turquie',
    genre: 'féminin',
    phraseDebut: 'Zeynep vient de Turquie. Elle est',
    phraseFin: '.',
    reponseCorrecte: 'turque',
    explication: '« turc » devient « turque » au féminin.',
  },
  {
    id: 'e10',
    paysId: 'suede',
    genre: 'masculin',
    phraseDebut: 'Oskar vient de Suède. Il est',
    phraseFin: '.',
    reponseCorrecte: 'suédois',
    explication: 'N’oublie pas l’accent aigu sur le é : « suédois ».',
  },
];

export const QUIZ_PROFESSIONS: QuestionProfession[] = [
  {
    id: 'p1',
    professionId: 'dentiste',
    definition: 'Cette personne soigne les dents.',
    genre: 'féminin',
    phrase: 'Elle est...',
    options: ['dentiste', 'architecte', 'comptable', 'journaliste'],
    reponseCorrecte: 'dentiste',
    explication: 'C’est le ou la dentiste qui soigne les dents.',
  },
  {
    id: 'p2',
    professionId: 'serveur',
    definition: 'Elle apporte les plats au restaurant.',
    genre: 'féminin',
    phrase: 'Elle est...',
    options: ['serveur', 'serveuse', 'vendeuse', 'infirmière'],
    reponseCorrecte: 'serveuse',
    explication: 'Au féminin, « serveur » devient « serveuse ».',
  },
  {
    id: 'p3',
    professionId: 'informaticien',
    definition: 'Elle travaille avec les ordinateurs et crée des programmes.',
    genre: 'féminin',
    phrase: 'Elle est...',
    options: ['informaticien', 'informaticienne', 'pharmacienne', 'ingénieur'],
    reponseCorrecte: 'informaticienne',
    explication: 'Comme pour les nationalités en -ien, « informaticien » devient « informaticienne ».',
  },
  {
    id: 'p4',
    professionId: 'architecte',
    definition: 'Il dessine les plans des maisons et des immeubles.',
    genre: 'masculin',
    phrase: 'Il est...',
    options: ['architecte', 'photographe', 'médecin', 'comptable'],
    reponseCorrecte: 'architecte',
    explication: 'L’architecte dessine les plans des bâtiments.',
  },
  {
    id: 'p5',
    professionId: 'pharmacien',
    definition: 'Il prépare et vend des médicaments.',
    genre: 'masculin',
    phrase: 'Il est...',
    options: ['médecin', 'pharmacien', 'infirmier', 'dentiste'],
    reponseCorrecte: 'pharmacien',
    explication: 'À la pharmacie, c’est le pharmacien (ou la pharmacienne).',
  },
  {
    id: 'p6',
    professionId: 'vendeur',
    definition: 'Elle vend des vêtements dans un magasin.',
    genre: 'féminin',
    phrase: 'Elle est...',
    options: ['vendeur', 'vendeuse', 'serveuse', 'étudiante'],
    reponseCorrecte: 'vendeuse',
    explication: 'Au féminin, « vendeur » devient « vendeuse ».',
  },
];

/**
 * ============================================================================
 * DONNÉES DE LA SECTION GRAMMAIRE
 * L'enseignante peut modifier les leçons, exemples et exercices ci-dessous.
 * ============================================================================
 */

export interface MiniExerciceItem {
  id: string;
  question: string;
  options: string[];
  reponseCorrecte: string;
  explication: string;
}

export interface LeconGrammaire {
  id: string;
  numero: number;
  titre: string;
  resume: string;
  regle: string;
  exemples: {
    masculin: string;
    feminin: string;
    note?: string;
  }[];
  miniExercices: MiniExerciceItem[];
}

export interface LigneTableauSynthese {
  id: string;
  terminaisonMasculin: string;
  terminaisonFemininAttendue: string;
  optionsFeminin: string[];
  exempleMasculin: string;
  exempleFemininAttendu: string;
  indice: string;
}

export interface ExerciceAccordFeminin {
  id: string;
  phraseDebut: string;
  reponseCorrecte: string;
  explication: string;
}

export interface ExerciceOrigine {
  id: string;
  personne: string;
  villeEtPays: string;
  genre: 'masculin' | 'féminin';
  pronom: 'Il' | 'Elle';
  reponseCorrecte: string;
  explication: string;
}

export interface ExerciceIntrus {
  id: string;
  mots: string[];
  intrus: string;
  explication: string;
}

export interface ExerciceDevinette {
  id: string;
  type: 'simple' | 'double';
  indice: string;
  phraseDebut: string;
  reponse1: string;
  reponse2?: string;
  explication: string;
}

export interface ExerciceProduction {
  id: string;
  personnage: string;
  ville: string;
  paysAvecArticle: string;
  prepositionPays: string;
  pronom: 'Il' | 'Elle';
  nationalite: string;
  profession: string;
  phraseAttendue: string;
  motsClesObligatoires: string[];
}

export interface ExercicePlurielTransformer {
  id: string;
  singulier: string;
  reponseCorrecte: string;
  explication: string;
}

export interface ExercicePlurielChoix {
  id: string;
  phraseDebut: string;
  indice: string;
  options: string[];
  reponseCorrecte: string;
  explication: string;
}

export interface ExercicePlurielDrag {
  id: string;
  debutMot: string;
  terminaisonAttendue: string;
  contexte: string;
  explication: string;
}

export interface PrepositionPaysItem {
  id: string;
  pays: string;
  genre: 'féminin' | 'masculin' | 'pluriel';
  preposition: 'en' | 'au' | 'aux';
  exemple: string;
}

export const PREPOSITIONS_EXEMPLES: PrepositionPaysItem[] = [
  {
    id: 'prep-italie',
    pays: "l'Italie (féminin)",
    genre: 'féminin',
    preposition: 'en',
    exemple: 'en Italie',
  },
  {
    id: 'prep-belgique',
    pays: 'la Belgique (féminin)',
    genre: 'féminin',
    preposition: 'en',
    exemple: 'en Belgique',
  },
  {
    id: 'prep-japon',
    pays: 'le Japon (masculin)',
    genre: 'masculin',
    preposition: 'au',
    exemple: 'au Japon',
  },
  {
    id: 'prep-canada',
    pays: 'le Canada (masculin)',
    genre: 'masculin',
    preposition: 'au',
    exemple: 'au Canada',
  },
  {
    id: 'prep-usa',
    pays: 'les États-Unis (pluriel)',
    genre: 'pluriel',
    preposition: 'aux',
    exemple: 'aux États-Unis',
  },
];

export const TABLEAU_PLURIEL_EXEMPLES = [
  {
    id: 'pl-italien',
    pays: "l'Italie",
    singulierM: 'italien',
    singulierF: 'italienne',
    plurielM: 'italiens',
    plurielF: 'italiennes',
    note: 'Règle générale : on ajoute -s au pluriel.',
  },
  {
    id: 'pl-francais',
    pays: 'la France',
    singulierM: 'français',
    singulierF: 'française',
    plurielM: 'français',
    plurielF: 'françaises',
    note: 'Le masculin finit déjà par -s : il ne change pas au pluriel !',
  },
  {
    id: 'pl-japonais',
    pays: 'le Japon',
    singulierM: 'japonais',
    singulierF: 'japonaise',
    plurielM: 'japonais',
    plurielF: 'japonaises',
    note: 'Un garçon japonais → des garçons japonais.',
  },
  {
    id: 'pl-belge',
    pays: 'la Belgique',
    singulierM: 'belge',
    singulierF: 'belge',
    plurielM: 'belges',
    plurielF: 'belges',
    note: 'Singulier en -e → on ajoute simplement -s au pluriel.',
  },
  {
    id: 'pl-russe',
    pays: 'la Russie',
    singulierM: 'russe',
    singulierF: 'russe',
    plurielM: 'russes',
    plurielF: 'russes',
    note: 'Le féminin pluriel s’écrit -es : russes.',
  },
  {
    id: 'pl-grec',
    pays: 'la Grèce',
    singulierM: 'grec',
    singulierF: 'grecque',
    plurielM: 'grecs',
    plurielF: 'grecques',
    note: 'Exception grec → grecque ; au pluriel on ajoute -s.',
  },
];

export const LECONS_GRAMMAIRE: LeconGrammaire[] = [
  {
    id: 'lecon-1',
    numero: 1,
    titre: 'Masculin / féminin : la règle générale',
    resume: 'Pour former le féminin, on ajoute souvent un -e à la fin.',
    regle: 'masculin + -e = féminin (on prononce alors la consonne finale !)',
    exemples: [
      { masculin: 'allemand', feminin: 'allemande' },
      { masculin: 'français', feminin: 'française' },
      { masculin: 'japonais', feminin: 'japonaise' },
      { masculin: 'espagnol', feminin: 'espagnole' },
    ],
    miniExercices: [
      {
        id: 'l1-q1',
        question: 'Marie vient de France. Elle est...',
        options: ['français', 'française', 'françaie', 'Française'],
        reponseCorrecte: 'française',
        explication: 'On ajoute -e au masculin « français » → « française » (en minuscule).',
      },
      {
        id: 'l1-q2',
        question: 'Léna habite à Berlin, en Allemagne. Elle est...',
        options: ['allemand', 'allemandes', 'allemande', 'allemanne'],
        reponseCorrecte: 'allemande',
        explication: 'Règle générale : allemand + -e = « allemande ».',
      },
    ],
  },
  {
    id: 'lecon-2',
    numero: 2,
    titre: 'Le doublement de la consonne (-ien, -éen)',
    resume: 'Les adjectifs en -ien et -éen doublent le n devant le -e.',
    regle: '-ien → -ienne  |  -éen → -éenne',
    exemples: [
      { masculin: 'italien', feminin: 'italienne' },
      { masculin: 'coréen', feminin: 'coréenne' },
      { masculin: 'guadeloupéen', feminin: 'guadeloupéenne' },
    ],
    miniExercices: [
      {
        id: 'l2-q1',
        question: 'Ji-yeon vient de Corée. Elle est...',
        options: ['coréene', 'coréenne', 'coréen', 'coréaise'],
        reponseCorrecte: 'coréenne',
        explication: 'Terminaison en -éen → on double le n : « coréenne ».',
      },
      {
        id: 'l2-q2',
        question: 'Maëlle vient de la Guadeloupe. Elle est...',
        options: ['guadeloupéen', 'guadeloupéene', 'guadeloupéenne', 'guadeloupienne'],
        reponseCorrecte: 'guadeloupéenne',
        explication: 'guadeloupéen → on double le n et on ajoute -e : « guadeloupéenne ».',
      },
    ],
  },
  {
    id: 'lecon-3',
    numero: 3,
    titre: 'Adjectifs identiques au masculin et au féminin (-e)',
    resume: 'Quand le masculin finit déjà par -e, le féminin ne change pas !',
    regle: 'Terminaison en -e → identique au masculin et au féminin.',
    exemples: [
      { masculin: 'belge', feminin: 'belge' },
      { masculin: 'russe', feminin: 'russe' },
      { masculin: 'suisse', feminin: 'suisse' },
      { masculin: 'britannique', feminin: 'britannique' },
      { masculin: 'bulgare', feminin: 'bulgare' },
      { masculin: 'croate', feminin: 'croate' },
      { masculin: 'slovène', feminin: 'slovène' },
    ],
    miniExercices: [
      {
        id: 'l3-q1',
        question: 'Anna vient de Russie. Elle est...',
        options: ['russienne', 'russe', 'russesse', 'russoise'],
        reponseCorrecte: 'russe',
        explication: '« russe » finit déjà par -e : il ne change pas au féminin.',
      },
      {
        id: 'l3-q2',
        question: 'Lina vient du Royaume-Uni. Elle est...',
        options: ['britanniquenne', 'britanniquaise', 'britannique', 'britannic'],
        reponseCorrecte: 'britannique',
        explication: '« britannique » se termine par -e : masculin = féminin.',
      },
    ],
  },
  {
    id: 'lecon-4',
    numero: 4,
    titre: 'Autres terminaisons régulières',
    resume: 'Voici d’autres paires fréquentes qui prennent un -e au féminin.',
    regle: '-ois → -oise  |  -ain → -aine  |  -and → -ande  |  -ol → -ole',
    exemples: [
      { masculin: 'chinois', feminin: 'chinoise', note: '-ois / -oise' },
      { masculin: 'marocain', feminin: 'marocaine', note: '-ain / -aine' },
      { masculin: 'allemand', feminin: 'allemande', note: '-and / -ande' },
      { masculin: 'espagnol', feminin: 'espagnole', note: '-ol / -ole' },
    ],
    miniExercices: [
      {
        id: 'l4-q1',
        question: 'Amina vient du Maroc. Elle est...',
        options: ['marocainne', 'marocaine', 'marocain', 'marocoise'],
        reponseCorrecte: 'marocaine',
        explication: 'Terminaison -ain → -aine (sans doubler le n) : « marocaine ».',
      },
      {
        id: 'l4-q2',
        question: 'Lin vient de Chine. Elle est...',
        options: ['chinois', 'chinoise', 'chinienne', 'chinoisse'],
        reponseCorrecte: 'chinoise',
        explication: 'Terminaison -ois → -oise : « chinoise ».',
      },
    ],
  },
  {
    id: 'lecon-5',
    numero: 5,
    titre: 'Les exceptions à apprendre par cœur',
    resume: 'Deux nationalités changent un peu plus au féminin.',
    regle: 'grec → grecque   |   turc → turque',
    exemples: [
      { masculin: 'grec', feminin: 'grecque', note: 'On ajoute -que' },
      { masculin: 'turc', feminin: 'turque', note: 'Le -c devient -que' },
    ],
    miniExercices: [
      {
        id: 'l5-q1',
        question: 'Sofia vient de Grèce. Elle est...',
        options: ['grèce', 'grece', 'grecque', 'grec'],
        reponseCorrecte: 'grecque',
        explication: 'Exception à retenir : grec → « grecque ».',
      },
      {
        id: 'l5-q2',
        question: 'Leyla vient de Turquie. Elle est...',
        options: ['turc', 'turcque', 'turque', 'turquoise'],
        reponseCorrecte: 'turque',
        explication: 'Exception à retenir : turc → « turque ».',
      },
    ],
  },
  {
    id: 'lecon-6',
    numero: 6,
    titre: 'Le pluriel des nationalités',
    resume: 'Au pluriel, on ajoute -s, sauf si le masculin finit déjà par -s ou -x.',
    regle:
      'un étudiant italien → des étudiants italiens · un garçon français → des garçons français · féminin pluriel : -es',
    exemples: [
      {
        masculin: 'un étudiant italien → des étudiants italiens',
        feminin: 'une étudiante italienne → des étudiantes italiennes',
      },
      {
        masculin: 'un garçon français → des garçons français',
        feminin: 'une fille française → des filles françaises',
        note: 'Déjà -s au singulier : rien ne change au masculin pluriel !',
      },
      {
        masculin: 'un garçon japonais → des garçons japonais',
        feminin: 'une fille russe → des filles russes',
        note: 'Le féminin pluriel s’écrit toujours avec -es.',
      },
    ],
    miniExercices: [
      {
        id: 'l6-q1',
        question: 'Des garçons ___ (japonais)',
        options: ['japonais', 'japonaise', 'japonaises', 'japonaisen'],
        reponseCorrecte: 'japonais',
        explication: '« japonais » finit déjà par -s : il ne change pas au masculin pluriel.',
      },
      {
        id: 'l6-q2',
        question: 'Des étudiantes ___ (italien)',
        options: ['italien', 'italiens', 'italienne', 'italiennes'],
        reponseCorrecte: 'italiennes',
        explication: 'Féminin pluriel : italienne + -s = « italiennes » (-es).',
      },
    ],
  },
  {
    id: 'lecon-7',
    numero: 7,
    titre: 'Tableau de synthèse des terminaisons',
    resume: 'Complète ce tableau pour vérifier que tu connais toutes les terminaisons.',
    regle: 'Observe chaque terminaison du masculin et complète son féminin.',
    exemples: [
      { masculin: '-ais / -ois / -ain', feminin: '-aise / -oise / -aine' },
      { masculin: '-ien / -éen', feminin: '-ienne / -éenne' },
      { masculin: '-e / exceptions', feminin: '-e / grecque, turque' },
    ],
    miniExercices: [
      {
        id: 'l7-q1',
        question: 'Quel est le féminin de « canadien » ?',
        options: ['canadiene', 'canadienne', 'canadaine', 'canadiène'],
        reponseCorrecte: 'canadienne',
        explication: '-ien devient -ienne : « canadienne ».',
      },
    ],
  },
  {
    id: 'lecon-8',
    numero: 8,
    titre: 'Les prépositions devant les pays (en, au, aux)',
    resume: 'Pour dire où on habite, on choisit en, au ou aux selon le pays.',
    regle:
      'en + pays féminin (ou voyelle)  |  au + pays masculin  |  aux + pays pluriel',
    exemples: [
      { masculin: 'le Japon → au Japon', feminin: "l'Italie → en Italie" },
      { masculin: 'le Canada → au Canada', feminin: 'la Belgique → en Belgique' },
      { masculin: 'les États-Unis → aux États-Unis', feminin: 'la France → en France' },
    ],
    miniExercices: [
      {
        id: 'l8-q1',
        question: 'Sam habite à New York, ___ États-Unis.',
        options: ['en', 'au', 'aux', 'à'],
        reponseCorrecte: 'aux',
        explication: '« les États-Unis » est un pays pluriel → on utilise « aux ».',
      },
      {
        id: 'l8-q2',
        question: 'Kenji habite à Tokyo, ___ Japon.',
        options: ['en', 'au', 'aux', 'la'],
        reponseCorrecte: 'au',
        explication: '« le Japon » est masculin → on utilise « au ».',
      },
      {
        id: 'l8-q3',
        question: 'Marco habite à Rome, ___ Italie.',
        options: ['en', 'au', 'aux', 'à'],
        reponseCorrecte: 'en',
        explication: '« l’Italie » est féminin (et commence par une voyelle) → « en ».',
      },
    ],
  },
];

export const TABLEAU_SYNTHESE: LigneTableauSynthese[] = [
  {
    id: 'ts-ais',
    terminaisonMasculin: '-ais',
    terminaisonFemininAttendue: '-aise',
    optionsFeminin: ['-aise', '-aisse', '-aisee', '-aie'],
    exempleMasculin: 'français',
    exempleFemininAttendu: 'française',
    indice: 'On ajoute -e : français → française.',
  },
  {
    id: 'ts-ien',
    terminaisonMasculin: '-ien',
    terminaisonFemininAttendue: '-ienne',
    optionsFeminin: ['-iene', '-ienne', '-ien', '-iène'],
    exempleMasculin: 'italien',
    exempleFemininAttendu: 'italienne',
    indice: 'On double le n : italien → italienne.',
  },
  {
    id: 'ts-ois',
    terminaisonMasculin: '-ois',
    terminaisonFemininAttendue: '-oise',
    optionsFeminin: ['-oise', '-oisse', '-oie', '-ois'],
    exempleMasculin: 'chinois',
    exempleFemininAttendu: 'chinoise',
    indice: 'On ajoute -e : chinois → chinoise.',
  },
  {
    id: 'ts-ain',
    terminaisonMasculin: '-ain',
    terminaisonFemininAttendue: '-aine',
    optionsFeminin: ['-ainne', '-aine', '-ain', '-ène'],
    exempleMasculin: 'américain',
    exempleFemininAttendu: 'américaine',
    indice: 'Pas de double n : américain → américaine.',
  },
  {
    id: 'ts-een',
    terminaisonMasculin: '-éen',
    terminaisonFemininAttendue: '-éenne',
    optionsFeminin: ['-éene', '-éenne', '-éen', '-ienne'],
    exempleMasculin: 'coréen',
    exempleFemininAttendu: 'coréenne',
    indice: 'On double le n : coréen → coréenne.',
  },
  {
    id: 'ts-and',
    terminaisonMasculin: '-and',
    terminaisonFemininAttendue: '-ande',
    optionsFeminin: ['-ande', '-and', '-ante', '-andde'],
    exempleMasculin: 'allemand',
    exempleFemininAttendu: 'allemande',
    indice: 'On ajoute -e : allemand → allemande.',
  },
  {
    id: 'ts-ol',
    terminaisonMasculin: '-ol',
    terminaisonFemininAttendue: '-ole',
    optionsFeminin: ['-olle', '-ole', '-ol', '-aule'],
    exempleMasculin: 'espagnol',
    exempleFemininAttendu: 'espagnole',
    indice: 'Un seul l : espagnol → espagnole.',
  },
  {
    id: 'ts-e',
    terminaisonMasculin: '-e',
    terminaisonFemininAttendue: '-e',
    optionsFeminin: ['-e', '-ee', '-esse', '-enne'],
    exempleMasculin: 'belge',
    exempleFemininAttendu: 'belge',
    indice: 'Identique au masculin et au féminin : belge → belge.',
  },
  {
    id: 'ts-exc',
    terminaisonMasculin: 'exceptions (grec, turc)',
    terminaisonFemininAttendue: 'grecque / turque',
    optionsFeminin: ['grecque / turque', 'grèce / turce', 'grece / turc', 'grecqe / turqe'],
    exempleMasculin: 'grec / turc',
    exempleFemininAttendu: 'grecque / turque',
    indice: 'Exceptions à retenir par cœur : grecque et turque.',
  },
];

export const EX_ACCORD_FEMININ: ExerciceAccordFeminin[] = [
  {
    id: 'af1',
    phraseDebut: 'Sam est américain → Sarah est',
    reponseCorrecte: 'américaine',
    explication: 'américain + -e = américaine (sans doubler le n).',
  },
  {
    id: 'af2',
    phraseDebut: 'Igor est russe → Olga est',
    reponseCorrecte: 'russe',
    explication: 'russe se termine déjà par -e : il reste identique au féminin.',
  },
  {
    id: 'af3',
    phraseDebut: 'Marco est italien → Sabrina est',
    reponseCorrecte: 'italienne',
    explication: '-ien devient -ienne : italienne.',
  },
  {
    id: 'af4',
    phraseDebut: 'Kosei est japonais → Akiko est',
    reponseCorrecte: 'japonaise',
    explication: 'japonais + -e = japonaise.',
  },
  {
    id: 'af5',
    phraseDebut: 'Pablo est mexicain → Maria est',
    reponseCorrecte: 'mexicaine',
    explication: 'mexicain + -e = mexicaine.',
  },
  {
    id: 'af6',
    phraseDebut: 'M. Trudeau est canadien → Mme Trudeau est',
    reponseCorrecte: 'canadienne',
    explication: '-ien devient -ienne : canadienne.',
  },
  {
    id: 'af7',
    phraseDebut: 'Ishmael est marocain → Fatima est',
    reponseCorrecte: 'marocaine',
    explication: 'marocain + -e = marocaine.',
  },
  {
    id: 'af8',
    phraseDebut: 'Bruno est sénégalais → Aminata est',
    reponseCorrecte: 'sénégalaise',
    explication: 'N’oublie pas les deux accents aigus : sénégalaise.',
  },
  {
    id: 'af9',
    phraseDebut: 'Il est grec → Elle est',
    reponseCorrecte: 'grecque',
    explication: 'Exception : grec devient grecque au féminin.',
  },
  {
    id: 'af10',
    phraseDebut: 'Il est turc → Elle est',
    reponseCorrecte: 'turque',
    explication: 'Exception : turc devient turque au féminin.',
  },
];

export const EX_ORIGINE: ExerciceOrigine[] = [
  {
    id: 'or1',
    personne: 'Jean-Paul',
    villeEtPays: 'Bruxelles, Belgique',
    genre: 'masculin',
    pronom: 'Il',
    reponseCorrecte: 'belge',
    explication: 'Belgique → belge (identique au masculin et au féminin).',
  },
  {
    id: 'or2',
    personne: 'George',
    villeEtPays: 'Londres, Angleterre',
    genre: 'masculin',
    pronom: 'Il',
    reponseCorrecte: 'anglais',
    explication: 'George (masculin) + Angleterre → anglais.',
  },
  {
    id: 'or3',
    personne: 'Margaret',
    villeEtPays: 'Angleterre',
    genre: 'féminin',
    pronom: 'Elle',
    reponseCorrecte: 'anglaise',
    explication: 'Margaret (féminin) + Angleterre → anglaise.',
  },
  {
    id: 'or4',
    personne: 'Carole',
    villeEtPays: 'Californie, États-Unis',
    genre: 'féminin',
    pronom: 'Elle',
    reponseCorrecte: 'américaine',
    explication: 'Carole (féminin) + États-Unis → américaine.',
  },
  {
    id: 'or5',
    personne: 'Djada',
    villeEtPays: 'Tunisie',
    genre: 'féminin',
    pronom: 'Elle',
    reponseCorrecte: 'tunisienne',
    explication: 'Djada (féminin) + Tunisie → tunisienne (-ien → -ienne).',
  },
  {
    id: 'or6',
    personne: 'Ingrid',
    villeEtPays: 'Stockholm, Suède',
    genre: 'féminin',
    pronom: 'Elle',
    reponseCorrecte: 'suédoise',
    explication: 'Ingrid (féminin) + Suède → suédoise (avec é).',
  },
  {
    id: 'or7',
    personne: 'Hans',
    villeEtPays: 'Berlin, Allemagne',
    genre: 'masculin',
    pronom: 'Il',
    reponseCorrecte: 'allemand',
    explication: 'Hans (masculin) + Allemagne → allemand.',
  },
  {
    id: 'or8',
    personne: 'Isabel',
    villeEtPays: 'Madrid, Espagne',
    genre: 'féminin',
    pronom: 'Elle',
    reponseCorrecte: 'espagnole',
    explication: 'Isabel (féminin) + Espagne → espagnole.',
  },
];

export const EX_INTRUS: ExerciceIntrus[] = [
  {
    id: 'int1',
    mots: ['mexicain', 'canadienne', 'italienne', 'chine', 'malienne', 'colombien'],
    intrus: 'chine',
    explication: '« chine » est le nom d’un pays, pas un adjectif de nationalité !',
  },
  {
    id: 'int2',
    mots: ['chinois', 'américaine', 'japonais', 'grèce', 'portugaise', 'allemand'],
    intrus: 'grèce',
    explication: '« grèce » est un pays. La nationalité est grec / grecque.',
  },
  {
    id: 'int3',
    mots: ['canadienne', 'mexicain', 'danois', 'europe', 'norvégien', 'japonaise'],
    intrus: 'europe',
    explication: '« europe » est un continent, pas une nationalité !',
  },
  {
    id: 'int4',
    mots: ['avocat', 'professeur', 'médecin', 'français', 'secrétaire', 'dentiste'],
    intrus: 'français',
    explication: '« français » est une nationalité ; les autres mots sont des professions.',
  },
];

export const EX_DEVINETTES: ExerciceDevinette[] = [
  {
    id: 'dev1',
    type: 'simple',
    indice: 'Elle travaille à l’hôpital et s’occupe des malades.',
    phraseDebut: 'Elle est',
    reponse1: 'infirmière',
    explication: 'À l’hôpital, au féminin, c’est une infirmière.',
  },
  {
    id: 'dev2',
    type: 'simple',
    indice: 'Il ou elle prend des photos avec un appareil photo.',
    phraseDebut: 'Il ou elle est',
    reponse1: 'photographe',
    explication: 'C’est le ou la photographe.',
  },
  {
    id: 'dev3',
    type: 'simple',
    indice: 'Elle vend des médicaments à la pharmacie.',
    phraseDebut: 'Elle est',
    reponse1: 'pharmacienne',
    explication: 'Au féminin, pharmacien devient pharmacienne.',
  },
  {
    id: 'dev4',
    type: 'double',
    indice: 'Sabrina vient d’Espagne et écrit des articles pour un journal.',
    phraseDebut: 'Elle est',
    reponse1: 'espagnole',
    reponse2: 'journaliste',
    explication: 'Espagne (féminin) → espagnole ; écrire des articles → journaliste.',
  },
  {
    id: 'dev5',
    type: 'double',
    indice: 'Igor vient de Russie et crée des programmes sur ordinateur.',
    phraseDebut: 'Il est',
    reponse1: 'russe',
    reponse2: 'informaticien',
    explication: 'Russie → russe ; programmes sur ordinateur → informaticien.',
  },
];

export const EX_PRODUCTION_GUIDEE: ExerciceProduction[] = [
  {
    id: 'prod-marco',
    personnage: 'Marco',
    ville: 'Rome',
    paysAvecArticle: "l'Italie",
    prepositionPays: 'en Italie',
    pronom: 'Il',
    nationalite: 'italien',
    profession: 'comédien',
    phraseAttendue:
      'Marco habite à Rome, en Italie. Il est italien et il est comédien.',
    motsClesObligatoires: ['marco', 'rome', 'en italie', 'italien', 'comédien'],
  },
  {
    id: 'prod-sabrina',
    personnage: 'Sabrina',
    ville: 'Madrid',
    paysAvecArticle: "l'Espagne",
    prepositionPays: 'en Espagne',
    pronom: 'Elle',
    nationalite: 'espagnole',
    profession: 'journaliste',
    phraseAttendue:
      'Sabrina habite à Madrid, en Espagne. Elle est espagnole et elle est journaliste.',
    motsClesObligatoires: [
      'sabrina',
      'madrid',
      'en espagne',
      'espagnole',
      'journaliste',
    ],
  },
  {
    id: 'prod-adriana',
    personnage: 'Adriana',
    ville: 'Prague',
    paysAvecArticle: 'la République tchèque',
    prepositionPays: 'en République tchèque',
    pronom: 'Elle',
    nationalite: 'tchèque',
    profession: 'photographe',
    phraseAttendue:
      'Adriana habite à Prague, en République tchèque. Elle est tchèque et elle est photographe.',
    motsClesObligatoires: [
      'adriana',
      'prague',
      'république tchèque',
      'tchèque',
      'photographe',
    ],
  },
];

export const EX_PLURIEL_TRANSFORMER: ExercicePlurielTransformer[] = [
  {
    id: 'pt1',
    singulier: 'un étudiant italien',
    reponseCorrecte: 'des étudiants italiens',
    explication: 'un → des, étudiant → étudiants, italien → italiens.',
  },
  {
    id: 'pt2',
    singulier: 'une étudiante italienne',
    reponseCorrecte: 'des étudiantes italiennes',
    explication: 'Au féminin pluriel, on ajoute -s : italiennes.',
  },
  {
    id: 'pt3',
    singulier: 'un garçon français',
    reponseCorrecte: 'des garçons français',
    explication: '« français » finit déjà par -s : il ne change pas au masculin pluriel !',
  },
  {
    id: 'pt4',
    singulier: 'une fille française',
    reponseCorrecte: 'des filles françaises',
    explication: 'Au féminin pluriel, française prend un -s → françaises (-es).',
  },
  {
    id: 'pt5',
    singulier: 'un garçon japonais',
    reponseCorrecte: 'des garçons japonais',
    explication: '« japonais » finit déjà par -s : il reste japonais.',
  },
  {
    id: 'pt6',
    singulier: 'une amie grecque',
    reponseCorrecte: 'des amies grecques',
    explication: 'une → des, amie → amies, grecque → grecques.',
  },
];

export const EX_PLURIEL_CHOIX: ExercicePlurielChoix[] = [
  {
    id: 'pc1',
    phraseDebut: 'Mes amies sont',
    indice: '(italien)',
    options: ['italien', 'italienne', 'italiens', 'italiennes'],
    reponseCorrecte: 'italiennes',
    explication: '« Mes amies » = féminin pluriel → « italiennes » (-es).',
  },
  {
    id: 'pc2',
    phraseDebut: 'Les garçons sont',
    indice: '(français)',
    options: ['français', 'française', 'françaises', 'françoises'],
    reponseCorrecte: 'français',
    explication: '« français » finit déjà par -s, donc il ne change pas au masculin pluriel.',
  },
  {
    id: 'pc3',
    phraseDebut: 'Paul et Léo sont',
    indice: '(belge)',
    options: ['belge', 'belges', 'belgiques', 'belgiens'],
    reponseCorrecte: 'belges',
    explication: 'Deux garçons = masculin pluriel → « belges ».',
  },
  {
    id: 'pc4',
    phraseDebut: 'Mes cousines sont',
    indice: '(japonais)',
    options: ['japonais', 'japonaise', 'japonaises', 'japonaisses'],
    reponseCorrecte: 'japonaises',
    explication: '« Mes cousines » = féminin pluriel → « japonaises » (-es).',
  },
  {
    id: 'pc5',
    phraseDebut: 'Mes tantes sont',
    indice: '(turc)',
    options: ['turc', 'turcs', 'turque', 'turques'],
    reponseCorrecte: 'turques',
    explication: 'Féminin singulier « turque » → féminin pluriel « turques ».',
  },
  {
    id: 'pc6',
    phraseDebut: 'Lucas et Emma sont',
    indice: '(espagnol)',
    options: ['espagnol', 'espagnole', 'espagnols', 'espagnoles'],
    reponseCorrecte: 'espagnols',
    explication: 'Un garçon + une fille = accord au masculin pluriel → « espagnols ».',
  },
];

export const EX_PLURIEL_DRAG_TILES = ['-s', '-es', 'Ø (rien)', '-iennes', '-ques'];

export const EX_PLURIEL_DRAG: ExercicePlurielDrag[] = [
  {
    id: 'pd1',
    debutMot: 'Des garçons français',
    terminaisonAttendue: 'Ø (rien)',
    contexte: 'Masculin pluriel : « français » finit déjà par -s.',
    explication: 'On n’ajoute rien quand le masculin finit déjà par -s.',
  },
  {
    id: 'pd2',
    debutMot: 'Des étudiantes ital',
    terminaisonAttendue: '-iennes',
    contexte: 'Féminin pluriel de « italien ».',
    explication: 'italien → italienne → itali + -iennes = italiennes.',
  },
  {
    id: 'pd3',
    debutMot: 'Des amis canadien',
    terminaisonAttendue: '-s',
    contexte: 'Masculin pluriel de « canadien ».',
    explication: 'Au masculin pluriel, on ajoute -s → canadiens.',
  },
  {
    id: 'pd4',
    debutMot: 'Des filles tur',
    terminaisonAttendue: '-ques',
    contexte: 'Féminin pluriel de « turc ».',
    explication: 'turc → turque → tur + -ques = turques.',
  },
  {
    id: 'pd5',
    debutMot: 'Des journalistes belges / suiss',
    terminaisonAttendue: '-es',
    contexte: 'Féminin pluriel de « suisse » (suiss + -es = suisses).',
    explication: 'Le féminin pluriel se termine par -es → suisses.',
  },
];

export const PERSONNAGES_IDENTITE = [
  { id: 'leo', nom: 'Léo', genre: 'masculin' as const, pronom: 'Il' as const },
  { id: 'clara', nom: 'Clara', genre: 'féminin' as const, pronom: 'Elle' as const },
  { id: 'noah', nom: 'Noah', genre: 'masculin' as const, pronom: 'Il' as const },
  { id: 'maya', nom: 'Maya', genre: 'féminin' as const, pronom: 'Elle' as const },
  { id: 'sofia', nom: 'Sofia', genre: 'féminin' as const, pronom: 'Elle' as const },
  { id: 'hugo', nom: 'Hugo', genre: 'masculin' as const, pronom: 'Il' as const },
];
