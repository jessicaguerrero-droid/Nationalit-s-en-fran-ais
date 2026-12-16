# Les nationalités en français (Niveau A1.2)

Application éducative interactive en français langue étrangère (FLE) destinée aux élèves de collège (12 ans, niveau A1.2) pour apprendre les adjectifs de nationalité (masculin, féminin, pluriel), les prépositions de lieu et les professions.

- **Sans base de données ni compte élève** : aucune donnée personnelle n’est collectée.
- **Sauvegarde locale** : les points, les étoiles, les badges et le carnet de révision sont enregistrés dans le navigateur (`localStorage`).

---

## Où modifier les contenus pédagogiques ?

Tous les contenus du cours sont rangés dans le dossier `src/data/`. L’enseignante peut les modifier directement sans toucher à l’interface React :

1. **`src/data/pays.ts`** — Pays et professions
   - `PAYS` : liste des 47 pays et territoires (drapeau, nom avec article défini, adjectif masculin et féminin en minuscules, continent, indice).
   - `PROFESSIONS` : liste des 13 métiers avec définition et phrase d’exemple.

2. **`src/data/exercices.ts`** — Exercices et leçons de grammaire
   - `QUIZ_VOCABULAIRE`, `EXERCICES_ECRITURE`, `QUIZ_PROFESSIONS` : questions de la section Vocabulaire.
   - `LECONS_GRAMMAIRE`, `TABLEAU_PLURIEL_EXEMPLES`, `TABLEAU_SYNTHESE`, `PREPOSITIONS_EXEMPLES` : les 8 leçons et tableaux interactifs.
   - `EX_ACCORD_FEMININ`, `EX_ORIGINE`, `EX_INTRUS`, `EX_DEVINETTES`, `EX_PRODUCTION_GUIDEE`, `EX_PLURIEL_TRANSFORMER`, `EX_PLURIEL_CHOIX`, `EX_PLURIEL_DRAG`, `PERSONNAGES_IDENTITE` : les 6 séries d’exercices de grammaire et l’atelier « Mon identité ».

3. **`src/data/textes.ts`** — Compréhension écrite
   - `GUADELOUPE_PARAGRAPHES`, `GUADELOUPE_GLOSSAIRE`, `GUADELOUPE_ASSOCIER`, `GUADELOUPE_COMPLETER`, `GUADELOUPE_VRAI_FAUX`, `GUADELOUPE_QUESTIONS_OUVERTES`, `GUADELOUPE_QUESTIONS_PERSONNELLES` : dossier sur la Guadeloupe.
   - `TEXTES_ORIGINAUX` : les 6 textes courts avec glossaire cliquable, repérage des nationalités, QCM et Vrai/Faux.

4. **`src/data/video.ts`** — Compréhension orale
   - `VIDEO_KARAN` : identifiant et URL intégrée (`youtube-nocookie.com/embed/...`) ainsi que la transcription (masquée jusqu’à la fin de l’étape 4). Pour changer de vidéo, modifiez `youtubeId` et `embedUrl` dans cet objet, puis mettez à jour `transcription` et les questions `ETAPE1_*` à `ETAPE4_*`.
   - `ACT1_MASC_FEM` à `ACT6_ECOUTER_CLIQUER` : les 6 activités d’écoute avec synthèse vocale en français (`fr-FR`).

---

## Lancer ou publier le site

```bash
# Installer les dépendances
npm install

# Démarrer en local
npm run dev

# Créer la version prête à publier (dossier dist/)
npm run build
```

Le dossier `dist/` généré par `npm run build` peut être publié directement sur n’importe quel hébergement statique (GitHub Pages, Netlify, Vercel, Forge Éducation, etc.).
