import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CharacterDef } from '../../characters';

interface GameplayInfoProps {
  characters: CharacterDef[];
  char: CharacterDef;
  selectedCharIdx: number;
  selectedSkillIdx: number;
  setSelectedSkillIdx: (idx: number) => void;
  handleCharSelect: (idx: number) => void;
}

export function GameplayInfo({
  characters,
  char,
  selectedCharIdx,
  selectedSkillIdx,
  setSelectedSkillIdx,
  handleCharSelect
}: GameplayInfoProps) {
  return (
    <div className="w-full lg:w-1/4 flex flex-col justify-center space-y-12 z-20 pb-12 lg:pb-0 order-4 lg:order-3 pt-8 lg:pt-0">
      <AnimatePresence mode="wait">
        <motion.div 
          key={char.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="space-y-10 lg:pl-8 xl:pl-12"
        >
        
        {/* Skills Section */}
        <div className="space-y-5">
          <h3 className="font-display text-xs tracking-[0.2em] text-muted-gray uppercase flex items-center gap-4">
            <span className="w-4 h-px bg-muted-gray/30" />
            Artes de Combate
          </h3>
          
          {/* Horizontal Tabs */}
          <div className="flex items-center space-x-3 border-b border-secondary-black/40 pb-3 bg-transparent">
            {char.skills.map((skill, idx) => {
              const isSelected = selectedSkillIdx === idx;
              return (
                <button 
                  key={idx}
                  onClick={() => setSelectedSkillIdx(idx)}
                  className="flex-1 flex flex-col items-center group cursor-pointer focus:outline-none"
                >
                  {/* Key/Tag */}
                  <span 
                    className={`text-[10px] font-sans font-medium mb-1.5 uppercase tracking-widest transition-colors duration-300 ${isSelected ? 'font-semibold' : 'text-muted-gray/40 group-hover:text-bone-white'}`}
                    style={{ color: isSelected ? char.themeColor : undefined }}
                  >
                    {skill.key}
                  </span>
                  
                  {/* Icon container */}
                  <div 
                    className={`w-11 h-11 flex items-center justify-center border transition-all duration-300 relative ${
                      isSelected ? 'bg-transparent text-white' : 'bg-transparent border-transparent text-muted-gray/60 hover:text-bone-white'
                    }`}
                    style={{
                      borderColor: isSelected ? char.themeColor : 'transparent',
                      boxShadow: isSelected ? `0 0 10px ${char.themeColor}33` : undefined,
                      color: isSelected ? char.themeColor : undefined
                    }}
                  >
                    {isSelected && (
                      <div 
                        className="absolute inset-x-0 bottom-0 h-[2px]" 
                        style={{ 
                          backgroundColor: char.themeColor,
                          boxShadow: `0 0 6px ${char.themeColor}`
                        }}
                      />
                    )}
                    <skill.icon size={18} strokeWidth={1.5} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Skill Info Container */}
          <div 
            className="relative min-h-[100px] flex flex-col justify-start pl-4 border-l py-1 transition-all duration-500"
            style={{ borderLeftColor: `${char.themeColor}88` }}
          >
            {char.skills.map((skill, idx) => {
              const isSelected = selectedSkillIdx === idx;
              if (!isSelected) return null;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col space-y-1.5"
                >
                  <div className="flex items-baseline space-x-2.5">
                    <h4 className="font-display font-medium text-sm text-bone-white tracking-wider">{skill.title}</h4>
                    <span 
                      className="font-sans text-[9px] uppercase tracking-widest font-medium px-1 rounded-sm"
                      style={{ color: char.themeColor }}
                    >
                      {skill.type}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-muted-gray leading-relaxed font-light tracking-wide">{skill.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Statistics Layout */}
        <div className="space-y-5">
          <h3 className="font-display text-xs tracking-[0.2em] text-muted-gray uppercase flex items-center gap-4">
            <span className="w-4 h-px bg-muted-gray/30" />
            Atributos
          </h3>
          
          <div className="flex flex-col space-y-3">
            {char.attributes.map((stat, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs font-sans">
                <span className="text-muted-gray tracking-wider w-20">{stat.label}</span>
                <div className="flex gap-[2px]">
                  {Array.from({ length: stat.max }).map((_, i) => (
                    <div 
                      key={i} 
                      className="h-2.5 w-1.5 transition-colors duration-1000"
                      style={{ 
                        backgroundColor: i < stat.current ? char.themeColor : 'var(--color-secondary-black)',
                        boxShadow: i < stat.current ? `0 0 5px ${char.themeColor}66` : undefined,
                        transitionDelay: `${i * 20}ms`
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agente Selection */}
        <div className="space-y-4 pt-2">
          <h3 className="font-display text-xs tracking-[0.2em] text-muted-gray uppercase flex items-center gap-4 pb-1">
            <span className="w-4 h-px bg-muted-gray/30" />
            Selecionar Agente
          </h3>
          <div className="flex items-center gap-3">
            {characters.map((c, idx) => {
              const isSelected = selectedCharIdx === idx;
              return (
                <button
                  key={c.id}
                  onClick={() => handleCharSelect(idx)}
                  className="group relative focus:outline-none cursor-pointer"
                >
                  <div 
                    className={`w-12 h-12 overflow-hidden transform skew-x-6 transition-all duration-300 border relative ${
                      isSelected 
                        ? 'scale-105' 
                        : 'border-secondary-black/80 brightness-75 hover:border-muted-gray/50 hover:brightness-95 hover:scale-102'
                    }`}
                    style={{
                      borderColor: isSelected ? c.themeColor : 'rgba(25, 25, 25, 0.8)',
                      boxShadow: isSelected ? `0 0 12px ${c.themeColor}55` : undefined
                    }}
                  >
                    <div className="absolute inset-0 bg-primary-black/90" />
                    
                    <img 
                      src={c.portraitImg} 
                      alt={c.name}
                      className="w-full h-full object-cover transform -skew-x-6 scale-110 origin-center transition-transform duration-500 group-hover:scale-115"
                    />

                    {isSelected && (
                      <div 
                        className="absolute inset-x-0 bottom-0 h-[2.5px]" 
                        style={{ 
                          backgroundColor: c.themeColor,
                          boxShadow: `0 0 8px ${c.themeColor}`
                        }}
                      />
                    )}
                  </div>
                  
                  <span 
                    className="block text-[8px] font-sans font-medium text-center mt-1 uppercase tracking-widest transition-all duration-300 pointer-events-none"
                    style={{
                      color: isSelected ? c.themeColor : 'rgba(138, 138, 138, 0.5)',
                      textShadow: isSelected ? `0 0 8px ${c.themeColor}22` : undefined
                    }}
                  >
                    {c.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
