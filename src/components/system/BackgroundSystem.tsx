import React from 'react';
import { motion, MotionValue } from 'motion/react';
import { CharacterDef } from '../../characters';

interface BackgroundSystemProps {
  characters: CharacterDef[];
  selectedCharIdx: number;
  bgX: MotionValue<string>;
  bgY: MotionValue<string>;
}

export function BackgroundSystem({ characters, selectedCharIdx, bgX, bgY }: BackgroundSystemProps) {
  return (
    <motion.div 
      className="fixed inset-0 z-0 scale-110"
      style={{ x: bgX, y: bgY }}
    >
      {/* Animated cross-fade background when switching characters */}
      {characters.map((c, idx) => (
        <motion.div 
          key={c.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: idx === selectedCharIdx ? 1 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${c.bgImg})` }}
        />
      ))}
      
      {/* Dark Overlays for Readability and Mood */}
      <div className="absolute inset-0 bg-black/20 md:bg-black/40 mix-blend-multiply" />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,5,5,0.85)_100%)] opacity-60 md:opacity-100 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] opacity-60 md:opacity-90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505] opacity-50 md:opacity-80 pointer-events-none" />
    </motion.div>
  );
}
