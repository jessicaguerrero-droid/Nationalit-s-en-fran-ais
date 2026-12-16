/**
 * Fichier de données : Section Compréhension écrite (niveau A1.2)
 * L'enseignante peut modifier les textes, définitions et questions ici.
 */

export interface GlossaireMot {
  mot: string;
  definition: string;
}

export interface MotDefinitionItem {
  id: string;
  mot: string;
  lettreAttendue: string;
  definitionAttendue: string;
}

export interface DefinitionOption {
  lettre: string;
  texte: string;
}

export interface PhraseACompleter {
  id: string;
  avant: string;
  apres: string;
  reponseAttendue: string;
}

export interface VraiFauxItem {
  id: string;
  affirmation: string;
  reponse: 'Vrai' | 'Faux';
  justification: string;
}

export interface QuestionOuverteItem {
  id: string;
  numero: number;
  question: string;
  reponseModele: string;
}

export interface QuestionPersonnelleItem {
  id: string;
  numero: number;
  question: string;
  aides: string[];
}

export interface NationaliteDansTexte {
  /** Forme exacte écrite dans le texte (en minuscule) */
  mot: string;
  genre: 'masculin' | 'féminin';
  nombre: 'singulier' | 'pluriel';
}

export interface QuestionQCM {
  id: string;
  question: string;
  options: string[];
  reponseCorrecte: string;
  explication: string;
}

export interface TexteOriginalA12 {
  id: string;
  titre: string;
  theme: string;
  icone: string;
  /** Paragraphe du texte (60 à 100 mots, présent de l'indicatif) */
  contenu: string;
  glossaire: GlossaireMot[];
  nationalites: NationaliteDansTexte[];
  qcm: QuestionQCM[];
  vraiFaux: VraiFauxItem[];
}

/**
 * ============================================================================
 * DOCUMENT A : LA GUADELOUPE (texte exact)
 * ============================================================================
 */

export const GUADELOUPE_PARAGRAPHES: string[] = [
  "La Guadeloupe est un département français situé dans les Caraïbes. Elle se compose de deux îles principales : Basse-Terre et Grande-Terre, ainsi que de plusieurs petites îles voisines. Elle est connue pour ses plages paradisiaques, sa mer turquoise, sa forêt tropicale et son volcan actif : la Soufrière.",
  "La capitale de la Guadeloupe est Basse-Terre. Elle se trouve sur l'île du même nom, au pied du volcan de la Soufrière. C'est une petite ville tranquille avec de beaux bâtiments coloniaux et un marché coloré. On y trouve aussi le palais de justice, la préfecture et la cathédrale Notre-Dame-de-Guadeloupe. Même si Pointe-à-Pitre est plus grande et plus animée, Basse-Terre reste la capitale administrative.",
  "Le climat y est tropical, avec une saison sèche et une saison humide. Les températures sont agréables toute l'année, ce qui attire de nombreux touristes.",
  "Les habitants de la Guadeloupe sont appelés les Guadeloupéens. Ils parlent français, mais aussi créole. La culture locale est très riche, influencée par les traditions africaines, européennes et indiennes. La musique, comme le zouk, joue un rôle important dans la vie quotidienne.",
  "La cuisine guadeloupéenne est délicieuse. On y trouve des plats épicés comme le colombo, le bokit, ou encore le poulet boucané. Les fruits tropicaux comme la mangue, l'ananas et la goyave sont très présents.",
  "Enfin, la Guadeloupe est aussi une destination idéale pour les amateurs de nature et de randonnée. Le parc national de la Guadeloupe est un endroit protégé qui abrite une biodiversité incroyable.",
];

