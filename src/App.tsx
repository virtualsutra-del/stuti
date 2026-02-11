import { useState, useCallback } from 'react';
import { Sparkles } from './components/Sparkles';
import { LandingScene } from './components/LandingScene';
import { ProposalPopup } from './components/ProposalPopup';
import { DiarySection } from './components/DiarySection';
import { PhotoCorner } from './components/PhotoCorner';
import { Ending } from './components/Ending';

export function App() {
  const [plantGrown, setPlantGrown] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showGarden, setShowGarden] = useState(false);

  const handlePlantGrown = useCallback(() => {
    setPlantGrown(true);
  }, []);

  // Handle click on the entire landing scene SVG area for fruit clicks
  const handleLandingClick = useCallback(() => {
    if (plantGrown && !showPopup) {
      setShowPopup(true);
    }
  }, [plantGrown, showPopup]);

  const handleAccepted = useCallback(() => {
    setShowPopup(false);
    setShowGarden(true);
    // Smooth scroll to diary section after a brief delay
    setTimeout(() => {
      const el = document.getElementById('diary-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  }, []);

  return (
    <div className="relative min-h-screen" style={{ background: '#fdf6f0' }}>
      {/* Global sparkles */}
      <Sparkles />

      {/* Landing Scene */}
      <div onClick={handleLandingClick}>
        <LandingScene onPlantGrown={handlePlantGrown} />
      </div>

      {/* Proposal Popup */}
      <ProposalPopup isOpen={showPopup} onAccepted={handleAccepted} />

      {/* Garden sections - only visible after accepting */}
      {showGarden && (
        <>
          <DiarySection />
          <PhotoCorner />
          <Ending />
        </>
      )}
    </div>
  );
}
