import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Volume2, VolumeX } from 'lucide-react';
import { CharacterDef } from '../../characters';
import { getRgba } from '../../lib/utils';

interface VideoModalProps {
  char: CharacterDef;
  playingVideo: boolean;
  setPlayingVideo: (playing: boolean) => void;
}

export function VideoModal({ char, playingVideo, setPlayingVideo }: VideoModalProps) {
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Attempt unmuted play on mount. If blocked, mute and try again to ensure mobile autoplay works.
  useEffect(() => {
    if (playingVideo && videoRef.current) {
      // Reset mute status when opening a new video
      setIsMuted(false);
      
      const video = videoRef.current;
      video.muted = false;
      video.load();

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.warn("Unmuted autoplay blocked on mobile, falling back to muted autoplay:", error);
          setIsMuted(true);
          video.muted = true;
          video.play().catch(mutedError => {
            console.error("Muted playback also blocked:", mutedError);
          });
        });
      }
    }
  }, [playingVideo, char.id]);

  // Sync mute state with DOM element property
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  return (
    <AnimatePresence>
      {playingVideo && (char.videoWebM || char.videoMp4) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-[6px]"
        >
          {/* Click backdrop to close */}
          <div 
            className="absolute inset-0 z-0 cursor-pointer" 
            onClick={() => setPlayingVideo(false)}
          />

          {/* Modal Body Container */}
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-4xl aspect-video border bg-black overflow-hidden flex flex-col justify-between"
            style={{ 
              borderColor: char.themeColor,
              boxShadow: `0 0 35px ${getRgba(char.themeColor, 0.45)}`
            }}
          >
            {/* Header inside the video box */}
            <div className="absolute top-0 inset-x-0 p-4 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between z-20">
              <div className="flex flex-col select-none">
                <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: char.themeColor }}>
                  Apresentação de Personagem
                </span>
                <h3 className="font-serif text-xl tracking-wide text-bone-white">
                  {char.name} <span className="font-sans text-xs text-bone-white/60 font-light">— {char.classTitle}</span>
                </h3>
              </div>

              {/* Control Action Buttons */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-1.5 border border-white/10 bg-black/50 hover:bg-white/10 text-bone-white transition-all rounded-sm cursor-pointer"
                  title={isMuted ? "Ativar som" : "Desativar som"}
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>

                <button
                  onClick={() => setPlayingVideo(false)}
                  className="p-1.5 border border-white/10 bg-black/50 hover:bg-white/10 text-bone-white hover:text-red-400 transition-all rounded-sm cursor-pointer"
                  title="Fechar"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* The Video Element */}
            <div className="w-full h-full flex items-center justify-center relative bg-neutral-950 z-10">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                loop
                muted={isMuted}
                className="w-full h-full object-contain"
                style={{ maxHeight: '100%' }}
              >
                {char.videoWebM && <source src={char.videoWebM} type="video/webm" />}
                {char.videoMp4 && <source src={char.videoMp4} type="video/mp4" />}
                A reprodução de vídeo não é suportada pelo seu navegador.
              </video>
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