export const GUADELOUPE_GLOSSAIRE: GlossaireMot[] = [
  {
    mot: 'paradisiaques',
    definition: 'Magnifiques, très belles comme un paradis.',
  },
  {
    mot: 'volcan',
    definition: 'Montagne pouvant produire de la lave.',
  },
  {
    mot: 'coloniaux',
    definition: 'Anciens bâtiments construits à l’époque des colonies.',
  },
  {
    mot: 'humide',
    definition: 'Quand il pleut beaucoup et que l’air a de l’eau.',
  },
  {
    mot: 'créole',
    definition: "Langue parlée dans certaines régions d'outre-mer.",
  },
  {
    mot: 'épicés',
    definition: 'Très relevés au goût (avec des épices).',
  },
  {
    mot: 'randonnée',
    definition: 'Longue promenade à pied dans la nature.',
  },
  {
    mot: 'biodiversité',
    definition: 'Toutes les plantes et tous les animaux d’un lieu.',
  },
];

export const GUADELOUPE_DEFINITIONS_OPTIONS: DefinitionOption[] = [
  {
    lettre: 'a',
    texte: "langue parlée dans certaines régions d'outre-mer",
  },
  {
    lettre: 'b',
    texte: 'espace naturel protégé',
  },
  {
    lettre: 'c',
    texte: 'très relevé au goût',
  },
  {
    lettre: 'd',
    texte: "terre entourée d'eau",
  },
  {
    lettre: 'e',
    texte: 'montagne pouvant produire de la lave',
  },
];

export const GUADELOUPE_ASSOCIER: MotDefinitionItem[] = [
  {
    id: 'ga1',
    mot: '1. un volcan',
    lettreAttendue: 'e',
    definitionAttendue: 'montagne pouvant produire de la lave',
  },
  {
    id: 'ga2',
    mot: '2. une île',
    lettreAttendue: 'd',
    definitionAttendue: "terre entourée d'eau",
  },
  {
    id: 'ga3',
    mot: '3. un parc national',
    lettreAttendue: 'b',
    definitionAttendue: 'espace naturel protégé',
  },
  {
    id: 'ga4',
    mot: '4. épicé',
    lettreAttendue: 'c',
    definitionAttendue: 'très relevé au goût',
  },
  {
    id: 'ga5',
    mot: '5. créole',
    lettreAttendue: 'a',
    definitionAttendue: "langue parlée dans certaines régions d'outre-mer",
  },
];

export const GUADELOUPE_MOTS_A_COMPLETER = [
  'touristes',
  'volcan',
  'créole',
  'tropical',
  'zouk',
];

export const GUADELOUPE_COMPLETER: PhraseACompleter[] = [
  {
    id: 'gc1',
    avant: '1. Les habitants parlent français, mais ils parlent aussi',
    apres: '.',
    reponseAttendue: 'créole',
  },
  {
    id: 'gc2',
    avant: '2. En Guadeloupe, le climat est',
    apres: ', avec une saison sèche et une saison humide.',
    reponseAttendue: 'tropical',
  },
  {
    id: 'gc3',
    avant: '3. La Soufrière est un',
    apres: 'actif très connu.',
    reponseAttendue: 'volcan',
  },
  {
    id: 'gc4',
    avant: "4. Les températures agréables attirent de nombreux",
    apres: 'toute l’année.',
    reponseAttendue: 'touristes',
  },
  {
    id: 'gc5',
    avant: '5. La musique locale, comme le',
    apres: ', est très importante dans la vie quotidienne.',
    reponseAttendue: 'zouk',
  },
];

export const GUADELOUPE_VRAI_FAUX: VraiFauxItem[] = [
  {
    id: 'gvf1',
    affirmation: "1. La Guadeloupe est située dans l'océan Pacifique.",
    reponse: 'Faux',
    justification: 'La Guadeloupe est située dans les Caraïbes.',
  },
  {
    id: 'gvf2',
    affirmation: "2. Elle est composée d'une seule île.",
    reponse: 'Faux',
    justification:
      'Elle se compose de deux îles principales (Basse-Terre et Grande-Terre) et de petites îles voisines.',
  },
  {
    id: 'gvf3',
    affirmation: '3. Il y a un volcan actif.',
    reponse: 'Vrai',
    justification: 'Oui, c’est le volcan de la Soufrière.',
  },
  {
    id: 'gvf4',
    affirmation: "4. Le climat est agréable toute l'année.",
    reponse: 'Vrai',
    justification: 'Le texte dit que les températures sont agréables toute l’année.',
  },
  {
    id: 'gvf5',
    affirmation: '5. Les habitants parlent seulement le créole.',
    reponse: 'Faux',
    justification: 'Ils parlent français et créole.',
  },
];

