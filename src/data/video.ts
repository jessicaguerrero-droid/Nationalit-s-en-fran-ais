/**
 * Fichier de données : Compréhension orale (vidéo + activités d'écoute fr-FR)
 * L'enseignante peut modifier l'identifiant vidéo et toutes les questions ici.
 */

export const VIDEO_KARAN = {
  id: 'PjZutFX-QwE',
  embedUrl: 'https://www.youtube-nocookie.com/embed/PjZutFX-QwE?rel=0',
  titre: 'Karan présente ses amis et ses voisins',
  niveau: 'A1',
  transcription:
    "Bonjour ! Je m'appelle Karan. Je viens d'Inde, donc je suis indien. J'ai des amis de différents pays, et j'adore découvrir leurs cultures. Mon ami Pierre est français. Il habite à Paris, en France. Ma cousine s'appelle Marie. Elle est espagnole et vient de Madrid, en Espagne. J'ai aussi un ami, Marco. Il est italien, et il adore l'Italie et la culture italienne. Mes voisins sont canadiens. Ils habitent à Montréal, au Canada, et ils sont très gentils. Ma professeure de français est belge. Elle vient de Bruxelles, en Belgique. Enfin, mon ami Ahmed est égyptien. Il aime beaucoup parler de son pays, l'Égypte. Moi, j'aime apprendre sur leurs pays. Et vous, vous venez d'où ?",
};

export interface MotAssocierVideo {
  id: string;
  mot: string;
  icone: string;
  lettreAttendue: string;
  definitionAttendue: string;
}

export const ETAPE1_DEFINITIONS = [
  { lettre: 'a', texte: 'habiter près de chez quelqu’un, dans le même immeuble ou quartier' },
  { lettre: 'b', texte: 'personne qui enseigne une matière à l’école' },
  { lettre: 'c', texte: 'vivre dans une ville ou un pays' },
  { lettre: 'd', texte: 'enfant de l’oncle ou de la tante' },
  { lettre: 'e', texte: 'être originaire d’un pays ou d’une ville' },
  { lettre: 'f', texte: 'personne qu’on aime beaucoup et avec qui on passe du temps' },
];

export const ETAPE1_MOTS: MotAssocierVideo[] = [
  {
    id: 'm1',
    mot: 'un ami / une amie',
    icone: '🤝',
    lettreAttendue: 'f',
    definitionAttendue: 'personne qu’on aime beaucoup et avec qui on passe du temps',
  },
  {
    id: 'm2',
    mot: 'un voisin / une voisine',
    icone: '🏘️',
    lettreAttendue: 'a',
    definitionAttendue: 'habiter près de chez quelqu’un, dans le même immeuble ou quartier',
  },
  {
    id: 'm3',
    mot: 'un cousin / une cousine',
    icone: '👨‍👩‍👧',
    lettreAttendue: 'd',
    definitionAttendue: 'enfant de l’oncle ou de la tante',
  },
  {
    id: 'm4',
    mot: 'un professeur / une professeure',
    icone: '👩‍🏫',
    lettreAttendue: 'b',
    definitionAttendue: 'personne qui enseigne une matière à l’école',
  },
  {
    id: 'm5',
    mot: 'habiter',
    icone: '🏠',
    lettreAttendue: 'c',
    definitionAttendue: 'vivre dans une ville ou un pays',
  },
  {
    id: 'm6',
    mot: 'venir de',
    icone: '✈️',
    lettreAttendue: 'e',
    definitionAttendue: 'être originaire d’un pays ou d’une ville',
  },
];

export const ETAPE1_PREDICTION = {
  question: 'Dans cette vidéo, Karan parle…',
  options: [
    'de ses amis et de leurs pays',
    'de sa famille uniquement',
    'de ses vacances à la mer',
  ],
  reponseCorrecte: 'de ses amis et de leurs pays',
};

