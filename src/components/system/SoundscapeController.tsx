import React, { useEffect } from 'react';
import { Music } from 'lucide-react';
import { soundscape } from '../../utils/soundscape';
import { CharacterDef } from '../../characters';

interface SoundscapeControllerProps {
  char: CharacterDef;
  playingVideo: boolean;
  ambientPlaying: boolean;
  setAmbientPlaying: (playing: boolean) => void;
}

export function SoundscapeController({ char, playingVideo, ambientPlaying, setAmbientPlaying }: SoundscapeControllerProps) {
  // Sync ambient soundscape with presentation video
  useEffect(() => {
    if (playingVideo) {
      soundscape.setMute(true);
    } else {
      soundscape.setMute(!ambientPlaying);
    }
  }, [playingVideo, ambientPlaying, char.id]);

  // Autoplay fallback: start synthesizing on document click if ambient is active but suspended
  useEffect(() => {
    const handleGestureResumption = () => {
      if (ambientPlaying) {
        soundscape.start();
      }
    };
    window.addEventListener('click', handleGestureResumption);
    return () => {
      window.removeEventListener('click', handleGestureResumption);
    };
  }, [ambientPlaying]);

  const toggleAmbientSoundscape = () => {
    if (!ambientPlaying) {
      soundscape.start();
      soundscape.setCharacterTheme(char.id, char.bgMusic);
      soundscape.setMute(false);
      setAmbientPlaying(true);
    } else {
      soundscape.setMute(true);
      setAmbientPlaying(false);
    }
  };

  return (
    <div className="absolute top-6 right-6 lg:top-8 lg:right-12 z-50 flex items-center">
      <button
        id="btn-soundscape-toggle"
        onClick={toggleAmbientSoundscape}
        className="flex flex-col lg:flex-row items-center space-y-2 lg:space-y-0 lg:space-x-2 px-1.5 py-3 lg:px-3 lg:py-1.5 border border-white/10 bg-black/40 hover:bg-black/85 hover:border-white/20 backdrop-blur-md rounded-sm cursor-pointer transition-all duration-300 group shadow-lg"
        style={{
          borderColor: ambientPlaying ? `${char.themeColor}33` : 'rgba(255,255,255,0.1)'
        }}
      >
        {ambientPlaying ? (
          <>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: char.themeColor }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: char.themeColor }} />
            </span>
            <Music size={12} className="text-bone-white animate-[pulse_2s_infinite]" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-bone-white/80 select-none [writing-mode:vertical-lr] lg:[writing-mode:horizontal-tb]">Som Ativo</span>
          </>
        ) : (
          <>
            <span className="h-2 w-2 rounded-full bg-neutral-600" />
            <Music size={12} className="text-neutral-500 group-hover:text-neutral-300 transition-colors" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 group-hover:text-neutral-300 select-none [writing-mode:vertical-lr] lg:[writing-mode:horizontal-tb]">Ativar Som</span>
          </>
        )}
      </button>
    </div>
  );
}