export const GUADELOUPE_QUESTIONS_OUVERTES: QuestionOuverteItem[] = [
  {
    id: 'gqo1',
    numero: 1,
    question: 'Où se trouve la Guadeloupe ?',
    reponseModele: 'La Guadeloupe se trouve dans les Caraïbes.',
  },
  {
    id: 'gqo2',
    numero: 2,
    question: 'Quelles sont les deux îles principales ?',
    reponseModele:
      'Les deux îles principales sont Basse-Terre et Grande-Terre.',
  },
  {
    id: 'gqo3',
    numero: 3,
    question: 'Quel est le nom du volcan actif ?',
    reponseModele: 'Le volcan actif s’appelle la Soufrière.',
  },
  {
    id: 'gqo4',
    numero: 4,
    question: 'Quelles langues parle-t-on ?',
    reponseModele: 'On parle français et créole.',
  },
  {
    id: 'gqo5',
    numero: 5,
    question: 'Quels sont trois plats typiques ?',
    reponseModele:
      'Trois plats typiques sont le colombo, le bokit et le poulet boucané.',
  },
];

export const GUADELOUPE_QUESTIONS_PERSONNELLES: QuestionPersonnelleItem[] = [
  {
    id: 'gqp6',
    numero: 6,
    question: 'Avez-vous déjà visité une île ?',
    aides: ["Oui, j'ai déjà visité...", "Non, je n'ai jamais visité d'île."],
  },
  {
    id: 'gqp7',
    numero: 7,
    question: 'Aimez-vous la cuisine épicée ?',
    aides: ["J'aime la cuisine épicée parce que...", "Je n'aime pas la cuisine épicée."],
  },
  {
    id: 'gqp8',
    numero: 8,
    question: 'Aimeriez-vous visiter la Guadeloupe ?',
    aides: [
      "Oui, j'aimerais visiter la Guadeloupe pour voir...",
      'Oui, parce que...',
    ],
  },
  {
    id: 'gqp9',
    numero: 9,
    question: 'Quelle est votre musique préférée, est-elle similaire au zouk ?',
    aides: [
      'Ma musique préférée est...',
      'Elle est similaire / différente parce que...',
    ],
  },
  {
    id: 'gqp10',
    numero: 10,
    question: 'Préférez-vous la mer ou la montagne ?',
    aides: ['Je préfère la mer parce que...', 'Je préfère la montagne parce que...'],
  },
];

/**
 * ============================================================================
 * DOCUMENT B : 6 TEXTES ORIGINAUX DE NIVEAU A1.2
 * ============================================================================
 */