export const ETAPE2_QUESTIONS = [
  {
    id: 'e2-q1',
    question: '1. Qui parle dans la vidéo ?',
    options: ['Pierre', 'Karan', 'Marco', 'Ahmed'],
    reponseCorrecte: 'Karan',
    explication: 'Il se présente au début : « Bonjour ! Je m’appelle Karan. »',
  },
  {
    id: 'e2-q2',
    question: '2. Karan vient de quel pays ?',
    options: [
      'la France (il est français)',
      "l'Inde (il est indien)",
      "l'Italie (il est italien)",
      'le Canada (il est canadien)',
    ],
    reponseCorrecte: "l'Inde (il est indien)",
    explication: 'Il dit : « Je viens d’Inde, donc je suis indien. »',
  },
  {
    id: 'e2-q3',
    question: '3. Combien de « groupes » de personnes Karan présente-t-il ?',
    options: [
      '3 : Pierre, Marie, Marco',
      '4 : Pierre, Marie, ses voisins, Ahmed',
      '6 : Pierre, Marie, Marco, ses voisins, sa professeure, Ahmed',
      '8 personnes',
    ],
    reponseCorrecte:
      '6 : Pierre, Marie, Marco, ses voisins, sa professeure, Ahmed',
    explication:
      'Il présente 6 groupes : Pierre, Marie, Marco, ses voisins, sa professeure de français et Ahmed.',
  },
];

export interface LigneTableauVideo {
  id: string;
  personne: string;
  relation: string; // '—' si non donné
  ville: string; // '—' si non donné
  pays: string;
  nationalite: string;
}

export const ETAPE3_TABLEAU: LigneTableauVideo[] = [
  {
    id: 'tv-karan',
    personne: 'Karan',
    relation: '—',
    ville: '—',
    pays: "l'Inde",
    nationalite: 'indien',
  },
  {
    id: 'tv-pierre',
    personne: 'Pierre',
    relation: 'ami',
    ville: 'Paris',
    pays: 'la France',
    nationalite: 'français',
  },
  {
    id: 'tv-marie',
    personne: 'Marie',
    relation: 'cousine',
    ville: 'Madrid',
    pays: "l'Espagne",
    nationalite: 'espagnole',
  },
  {
    id: 'tv-marco',
    personne: 'Marco',
    relation: 'ami',
    ville: '—',
    pays: "l'Italie",
    nationalite: 'italien',
  },
  {
    id: 'tv-voisins',
    personne: 'Les voisins',
    relation: 'voisins',
    ville: 'Montréal',
    pays: 'le Canada',
    nationalite: 'canadiens',
  },
  {
    id: 'tv-prof',
    personne: 'La professeure de français',
    relation: 'professeure',
    ville: 'Bruxelles',
    pays: 'la Belgique',
    nationalite: 'belge',
  },
  {
    id: 'tv-ahmed',
    personne: 'Ahmed',
    relation: 'ami',
    ville: '—',
    pays: "l'Égypte",
    nationalite: 'égyptien',
  },
];

export const ETAPE3_OPTIONS_RELATION = ['ami', 'cousine', 'voisins', 'professeure'];
export const ETAPE3_OPTIONS_VILLE = ['Paris', 'Madrid', 'Montréal', 'Bruxelles'];
export const ETAPE3_OPTIONS_PAYS = [
  "l'Inde",
  'la France',
  "l'Espagne",
  "l'Italie",
  'le Canada',
  'la Belgique',
  "l'Égypte",
];
export const ETAPE3_OPTIONS_NATIONALITE = [
  'indien',
  'français',
  'espagnole',
  'italien',
  'canadiens',
  'belge',
  'égyptien',
];

