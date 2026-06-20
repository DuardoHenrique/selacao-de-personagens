import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play } from 'lucide-react';
import { CharacterDef } from '../../characters';
import { getRgba } from '../../lib/utils';

interface CharacterInfoProps {
  char: CharacterDef;
  setPlayingVideo: (playing: boolean) => void;
  setShowFullStory: (show: boolean) => void;
}

export function CharacterInfo({ char, setPlayingVideo, setShowFullStory }: CharacterInfoProps) {
  return (
    <>
      {/* Mobile-Only Title + Name Block (Shown at the very top on mobile) */}
      <div className="lg:hidden w-full z-20 order-1 mb-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={char.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="flex flex-col space-y-2 items-center"
          >
            <span 
              className="font-display tracking-[0.25em] text-xs uppercase text-center transition-colors duration-500"
              style={{ color: char.themeColor }}
            >
              {char.classTitle}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.0] tracking-tight text-center text-bone-white">
              {char.name}
              {char.nameSub && (
                <span className="text-gray-400 text-2xl sm:text-3xl ml-2 inline-block align-baseline">{char.nameSub}</span>
              )}
            </h1>
            <div 
              className="h-px w-16 mx-auto mt-4 transition-all duration-500" 
              style={{ 
                backgroundColor: char.themeColor,
                boxShadow: `0 0 8px ${char.themeColor}`
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* LEFT ZONE: Information (25%) */}
      <div className="w-full lg:w-1/4 flex flex-col justify-center space-y-8 z-20 order-3 lg:order-1 pt-6 lg:pt-0">
        <AnimatePresence mode="wait">
          <motion.div 
            key={char.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="space-y-6"
          >
            {/* Character Name */}
            <div className="hidden lg:flex flex-col space-y-2">
              <span 
                className="font-display tracking-[0.25em] text-xs md:text-sm uppercase text-center lg:text-left transition-colors duration-500"
                style={{ color: char.themeColor }}
              >
                {char.classTitle}
              </span>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl lg:-ml-1 font-medium leading-[0.9] tracking-tight text-center lg:text-left">
                {char.name}
                {char.nameSub && (
                  <>
                    <br/>
                    <span className="text-gray-400">{char.nameSub}</span>
                  </>
                )}
              </h1>
            </div>

            {/* Divider - Desktop Only */}
            <div 
              className="hidden lg:block h-px w-16 mx-auto lg:mx-0 transition-all duration-500" 
              style={{ 
                backgroundColor: char.themeColor,
                boxShadow: `0 0 8px ${char.themeColor}`
              }}
            />

            {/* Lore */}
            <p className="font-sans text-muted-gray text-sm md:text-base leading-relaxed max-w-sm tracking-wide font-light text-center lg:text-left mx-auto lg:mx-0">
              {char.lore}
            </p>

            {/* Badge & Presentation Trigger */}
            <div className="pt-2 flex flex-col items-start w-fit lg:flex-row lg:items-center lg:w-auto gap-3">
              {/* Teaser Video Play Button for characters that have a video (e.g., Yomi) */}
              {(char.videoWebM || char.videoMp4) && (
                <button
                  id="btn-play-presentation"
                  onClick={() => setPlayingVideo(true)}
                  className="inline-flex items-center space-x-2 px-4 py-2 border transition-all duration-300 bg-primary-black/70 hover:bg-black/90 hover:border-white/40 backdrop-blur-sm font-display text-xs tracking-[0.15em] text-bone-white cursor-pointer active:scale-95 group"
                  style={{ 
                    borderColor: `${char.themeColor}88`,
                    boxShadow: `0 0 8px ${getRgba(char.themeColor, 0.2)}` 
                  }}
                >
                  <Play size={12} className="fill-current group-hover:scale-110 transition-transform duration-300" style={{ color: char.themeColor }} />
                  <span className="uppercase font-medium group-hover:text-white transition-colors">Apresentação</span>
                </button>
              )}

              {/* História completa Button */}
              <button
                id="btn-show-story"
                onClick={() => setShowFullStory(true)}
                className="inline-flex items-center space-x-2 px-4 py-2 border transition-all duration-300 bg-primary-black/70 hover:bg-black/90 hover:border-white/40 backdrop-blur-sm font-display text-xs tracking-[0.15em] text-bone-white cursor-pointer active:scale-95 group"
                style={{ 
                  borderColor: `${char.themeColor}88`,
                  boxShadow: `0 0 8px ${getRgba(char.themeColor, 0.2)}` 
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: char.themeColor }} />
                <span className="uppercase font-medium group-hover:text-white transition-colors">História completa</span>
              </button>
            </div>

            {/* Quote / Citação */}
            <div className="hidden lg:block pt-4 border-t border-secondary-black/40">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-gray/50 block mb-1">Citação</span>
              <p className="font-serif italic text-sm text-bone-white/70">"{char.quote}"</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