export const TEXTES_ORIGINAUX: TexteOriginalA12[] = [
  {
    id: 't1-presenter',
    titre: 'Bonjour de Lyon !',
    theme: 'Se présenter',
    icone: '👋',
    contenu:
      "Bonjour ! Je m'appelle Nadia et j'ai vingt-cinq ans. J'habite à Lyon, en France, mais je suis algérienne. Je suis infirmière à l'hôpital. Mon frère Karim habite à Montréal, au Canada. Il est canadien et il travaille comme informaticien. Ma meilleure amie s'appelle Sofia. Elle vient de Madrid. Elle est espagnole et elle est photographe. Mes parents sont très gentils et ils sont algériens. J'aime beaucoup voyager avec eux !",
    glossaire: [
      { mot: 'infirmière', definition: 'Personne qui s’occupe des malades à l’hôpital.' },
      { mot: 'informaticien', definition: 'Personne qui travaille avec les ordinateurs.' },
      { mot: 'meilleure', definition: 'La plus proche, la plus aimée.' },
      { mot: 'voyager', definition: 'Visiter d’autres villes ou d’autres pays.' },
    ],
    nationalites: [
      { mot: 'algérienne', genre: 'féminin', nombre: 'singulier' },
      { mot: 'canadien', genre: 'masculin', nombre: 'singulier' },
      { mot: 'espagnole', genre: 'féminin', nombre: 'singulier' },
      { mot: 'algériens', genre: 'masculin', nombre: 'pluriel' },
    ],
    qcm: [
      {
        id: 't1-q1',
        question: 'Où habite Nadia ?',
        options: ['À Madrid', 'À Montréal', 'À Lyon', 'À Alger'],
        reponseCorrecte: 'À Lyon',
        explication: 'Le texte dit : « J’habite à Lyon, en France ».',
      },
      {
        id: 't1-q2',
        question: 'Quelle est la profession de Nadia ?',
        options: ['Photographe', 'Infirmière', 'Informaticienne', 'Vendeuse'],
        reponseCorrecte: 'Infirmière',
        explication: 'Nadia dit : « Je suis infirmière à l’hôpital ».',
      },
      {
        id: 't1-q3',
        question: 'De quelle nationalité est Sofia ?',
        options: ['Canadienne', 'Française', 'Espagnole', 'Algérienne'],
        reponseCorrecte: 'Espagnole',
        explication: 'Sofia vient de Madrid, elle est espagnole.',
      },
      {
        id: 't1-q4',
        question: 'Quelle est la nationalité de Karim ?',
        options: ['canadien', 'français', 'espagnol', 'marocain'],
        reponseCorrecte: 'canadien',
        explication: 'Karim habite à Montréal et il est canadien.',
      },
    ],
    vraiFaux: [
      {
        id: 't1-vf1',
        affirmation: 'Nadia est française.',
        reponse: 'Faux',
        justification: 'Elle habite en France, mais elle est algérienne.',
      },
      {
        id: 't1-vf2',
        affirmation: 'Karim est informaticien.',
        reponse: 'Vrai',
        justification: 'Le texte dit : « il travaille comme informaticien ».',
      },
      {
        id: 't1-vf3',
        affirmation: 'Les parents de Nadia sont espagnols.',
        reponse: 'Faux',
        justification: 'Ils sont algériens.',
      },
    ],
  },
  {
    id: 't2-correspondant',
    titre: 'Mon ami Kenji',
    theme: 'Un correspondant étranger',
    icone: '✉️',
    contenu:
      "Salut ! Je m'appelle Lucas et je suis belge. J'ai douze ans. Cette année, j'ai un correspondant étranger. Il s'appelle Kenji et il habite à Kyoto, au Japon. Il est japonais. Sa sœur Yumi est étudiante à l'université, elle est japonaise aussi. Kenji aime le football et les jeux vidéo. Sa mère est suisse et son père est japonais. Chaque semaine, nous écrivons des messages en français. En juillet, mes cousins belges et moi visitons le Japon !",
    glossaire: [
      { mot: 'correspondant', definition: 'Ami d’un autre pays à qui on écrit des lettres ou messages.' },
      { mot: 'étranger', definition: 'Qui vient d’un autre pays.' },
      { mot: 'étudiante', definition: 'Jeune femme qui apprend à l’université.' },
      { mot: 'semaine', definition: 'Période de sept jours (du lundi au dimanche).' },
    ],
    nationalites: [
      { mot: 'belge', genre: 'masculin', nombre: 'singulier' },
      { mot: 'japonais', genre: 'masculin', nombre: 'singulier' },
      { mot: 'japonaise', genre: 'féminin', nombre: 'singulier' },
      { mot: 'suisse', genre: 'féminin', nombre: 'singulier' },
      { mot: 'belges', genre: 'masculin', nombre: 'pluriel' },
    ],
    qcm: [
      {
        id: 't2-q1',
        question: 'Quel âge a Lucas ?',
        options: ['10 ans', '12 ans', '14 ans', '20 ans'],
        reponseCorrecte: '12 ans',
        explication: 'Lucas écrit : « J’ai douze ans ».',
      },
      {
        id: 't2-q2',
        question: 'Où habite Kenji ?',
        options: ['En Belgique', 'En Suisse', 'Au Japon', 'En France'],
        reponseCorrecte: 'Au Japon',
        explication: 'Il habite à Kyoto, au Japon.',
      },
      {
        id: 't2-q3',
        question: 'Quelle est la nationalité de la mère de Kenji ?',
        options: ['Japonaise', 'Belge', 'Suisse', 'Française'],
        reponseCorrecte: 'Suisse',
        explication: 'Le texte dit : « Sa mère est suisse ».',
      },
      {
        id: 't2-q4',
        question: 'Que fait Lucas en juillet ?',
        options: [
          'Il visite le Japon.',
          'Il va à l’université.',
          'Il joue au tennis.',
          'Il déménage en Suisse.',
        ],
        reponseCorrecte: 'Il visite le Japon.',
        explication: 'En juillet, ses cousins belges et lui visitent le Japon.',
      },
    ],
    vraiFaux: [
      {
        id: 't2-vf1',
        affirmation: 'Lucas et Kenji parlent ensemble en japonais.',
        reponse: 'Faux',
        justification: 'Ils écrivent des messages en français.',
      },
      {
        id: 't2-vf2',
        affirmation: 'Yumi est la sœur de Kenji.',
        reponse: 'Vrai',
        justification: 'Le texte dit : « Sa sœur Yumi est étudiante ».',
      },
      {
        id: 't2-vf3',
        affirmation: 'Les cousins de Lucas sont japonais.',
        reponse: 'Faux',
        justification: 'Le texte parle de « mes cousins belges ».',
      },
    ],
  },
  {
    id: 't3-classe',
    titre: 'Bienvenue en 5e B !',
    theme: 'La classe internationale du collège',
    icone: '🏫',
    contenu:
      "Dans ma classe au collège, il y a des élèves de beaucoup de pays ! Moi, je suis française et j'habite à Bordeaux. Mon voisin de table s'appelle Matteo : il est italien et il parle vite. Devant nous, Minh est coréenne et elle dessine très bien. À côté de la fenêtre, Liam et Noah viennent de Londres : ils sont anglais. Notre professeure de musique est portugaise. Nous sommes différents, mais nous sommes tous amis !",
    glossaire: [
      { mot: 'collège', definition: 'École pour les élèves de 11 à 15 ans.' },
      { mot: 'voisin', definition: 'Personne assise ou qui habite juste à côté.' },
      { mot: 'dessine', definition: 'Fait des images avec un crayon.' },
      { mot: 'fenêtre', definition: 'Ouverture vitrée dans le mur pour voir dehors.' },
    ],
    nationalites: [
      { mot: 'française', genre: 'féminin', nombre: 'singulier' },
      { mot: 'italien', genre: 'masculin', nombre: 'singulier' },
      { mot: 'coréenne', genre: 'féminin', nombre: 'singulier' },
      { mot: 'anglais', genre: 'masculin', nombre: 'pluriel' },
      { mot: 'portugaise', genre: 'féminin', nombre: 'singulier' },
    ],
    qcm: [
      {
        id: 't3-q1',
        question: 'Quelle est la nationalité de Matteo ?',
        options: ['Français', 'Italien', 'Anglais', 'Portugais'],
        reponseCorrecte: 'Italien',
        explication: 'Matteo est italien.',
      },
      {
        id: 't3-q2',
        question: 'Qu’est-ce que Minh fait très bien ?',
        options: ['Elle chante', 'Elle court', 'Elle dessine', 'Elle cuisine'],
        reponseCorrecte: 'Elle dessine',
        explication: 'Le texte dit : « Minh est coréenne et elle dessine très bien ».',
      },
      {
        id: 't3-q3',
        question: 'D’où viennent Liam et Noah ?',
        options: ['De Rome', 'De Séoul', 'De Lisbonne', 'De Londres'],
        reponseCorrecte: 'De Londres',
        explication: 'Liam et Noah viennent de Londres, ils sont anglais.',
      },
    ],
    vraiFaux: [
      {
        id: 't3-vf1',
        affirmation: 'La narratrice habite à Bordeaux.',
        reponse: 'Vrai',
        justification: 'Elle dit : « je suis française et j’habite à Bordeaux ».',
      },
      {
        id: 't3-vf2',
        affirmation: 'La professeure de musique est coréenne.',
        reponse: 'Faux',
        justification: 'Elle est portugaise.',
      },
      {
        id: 't3-vf3',
        affirmation: 'Liam et Noah sont anglais.',
        reponse: 'Vrai',
        justification: 'Ils viennent de Londres : ils sont anglais.',
      },
    ],
  },
  {
    id: 't4-famille',
    titre: 'Une grande famille',
    theme: 'Une famille internationale',
    icone: '👨‍👩‍👧‍👦',
    contenu:
      "Je m'appelle Maya et j'ai une famille très internationale. Mon père est marocain : il est architecte à Casablanca. Ma mère est canadienne et elle est dentiste. Ma tante Elena habite à Athènes, en Grèce. Elle est grecque et elle est médecin. Mon oncle Lukas est allemand : il aime la musique et il est ingénieur. Pendant les vacances d'été, mes deux cousines grecques viennent chez nous. À la maison, nous préparons de délicieux repas ensemble !",
    glossaire: [
      { mot: 'architecte', definition: 'Personne qui dessine les plans des maisons.' },
      { mot: 'dentiste', definition: 'Médecin qui soigne les dents.' },
      { mot: 'ingénieur', definition: 'Personne qui conçoit des machines ou des constructions.' },
      { mot: 'repas', definition: 'Ce qu’on mange (petit-déjeuner, déjeuner, dîner).' },
    ],
    nationalites: [
      { mot: 'marocain', genre: 'masculin', nombre: 'singulier' },
      { mot: 'canadienne', genre: 'féminin', nombre: 'singulier' },
      { mot: 'grecque', genre: 'féminin', nombre: 'singulier' },
      { mot: 'allemand', genre: 'masculin', nombre: 'singulier' },
      { mot: 'grecques', genre: 'féminin', nombre: 'pluriel' },
    ],
    qcm: [
      {
        id: 't4-q1',
        question: 'Quel est le métier du père de Maya ?',
        options: ['Médecin', 'Dentiste', 'Architecte', 'Ingénieur'],
        reponseCorrecte: 'Architecte',
        explication: 'Son père est architecte à Casablanca.',
      },
      {
        id: 't4-q2',
        question: 'Où habite sa tante Elena ?',
        options: ['Au Maroc', 'En Grèce', 'En Allemagne', 'Au Canada'],
        reponseCorrecte: 'En Grèce',
        explication: 'Elle habite à Athènes, en Grèce.',
      },
      {
        id: 't4-q3',
        question: 'Quelle est la nationalité de l’oncle Lukas ?',
        options: ['allemand', 'marocain', 'grec', 'canadien'],
        reponseCorrecte: 'allemand',
        explication: 'Mon oncle Lukas est allemand.',
      },
      {
        id: 't4-q4',
        question: 'Qui vient chez Maya pendant les vacances d’été ?',
        options: [
          'Ses deux cousines grecques',
          'Ses amis canadiens',
          'Son oncle allemand',
          'Sa tante',
        ],
        reponseCorrecte: 'Ses deux cousines grecques',
        explication: 'Pendant l’été, ses deux cousines grecques viennent chez eux.',
      },
    ],
    vraiFaux: [
      {
        id: 't4-vf1',
        affirmation: 'La mère de Maya est dentiste.',
        reponse: 'Vrai',
        justification: 'Le texte dit : « Ma mère est canadienne et elle est dentiste ».',
      },
      {
        id: 't4-vf2',
        affirmation: 'La tante Elena est infirmière.',
        reponse: 'Faux',
        justification: 'Elena est médecin.',
      },
      {
        id: 't4-vf3',
        affirmation: 'Les cousines de Maya sont allemandes.',
        reponse: 'Faux',
        justification: 'Elles sont grecques.',
      },
    ],
  },
  {
    id: 't5-football',
    titre: "L'équipe des Étoiles",
    theme: 'Une équipe de football internationale',
    icone: '⚽',
    contenu:
      "Le samedi matin, je joue dans une équipe de football au stade de la ville. Notre équipe est très internationale ! Le gardien s'appelle Diego : il vient de Colombie, il est colombien. Notre capitaine est sénégalaise, elle s'appelle Aminata et elle court très vite. Les deux défenseurs, Tiago et Bruno, sont portugais. À l'attaque, Léa est suisse et Hugo est turc. Avec notre entraîneur brésilien, nous gagnons souvent les matchs !",
    glossaire: [
      { mot: 'stade', definition: 'Grand terrain pour faire du sport.' },
      { mot: 'gardien', definition: 'Joueur qui protège le but au football.' },
      { mot: 'capitaine', definition: 'Chef ou cheffe d’une équipe de sport.' },
      { mot: 'entraîneur', definition: 'Personne qui prépare et aide les sportifs.' },
    ],
    nationalites: [
      { mot: 'colombien', genre: 'masculin', nombre: 'singulier' },
      { mot: 'sénégalaise', genre: 'féminin', nombre: 'singulier' },
      { mot: 'portugais', genre: 'masculin', nombre: 'pluriel' },
      { mot: 'suisse', genre: 'féminin', nombre: 'singulier' },
      { mot: 'turc', genre: 'masculin', nombre: 'singulier' },
      { mot: 'brésilien', genre: 'masculin', nombre: 'singulier' },
    ],
    qcm: [
      {
        id: 't5-q1',
        question: 'Quand joue l’équipe ?',
        options: [
          'Le mercredi soir',
          'Le samedi matin',
          'Le dimanche après-midi',
          'Le vendredi matin',
        ],
        reponseCorrecte: 'Le samedi matin',
        explication: 'La première phrase dit : « Le samedi matin, je joue... »',
      },
      {
        id: 't5-q2',
        question: 'Qui est la capitaine de l’équipe ?',
        options: ['Léa', 'Diego', 'Aminata', 'Tiago'],
        reponseCorrecte: 'Aminata',
        explication: 'Notre capitaine est sénégalaise, elle s’appelle Aminata.',
      },
      {
        id: 't5-q3',
        question: 'De quelle nationalité sont Tiago et Bruno ?',
        options: ['Brésiliens', 'Portugais', 'Colombiens', 'Turcs'],
        reponseCorrecte: 'Portugais',
        explication: 'Les deux défenseurs, Tiago et Bruno, sont portugais.',
      },
      {
        id: 't5-q4',
        question: 'Quelle est la nationalité de l’entraîneur ?',
        options: ['brésilien', 'suisse', 'turc', 'sénégalais'],
        reponseCorrecte: 'brésilien',
        explication: 'Le texte mentionne « notre entraîneur brésilien ».',
      },
    ],
    vraiFaux: [
      {
        id: 't5-vf1',
        affirmation: 'Diego est colombien.',
        reponse: 'Vrai',
        justification: 'Il vient de Colombie, il est colombien.',
      },
      {
        id: 't5-vf2',
        affirmation: 'Hugo est suisse.',
        reponse: 'Faux',
        justification: 'Léa est suisse et Hugo est turc.',
      },
      {
        id: 't5-vf3',
        affirmation: 'L’équipe gagne souvent les matchs.',
        reponse: 'Vrai',
        justification: 'La dernière phrase dit : « nous gagnons souvent les matchs ! »',
      },
    ],
  },
  {
    id: 't6-message',
    titre: 'Salut mon nouveau correspondant !',
    theme: 'Un message pour un nouveau correspondant',
    icone: '💬',
    contenu:
      "Salut ! Je m'appelle Tom et je suis guadeloupéen. J'habite en Guadeloupe, une belle île française. J'ai douze ans et je cherche un correspondant. J'adore le sport, la mer et les bandes dessinées. Dans ma classe, j'ai deux amies mexicaines qui aiment beaucoup la musique. Ma grande sœur est vendeuse dans un magasin de sport et mon père est serveur. Et toi, quel âge as-tu ? Tu es américain, belge ou marocain ? Écris-moi vite !",
    glossaire: [
      { mot: 'île', definition: 'Terre entourée d’eau.' },
      { mot: 'bandes dessinées', definition: 'Livres avec des images et des bulles (BD).' },
      { mot: 'vendeuse', definition: 'Femme qui vend des objets dans un magasin.' },
      { mot: 'serveur', definition: 'Homme qui apporte les plats au restaurant ou au café.' },
    ],
    nationalites: [
      { mot: 'guadeloupéen', genre: 'masculin', nombre: 'singulier' },
      { mot: 'française', genre: 'féminin', nombre: 'singulier' },
      { mot: 'mexicaines', genre: 'féminin', nombre: 'pluriel' },
      { mot: 'américain', genre: 'masculin', nombre: 'singulier' },
      { mot: 'belge', genre: 'masculin', nombre: 'singulier' },
      { mot: 'marocain', genre: 'masculin', nombre: 'singulier' },
    ],
    qcm: [
      {
        id: 't6-q1',
        question: 'Où habite Tom ?',
        options: [
          'Au Mexique',
          'En Guadeloupe',
          'En Belgique',
          'Au Maroc',
        ],
        reponseCorrecte: 'En Guadeloupe',
        explication: 'Tom dit : « J’habite en Guadeloupe » et il est guadeloupéen.',
      },
      {
        id: 't6-q2',
        question: 'Quelles sont les passions de Tom ?',
        options: [
          'La cuisine et les mathématiques',
          'Le sport, la mer et les bandes dessinées',
          'Le théâtre et le piano',
          'Les animaux et la randonnée',
        ],
        reponseCorrecte: 'Le sport, la mer et les bandes dessinées',
        explication: 'Tom écrit : « J’adore le sport, la mer et les bandes dessinées ».',
      },
      {
        id: 't6-q3',
        question: 'Quelle est la profession de sa grande sœur ?',
        options: ['Serveuse', 'Vendeuse', 'Journaliste', 'Pharmacienne'],
        reponseCorrecte: 'Vendeuse',
        explication: 'Sa grande sœur est vendeuse dans un magasin de sport.',
      },
    ],
    vraiFaux: [
      {
        id: 't6-vf1',
        affirmation: 'Tom a deux amies mexicaines dans sa classe.',
        reponse: 'Vrai',
        justification: 'Le texte dit : « Dans ma classe, j’ai deux amies mexicaines ».',
      },
      {
        id: 't6-vf2',
        affirmation: 'Le père de Tom est comptable.',
        reponse: 'Faux',
        justification: 'Son père est serveur.',
      },
      {
        id: 't6-vf3',
        affirmation: 'Tom est déjà sûr de la nationalité du correspondant.',
        reponse: 'Faux',
        justification: 'Il lui demande : « Tu es américain, belge ou marocain ? »',
      },
    ],
  },
];