export const ETAPE3_VRAI_FAUX = [
  {
    id: 'vf1',
    affirmation: '1. Karan est français.',
    reponse: 'Faux' as const,
    justificationAttendue: 'Il vient d’Inde, il est indien.',
    optionsJustification: [
      'Il vient d’Inde, il est indien.',
      'Il habite à Montréal, au Canada.',
      'Il vient de Paris, en France.',
    ],
  },
  {
    id: 'vf2',
    affirmation: '2. Pierre habite à Paris.',
    reponse: 'Vrai' as const,
    justificationAttendue: 'Pierre habite à Paris, en France.',
    optionsJustification: [
      'Pierre habite à Paris, en France.',
      'Pierre habite à Madrid, en Espagne.',
      'Pierre habite à Bruxelles.',
    ],
  },
  {
    id: 'vf3',
    affirmation: '3. Marie est la cousine de Karan.',
    reponse: 'Vrai' as const,
    justificationAttendue: 'Karan dit : « Ma cousine s’appelle Marie. »',
    optionsJustification: [
      'Karan dit : « Ma cousine s’appelle Marie. »',
      'Marie est la professeure de Karan.',
      'Marie est la voisine de Karan.',
    ],
  },
  {
    id: 'vf4',
    affirmation: '4. Marco est espagnol.',
    reponse: 'Faux' as const,
    justificationAttendue: 'Marco est italien.',
    optionsJustification: [
      'Marco est italien.',
      'Marco est espagnol.',
      'Marco est égyptien.',
    ],
  },
  {
    id: 'vf5',
    affirmation: '5. Les voisins de Karan habitent à Montréal, au Canada.',
    reponse: 'Vrai' as const,
    justificationAttendue: 'Ils habitent à Montréal, au Canada, et sont canadiens.',
    optionsJustification: [
      'Ils habitent à Montréal, au Canada, et sont canadiens.',
      'Ils habitent à Bruxelles, en Belgique.',
      'Ils habitent à Paris, en France.',
    ],
  },
  {
    id: 'vf6',
    affirmation: '6. La professeure de français est belge.',
    reponse: 'Vrai' as const,
    justificationAttendue: 'Elle vient de Bruxelles, en Belgique, et est belge.',
    optionsJustification: [
      'Elle vient de Bruxelles, en Belgique, et est belge.',
      'Elle vient de Paris et est française.',
      'Elle vient de Madrid et est espagnole.',
    ],
  },
  {
    id: 'vf7',
    affirmation: '7. Ahmed est italien.',
    reponse: 'Faux' as const,
    justificationAttendue: 'Ahmed est égyptien (son pays est l’Égypte).',
    optionsJustification: [
      'Ahmed est égyptien (son pays est l’Égypte).',
      'Ahmed est italien.',
      'Ahmed est canadien.',
    ],
  },
];

export const ETAPE3_TROUS = [
  { id: 'tr1', avant: '1. Mon ami Pierre est', apres: '.', reponse: 'français' },
  {
    id: 'tr2',
    avant: '2. Marie est',
    apres: 'et vient de Madrid.',
    reponse: 'espagnole',
  },
  { id: 'tr3', avant: '3. Mes voisins sont', apres: '.', reponse: 'canadiens' },
  {
    id: 'tr4',
    avant: '4. Ma professeure de français est',
    apres: '.',
    reponse: 'belge',
  },
  { id: 'tr5', avant: '5. Mon ami Ahmed est', apres: '.', reponse: 'égyptien' },
];

export const ETAPE3_ECOUTE_ATTENTIVE = [
  {
    id: 'ea1',
    indice: 'Karan parle de son ami Pierre :',
    phrase: 'Il est ___ .',
    options: ['français', 'française', 'italien'],
    reponse: 'français',
    explication: 'Pierre est un garçon : « Il est français ».',
  },
  {
    id: 'ea2',
    indice: 'Karan parle de sa cousine Marie :',
    phrase: 'Elle est ___ .',
    options: ['espagnol', 'espagnole', 'belge'],
    reponse: 'espagnole',
    explication: 'Marie est une fille : « Elle est espagnole » (avec un -e).',
  },
  {
    id: 'ea3',
    indice: 'Karan parle de son ami Marco :',
    phrase: 'Il est ___ .',
    options: ['italien', 'italienne', 'égyptien'],
    reponse: 'italien',
    explication: 'Marco (masculin) : « Il est italien ».',
  },
  {
    id: 'ea4',
    indice: 'Karan parle de sa professeure :',
    phrase: 'Elle est ___ .',
    options: ['belge', 'canadien', 'français'],
    reponse: 'belge',
    explication: 'La professeure vient de Bruxelles : « Elle est belge ».',
  },
  {
    id: 'ea5',
    indice: 'Karan parle de son ami Ahmed :',
    phrase: 'Il est ___ .',
    options: ['égyptienne', 'égyptien', 'indien'],
    reponse: 'égyptien',
    explication: 'Ahmed (masculin) : « Il est égyptien ».',
  },
];

