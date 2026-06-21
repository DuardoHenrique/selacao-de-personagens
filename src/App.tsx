import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { characters } from './characters';
import { soundscape } from './utils/soundscape';
import { useParallax } from './hooks/useParallax';
import { BackgroundSystem } from './components/system/BackgroundSystem';
import { SoundscapeController } from './components/system/SoundscapeController';
import { CharacterInfo } from './components/character/CharacterInfo';
import { CharacterHero } from './components/character/CharacterHero';
import { GameplayInfo } from './components/character/GameplayInfo';
import { VideoModal } from './components/modals/VideoModal';
import { StoryModal } from './components/modals/StoryModal';

export default function App() {
  const [mounted, setMounted] = useState(false);
  const [selectedCharIdx, setSelectedCharIdx] = useState(0);
  const [selectedSkillIdx, setSelectedSkillIdx] = useState(0);
  const [playingVideo, setPlayingVideo] = useState(false);
  const [showFullStory, setShowFullStory] = useState(false);
  const [ambientPlaying, setAmbientPlaying] = useState(false);

  const char = characters[selectedCharIdx];

  const handleCharSelect = (idx: number) => {
    if (idx === selectedCharIdx) return;
    setSelectedCharIdx(idx);
    setSelectedSkillIdx(0);
    // Dynamic soundscape theme morphing based on selected agent
    soundscape.setCharacterTheme(characters[idx].id, characters[idx].bgMusic);
  };

  const { bgX, bgY, charX, charY, uiX, uiY } = useParallax();

  useEffect(() => {
    setMounted(true);

    // Preload background and character assets to ensure instant zero-lag transitions
    characters.forEach((c) => {
      const bgImg = new Image();
      bgImg.src = c.bgImg;
      const charImg = new Image();
      charImg.src = c.charImg;
      const portImg = new Image();
      portImg.src = c.portraitImg;
    });
    
    // Initial animation delay to allow mounting
    setTimeout(() => {
      document.body.style.opacity = '1';
    }, 100);

    return () => {
      soundscape.stop();
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen lg:h-screen lg:h-dvh lg:overflow-hidden bg-primary-black text-bone-white selection:bg-blood-red selection:text-white overflow-x-hidden overflow-y-auto">
      
      <SoundscapeController 
        char={char}
        playingVideo={playingVideo}
        ambientPlaying={ambientPlaying}
        setAmbientPlaying={setAmbientPlaying}
      />

      <BackgroundSystem 
        characters={characters}
        selectedCharIdx={selectedCharIdx}
        bgX={bgX}
        bgY={bgY}
      />

      {/* Main Content Layout */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: mounted ? 1 : 0 }}
        transition={{ duration: 1.0, ease: "easeInOut" }}
        className="relative z-10 w-full h-full max-w-[1920px] mx-auto flex flex-col lg:flex-row items-stretch px-6 py-6 lg:py-8 lg:px-12 xl:py-10 xl:px-20"
        style={{ x: uiX, y: uiY }}
      >
        <CharacterInfo 
          char={char}
          setPlayingVideo={setPlayingVideo}
          setShowFullStory={setShowFullStory}
        />

        <CharacterHero 
          characters={characters}
          selectedCharIdx={selectedCharIdx}
          charX={charX}
          charY={charY}
        />

        <GameplayInfo 
          characters={characters}
          char={char}
          selectedCharIdx={selectedCharIdx}
          selectedSkillIdx={selectedSkillIdx}
          setSelectedSkillIdx={setSelectedSkillIdx}
          handleCharSelect={handleCharSelect}
        />
      </motion.div>

      <VideoModal 
        char={char}
        playingVideo={playingVideo}
        setPlayingVideo={setPlayingVideo}
      />

      <StoryModal 
        char={char}
        showFullStory={showFullStory}
        setShowFullStory={setShowFullStory}
      />
      
      {/* Ambient glass particles overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')] mix-blend-overlay z-50"></div>
    </div>
  );
}
