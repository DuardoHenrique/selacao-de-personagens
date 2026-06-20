import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { CharacterDef } from '../../characters';
import { getRgba } from '../../lib/utils';

interface StoryModalProps {
  char: CharacterDef;
  showFullStory: boolean;
  setShowFullStory: (show: boolean) => void;
}

export function StoryModal({ char, showFullStory, setShowFullStory }: StoryModalProps) {
  return (
    <AnimatePresence>
      {showFullStory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-[6px]"
        >
          {/* Click backdrop to close */}
          <div 
            className="absolute inset-0 z-0 cursor-pointer" 
            onClick={() => setShowFullStory(false)}
          />

          {/* Modal Body Container */}
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-2xl border bg-black overflow-hidden flex flex-col justify-between p-6 md:p-8"
            style={{ 
              borderColor: char.themeColor,
              boxShadow: `0 0 35px ${getRgba(char.themeColor, 0.45)}`
            }}
          >
            {/* Header inside the box */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex flex-col select-none">
                <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: char.themeColor }}>
                  Histórias de Agente
                </span>
                <h3 className="font-serif text-2xl tracking-wide text-bone-white">
                  {char.name}
                </h3>
              </div>

              {/* Close button */}
              <button
                onClick={() => setShowFullStory(false)}
                className="p-1.5 border border-white/10 bg-black/50 hover:bg-white/10 text-bone-white hover:text-red-400 transition-all rounded-sm cursor-pointer"
                title="Fechar"
              >
                <X size={16} />
              </button>
            </div>

            {/* Story Content */}
            <div className="flex-grow select-text overflow-y-auto max-h-[50vh] md:max-h-[60vh] pr-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              <p className="font-sans text-bone-white/80 text-sm md:text-base leading-relaxed tracking-wide font-light whitespace-pre-wrap">
                {char.lore}
              </p>
              
              {/* Visual quote accent inside the story */}
              <div className="mt-8 pt-6 border-t border-white/5 select-none">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-gray/40 block mb-2">Citação</span>
                <p className="font-serif italic text-lg text-bone-white/60 pl-4 border-l-2" style={{ borderColor: char.themeColor }}>
                  "{char.quote}"
                </p>
              </div>
            </div>

            {/* Bottom footer bar */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setShowFullStory(false)}
                className="px-6 py-2 border transition-all duration-300 bg-primary-black/70 hover:bg-black/90 hover:border-white/40 font-display text-xs tracking-[0.15em] text-bone-white cursor-pointer active:scale-95"
                style={{ 
                  borderColor: `${char.themeColor}88`,
                }}
              >
                FECHAR REGISTRO
              </button>
            </div>

            {/* Decorative side lines */}
            <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-purple-500/30 to-transparent" style={{ borderColor: char.themeColor }} />
            <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-purple-500/30 to-transparent" style={{ borderColor: char.themeColor }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
