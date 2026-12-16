/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Navbar, SectionId } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { VocabularySection } from './components/vocabulaire/VocabularySection';
import { GrammaireSection } from './components/grammaire/GrammaireSection';
import { EcriteSection } from './components/ecrite/EcriteSection';
import { OraleSection } from './components/orale/OraleSection';
import { BadgesModal } from './components/BadgesModal';
import { MonCarnetPage } from './components/MonCarnetPage';
import { LECONS_GRAMMAIRE } from './data/exercices';
import {
  ActiviteId,
  ErreurItem,
  getBadges,
  loadProgression,
  ProgressionState,
  resetProgressionStorage,
  saveProgression,
} from './utils/storage';

export default function App() {
  const [section, setSection] = useState<SectionId>('accueil');
  const [progression, setProgression] = useState<ProgressionState>(() =>
    loadProgression()
  );
  const [badgesOpen, setBadgesOpen] = useState(false);

  useEffect(() => {
    saveProgression(progression);
  }, [progression]);

  const badges = useMemo(() => getBadges(progression), [progression]);

  const handleNavigate = (next: SectionId) => {
    setSection(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleListenPays = (paysId: string) => {
    setProgression((prev) => {
      if (prev.paysEcoutes.includes(paysId)) return prev;
      const nextList = [...prev.paysEcoutes, paysId];
      const nextDone = { ...prev.activitesTerminees };
      let addedStars = 0;
      let addedPoints = 2;

      if (nextList.length >= 10 && !nextDone.galerie) {
        nextDone.galerie = 3;
        addedStars = 3;
        addedPoints += 25;
      }

      return {
        ...prev,
        paysEcoutes: nextList,
        activitesTerminees: nextDone,
        points: prev.points + addedPoints,
        etoiles: prev.etoiles + addedStars,
      };
    });
  };

  const handleToggleFlashcard = (paysId: string, known: boolean) => {
    setProgression((prev) => {
      const exists = prev.flashcardsMaitrisees.includes(paysId);
      const inReview = prev.flashcardsARevoir.includes(paysId);
      let nextMaitrisees = prev.flashcardsMaitrisees;
      let nextARevoir = prev.flashcardsARevoir;
      let addedPoints = 0;

      if (known) {
        if (!exists) {
          nextMaitrisees = [...prev.flashcardsMaitrisees, paysId];
          addedPoints = 5;
        }
        if (inReview) {
          nextARevoir = prev.flashcardsARevoir.filter((id) => id !== paysId);
        }
      } else {
        if (exists) {
          nextMaitrisees = prev.flashcardsMaitrisees.filter(
            (id) => id !== paysId
          );
        }
        if (!inReview) {
          nextARevoir = [...prev.flashcardsARevoir, paysId];
        }
      }

      const nextDone = { ...prev.activitesTerminees };
      let addedStars = 0;
      if (nextMaitrisees.length >= 8 && !nextDone.flashcards) {
        nextDone.flashcards = 3;
        addedStars = 3;
        addedPoints += 25;
      }

      return {
        ...prev,
        flashcardsMaitrisees: nextMaitrisees,
        flashcardsARevoir: nextARevoir,
        activitesTerminees: nextDone,
        points: prev.points + addedPoints,
        etoiles: prev.etoiles + addedStars,
      };
    });
  };

  const handleRecordError = (err: ErreurItem) => {
    setProgression((prev) => {
      if (prev.erreursARevoir.some((e) => e.id === err.id)) return prev;
      return {
        ...prev,
        erreursARevoir: [...prev.erreursARevoir, err],
      };
    });
  };

  const handleResolveError = (errId: string) => {
    setProgression((prev) => ({
      ...prev,
      erreursARevoir: prev.erreursARevoir.filter((e) => e.id !== errId),
      points: prev.points + 5,
    }));
  };

  const handleListenProfession = (profId: string) => {
    setProgression((prev) => {
      if (prev.professionsEcoutees.includes(profId)) return prev;
      return {
        ...prev,
        professionsEcoutees: [...prev.professionsEcoutees, profId],
        points: prev.points + 2,
      };
    });
  };

  const handleCompleteActivity = (
    id: ActiviteId,
    etoiles: number,
    points: number
  ) => {
    setProgression((prev) => {
      const previousStars = prev.activitesTerminees[id] ?? 0;
      const bestStars = Math.max(previousStars, etoiles);
      const starDiff = Math.max(0, bestStars - previousStars);

      return {
        ...prev,
        points: prev.points + points,
        etoiles: prev.etoiles + starDiff,
        activitesTerminees: {
          ...prev.activitesTerminees,
          [id]: bestStars,
        },
      };
    });
  };

  const handleCompleteLesson = (lessonId: string) => {
    setProgression((prev) => {
      if (prev.leconsGrammaireVues.includes(lessonId)) return prev;
      const nextLessons = [...prev.leconsGrammaireVues, lessonId];
      const nextDone = { ...prev.activitesTerminees };
      let addedStars = 0;
      let addedPoints = 10;

      if (
        nextLessons.length === LECONS_GRAMMAIRE.length &&
        !nextDone.gram_lecons
      ) {
        nextDone.gram_lecons = 3;
        addedStars = 3;
        addedPoints += 25;
      }

      return {
        ...prev,
        leconsGrammaireVues: nextLessons,
        activitesTerminees: nextDone,
        points: prev.points + addedPoints,
        etoiles: prev.etoiles + addedStars,
      };
    });
  };

  const handleResetProgression = () => {
    const fresh = resetProgressionStorage();
    setProgression(fresh);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeSection={section}
        onNavigate={handleNavigate}
        points={progression.points}
        etoiles={progression.etoiles}
        onOpenBadges={() => setBadgesOpen(true)}
      />

      <div className="flex-1">
        {section === 'accueil' && (
          <HomePage
            progression={progression}
            badges={badges}
            onNavigate={handleNavigate}
            onOpenBadges={() => setBadgesOpen(true)}
          />
        )}

        {section === 'vocabulaire' && (
          <VocabularySection
            progression={progression}
            onBackHome={() => handleNavigate('accueil')}
            onListenPays={handleListenPays}
            onToggleFlashcard={handleToggleFlashcard}
            onListenProfession={handleListenProfession}
            onCompleteActivity={handleCompleteActivity}
            onRecordError={handleRecordError}
            onNavigateGrammaire={() => handleNavigate('grammaire')}
          />
        )}

        {section === 'grammaire' && (
          <GrammaireSection
            progression={progression}
            onBackHome={() => handleNavigate('accueil')}
            onCompleteLesson={handleCompleteLesson}
            onCompleteActivity={handleCompleteActivity}
            onRecordError={handleRecordError}
            onNavigateEcrite={() => handleNavigate('ecrite')}
          />
        )}

        {section === 'ecrite' && (
          <EcriteSection
            progression={progression}
            onBackHome={() => handleNavigate('accueil')}
            onCompleteActivity={handleCompleteActivity}
            onRecordError={handleRecordError}
            onNavigateOrale={() => handleNavigate('orale')}
          />
        )}

        {section === 'orale' && (
          <OraleSection
            progression={progression}
            onBackHome={() => handleNavigate('accueil')}
            onCompleteActivity={handleCompleteActivity}
            onRecordError={handleRecordError}
            onNavigateCarnet={() => handleNavigate('carnet')}
          />
        )}

        {section === 'carnet' && (
          <MonCarnetPage
            progression={progression}
            onBackHome={() => handleNavigate('accueil')}
            onNavigateSection={handleNavigate}
            onResolveError={handleResolveError}
            onMarkFlashcardKnown={(paysId) =>
              handleToggleFlashcard(paysId, true)
            }
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-base text-slate-600">
          <p>Les nationalités en français · Niveau A1.2</p>
          <p>Aucune donnée personnelle collectée · Progrès enregistré localement</p>
        </div>
      </footer>

      <BadgesModal
        open={badgesOpen}
        onClose={() => setBadgesOpen(false)}
        progression={progression}
        badges={badges}
        onReset={handleResetProgression}
      />
    </div>
  );
}