export const ETAPE4_CATEGORISATION = {
  categories: [
    { id: 'ms', label: 'Masculin singulier' },
    { id: 'fs', label: 'Féminin singulier' },
    { id: 'identique', label: 'Identique masculin / féminin' },
    { id: 'pluriel', label: 'Pluriel' },
  ],
  mots: [
    { mot: 'indien', categorie: 'ms' },
    { mot: 'français', categorie: 'ms' },
    { mot: 'italien', categorie: 'ms' },
    { mot: 'égyptien', categorie: 'ms' },
    { mot: 'espagnole', categorie: 'fs' },
    { mot: 'belge', categorie: 'identique' },
    { mot: 'canadiens', categorie: 'pluriel' },
  ],
};

export const ETAPE4_TRANSFORMATIONS = [
  {
    id: 'tf1',
    depart: 'Mes voisins sont canadiens',
    cible: 'Ma voisine est ___ .',
    reponse: 'canadienne',
    explication: 'Féminin singulier de canadien → canadienne.',
  },
  {
    id: 'tf2',
    depart: 'Marie est espagnole',
    cible: 'Marco est ___ .',
    reponse: 'espagnol',
    explication: 'Masculin singulier → espagnol.',
  },
  {
    id: 'tf3',
    depart: 'Ma professeure est belge',
    cible: 'Mon professeur est ___ .',
    reponse: 'belge',
    explication: 'L’adjectif « belge » ne change pas au masculin et au féminin.',
  },
  {
    id: 'tf4',
    depart: 'Pierre est français',
    cible: 'Pierre et Marc sont ___ .',
    reponse: 'français',
    explication: 'Au pluriel, -s reste -s : français.',
  },
  {
    id: 'tf5',
    depart: 'Marie est espagnole',
    cible: 'Marie et Lola sont ___ .',
    reponse: 'espagnoles',
    explication: 'Féminin pluriel : on ajoute -s → espagnoles.',
  },
];

export const ETAPE4_PREPOSITIONS = [
  { id: 'pr1', avant: 'Pierre habite', apres: 'France.', reponse: 'en' },
  { id: 'pr2', avant: 'Marie vient', apres: 'Espagne.', reponse: 'en' },
  { id: 'pr3', avant: 'Marco aime', apres: 'Italie.', reponse: 'en' },
  { id: 'pr4', avant: 'Les voisins habitent', apres: 'Canada.', reponse: 'au' },
  { id: 'pr5', avant: 'La professeure vient', apres: 'Belgique.', reponse: 'en' },
  { id: 'pr6', avant: 'Ahmed vient', apres: 'Égypte.', reponse: 'en' },
];

/**
 * ============================================================================
 * 6 ACTIVITÉS COURTES D'ÉCOUTE (Web Speech API, fr-FR)
 * ============================================================================
 */

export const ACT1_MASC_FEM = [
  { id: 'amf1', audio: 'Il est italien.', reponse: 'masculin' as const, explication: 'On entend « italien » (masculin, sans le son -n).' },
  { id: 'amf2', audio: 'Elle est italienne.', reponse: 'féminin' as const, explication: 'On entend le son « n » à la fin : « italienne » (féminin).' },
  { id: 'amf3', audio: 'Elle est française.', reponse: 'féminin' as const, explication: 'On entend le son « z » à la fin : « française » (féminin).' },
  { id: 'amf4', audio: 'Il est français.', reponse: 'masculin' as const, explication: 'On n’entend pas le -s final : « français » (masculin).' },
  { id: 'amf5', audio: 'Elle est canadienne.', reponse: 'féminin' as const, explication: 'On entend « n » à la fin : « canadienne » (féminin).' },
  { id: 'amf6', audio: 'Il est canadien.', reponse: 'masculin' as const, explication: 'Terminaison nasale -ien : « canadien » (masculin).' },
];

