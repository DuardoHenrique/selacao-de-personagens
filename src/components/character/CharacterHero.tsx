import React from 'react';
import { motion, MotionValue } from 'motion/react';
import { CharacterDef } from '../../characters';
import { getRgba } from '../../lib/utils';

interface CharacterHeroProps {
  characters: CharacterDef[];
  selectedCharIdx: number;
  charX: MotionValue<string>;
  charY: MotionValue<string>;
}

export function CharacterHero({ characters, selectedCharIdx, charX, charY }: CharacterHeroProps) {
  return (
    <div className="w-full lg:w-2/4 flex-grow flex items-center justify-center relative min-h-[72vh] lg:min-h-0 z-30 mt-12 lg:mt-0 order-2 lg:order-2 overflow-visible">
      {characters.map((c, idx) => {
        const isSelected = idx === selectedCharIdx;
        return (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ 
              opacity: isSelected ? 1 : 0, 
              y: isSelected ? 0 : 15, 
              scale: isSelected ? 1 : 0.98 
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            style={{ x: charX, y: charY, pointerEvents: isSelected ? 'auto' : 'none' }}
            className="absolute w-full h-full flex items-end justify-center pb-[2vh] lg:pb-[6vh] xl:pb-[6vh] pointer-events-none"
          >
            {/* Floor shadow beneath feet (Stationary, matches the floor of the room background) */}
            <motion.div 
              animate={{ 
                scale: [1, 0.96, 1],
                opacity: [0.95, 0.85, 0.95]
              }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute bottom-[4vh] lg:bottom-[6vh] xl:bottom-[6vh] left-1/2 -translate-x-1/2 w-[160px] h-[8px] blur-[3px] rounded-[50%] z-0 pointer-events-none transition-all duration-1000"
              style={{
                backgroundColor: getRgba(c.themeColor, 0.16),
                boxShadow: `0 0 10px ${getRgba(c.themeColor, 0.35)}`
              }}
            />
            <motion.div 
              animate={{ 
                scale: [1, 1.04, 1],
                opacity: [0.8, 0.7, 0.8]
              }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute bottom-[3vh] lg:bottom-[5vh] xl:bottom-[5vh] left-1/2 -translate-x-1/2 w-[240px] h-[16px] blur-[10px] rounded-[50%] z-0 pointer-events-none transition-all duration-1000"
              style={{
                backgroundColor: getRgba(c.themeColor, 0.08),
                boxShadow: `0 0 18px ${getRgba(c.themeColor, 0.2)}`
              }}
            />

            {/* Subtle Float Animation wrapper */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full max-w-[800px] flex items-end justify-center pointer-events-none"
            >
              {/* Character Glow Layer (Behind) */}
              <motion.div 
                animate={{ opacity: [0.6, 0.9, 0.7, 0.9, 0.6] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute inset-0 mix-blend-screen scale-110" 
                style={{
                  background: `radial-gradient(circle at center, ${c.themeGlowLight} 0%, transparent 60%)`
                }}
              />
              
              {/* Actual Character Asset */}
              <img 
                src={c.charImg} 
                alt={c.name}
                className={`relative z-10 max-h-[60vh] lg:max-h-[63vh] object-contain drop-shadow-[0_4px_30px_rgba(3,3,3,0.85)] origin-bottom transition-all duration-1000 ${
                  c.id === 'yomi' ? 'scale-[1.32] lg:scale-[1.50] translate-y-12 lg:translate-y-20' : 'scale-[1.26] lg:scale-[1.32]'
                }`}
                style={{
                  filter: `drop-shadow(0 0 8px ${c.themeColor}12)`
                }}
              />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