export const ACT2_IDENTIQUES = [
  { id: 'ai1', audio: 'Il est belge. Elle est belge.', mot: 'belge' },
  { id: 'ai2', audio: 'Il est suisse. Elle est suisse.', mot: 'suisse' },
  { id: 'ai3', audio: 'Il est russe. Elle est russe.', mot: 'russe' },
  { id: 'ai4', audio: 'Il est britannique. Elle est britannique.', mot: 'britannique' },
];

export const ACT3_DICTEE = [
  { id: 'd1', mot: 'espagnole', indice: 'féminin (Espagne)' },
  { id: 'd2', mot: 'italien', indice: 'masculin (Italie)' },
  { id: 'd3', mot: 'française', indice: 'féminin, avec cédille ç (France)' },
  { id: 'd4', mot: 'égyptien', indice: 'masculin, avec é (Égypte)' },
  { id: 'd5', mot: 'suédoise', indice: 'féminin, avec é (Suède)' },
  { id: 'd6', mot: 'grecque', indice: 'féminin (Grèce)' },
];

export const ACT4_DIALOGUE = {
  texteComplet:
    "Bonjour, je m'appelle Sofia. J'habite à Madrid, en Espagne. Je suis espagnole et je suis journaliste.",
  phrasesDansOrdre: [
    "Bonjour, je m'appelle Sofia.",
    "J'habite à Madrid, en Espagne.",
    'Je suis espagnole',
    'et je suis journaliste.',
  ],
  questions: [
    {
      id: 'd4-q1',
      question: 'Comment s’appelle la personne ?',
      options: ['Marie', 'Sofia', 'Elena', 'Claire'],
      reponse: 'Sofia',
    },
    {
      id: 'd4-q2',
      question: 'Où habite-t-elle ?',
      options: ['À Paris', 'À Rome', 'À Madrid', 'À Bruxelles'],
      reponse: 'À Madrid',
    },
    {
      id: 'd4-q3',
      question: 'Quelle est sa profession ?',
      options: ['Professeure', 'Médecin', 'Journaliste', 'Photographe'],
      reponse: 'Journaliste',
    },
  ],
};

export const ACT5_MINI_PRESENTATIONS = [
  {
    id: 'mp1',
    titreAudio: 'Audio 1',
    audio:
      "Salut ! Je m'appelle Kenji. Je viens du Japon, je suis japonais et je suis informaticien.",
    personne: 'Kenji · Japon · japonais · informaticien',
  },
  {
    id: 'mp2',
    titreAudio: 'Audio 2',
    audio:
      "Bonjour ! Je m'appelle Clara. J'habite en Belgique, je suis belge et je suis architecte.",
    personne: 'Clara · Belgique · belge · architecte',
  },
  {
    id: 'mp3',
    titreAudio: 'Audio 3',
    audio:
      "Coucou ! Je m'appelle Tiago. Je viens du Brésil, je suis brésilien et je suis serveur.",
    personne: 'Tiago · Brésil · brésilien · serveur',
  },
  {
    id: 'mp4',
    titreAudio: 'Audio 4',
    audio:
      "Bonjour ! Je m'appelle Salma. Je viens du Maroc, je suis marocaine et je suis dentiste.",
    personne: 'Salma · Maroc · marocaine · dentiste',
  },
];

export const ACT6_ECOUTER_CLIQUER = [
  {
    id: 'ec1',
    paysId: 'japon',
    audio: 'le Japon',
    drapeau: '🇯🇵',
    nationalite: 'japonais / japonaise',
  },
  {
    id: 'ec2',
    paysId: 'grece',
    audio: 'la Grèce',
    drapeau: '🇬🇷',
    nationalite: 'grec / grecque',
  },
  {
    id: 'ec3',
    paysId: 'bresil',
    audio: 'le Brésil',
    drapeau: '🇧🇷',
    nationalite: 'brésilien / brésilienne',
  },
  {
    id: 'ec4',
    paysId: 'canada',
    audio: 'le Canada',
    drapeau: '🇨🇦',
    nationalite: 'canadien / canadienne',
  },
  {
    id: 'ec5',
    paysId: 'maroc',
    audio: 'le Maroc',
    drapeau: '🇲🇦',
    nationalite: 'marocain / marocaine',
  },
];
