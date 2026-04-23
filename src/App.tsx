import { Music, Play, Pause, SkipBack, SkipForward, Gamepad2, Volume2, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { useSnake } from './hooks/useSnake';
import { Track } from './types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'Lumina Velocity',
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400&h=400&auto=format&fit=crop',
    duration: 184,
    color: '#ff00ff'
  },
  {
    id: '2',
    title: 'Cyber Sprint',
    artist: 'Glitch Core',
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&h=400&auto=format&fit=crop',
    duration: 212,
    color: '#00ffff'
  },
  {
    id: '3',
    title: 'Synth Pulse',
    artist: 'Vector Wave',
    coverUrl: 'https://images.unsplash.com/photo-1511447333035-71e623918c35?q=80&w=400&h=400&auto=format&fit=crop',
    duration: 195,
    color: '#9d00ff'
  }
];

import { SnakeCanvas } from './components/SnakeCanvas';

export default function App() {
  const { snake, food, isGameOver, score, highScore, isPaused, setIsPaused, resetGame, GRID_SIZE } = useSnake();
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextTrack = () => setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
  const prevTrack = () => setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);

  return (
    <div className="min-h-screen bg-black text-[#00FFFF] font-pixel selection:bg-[#FF00FF]/50 overflow-hidden relative border-8 border-[#00FFFF]/20">
      {/* Glitch Infrastructure */}
      <div className="noise-overlay" />
      <div className="scanline" />
      
      <nav className="relative z-10 p-4 flex justify-between items-center border-b-4 border-[#00FFFF] bg-black">
        <div className="flex items-center gap-4">
          <div className="p-2 border-2 border-[#FF00FF] bg-black group transition-all hover:bg-[#FF00FF]">
            <Music className="w-6 h-6 text-[#FF00FF] group-hover:text-black" />
          </div>
          <h1 
            className="text-4xl font-display uppercase tracking-widest glitch-text" 
            data-text="SYSTEM_RHYTHM"
          >
            SYSTEM_RHYTHM
          </h1>
        </div>
        <div className="flex flex-col items-end gap-1 font-pixel text-xl uppercase">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#FF00FF]" />
            <span className="text-[#FF00FF]">PEAK_EFFICIENCY: {highScore}</span>
          </div>
          <span className="text-xs text-[#00FFFF]/50 tracking-[0.2em]">BUILD_V9.2.0_KERN</span>
        </div>
      </nav>

      <main className="relative z-10 container mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 max-w-full">
        {/* SECTION: DATA_INPUT (Music) */}
        <div className="lg:col-span-3 flex flex-col space-y-4">
          <div className="border-4 border-[#00FFFF] p-4 bg-black relative overflow-hidden group">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrack.id}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-[#FF00FF]/20 mix-blend-color animate-pulse pointer-events-none" />
                <img
                  src={currentTrack.coverUrl}
                  alt={currentTrack.title}
                  className="w-full aspect-square object-cover border-4 border-[#FF00FF] grayscale brightness-50 contrast-150"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </AnimatePresence>
            
            <div className="mt-4 border-t-2 border-[#00FFFF] pt-4 space-y-1">
              <h2 className="text-3xl font-display uppercase tracking-tighter truncate leading-none text-white">
                {currentTrack.title}
              </h2>
              <p className="text-xl text-[#FF00FF] uppercase font-pixel tracking-widest">
                SRC:// {currentTrack.artist}
              </p>
            </div>

            <div className="flex items-center justify-between mt-6 bg-[#00FFFF]/10 p-2 border-2 border-[#00FFFF]">
               <button onClick={prevTrack} className="p-2 hover:bg-[#00FFFF] hover:text-black transition-colors">
                 <SkipBack className="w-8 h-8" />
               </button>
               <button
                onClick={togglePlay}
                className="p-3 bg-[#FF00FF] text-black hover:bg-white active:scale-95 transition-all shadow-[4px_4px_0_#00FFFF]"
               >
                 {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current" />}
               </button>
               <button onClick={nextTrack} className="p-2 hover:bg-[#00FFFF] hover:text-black transition-colors">
                 <SkipForward className="w-8 h-8" />
               </button>
            </div>

            <div className="mt-4 space-y-1">
               <div className="h-4 bg-[#00FFFF]/20 border border-[#00FFFF] overflow-hidden relative">
                 <motion.div 
                   initial={{ left: "-100%" }}
                   animate={{ left: isPlaying ? "0%" : "-70%" }}
                   transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                   className="absolute inset-0 w-full bg-[#00FFFF] opacity-50"
                 />
                 <div className="absolute inset-0 flex justify-center items-center text-[10px] font-bold text-black uppercase">
                   DATA_STREAM_ACTIVE
                 </div>
               </div>
            </div>
          </div>

          <div className="flex-1 border-4 border-[#00FFFF] p-4 space-y-2 overflow-auto bg-black">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-[#FF00FF] mb-2 px-2">
               // DIRECTORY_LISTING
            </h3>
            {DUMMY_TRACKS.map((track, idx) => (
              <button
                key={track.id}
                onClick={() => {
                  setCurrentTrackIndex(idx);
                  setIsPlaying(true);
                }}
                className={`w-full group flex items-center gap-4 p-2 transition-all border-2 ${
                  currentTrackIndex === idx 
                  ? 'bg-[#00FFFF] text-black border-white' 
                  : 'hover:border-[#FF00FF] border-transparent text-[#00FFFF]'
                }`}
              >
                <span className="text-xs font-pixel">[{idx.toString().padStart(2, '0')}]</span>
                <span className="text-sm font-bold truncate uppercase tracking-widest">{track.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* SECTION: MATRIX_RENDER (Game) */}
        <div className="lg:col-span-6 flex flex-col items-center justify-start space-y-4">
          <div className="relative border-8 border-[#00FFFF] bg-black shadow-[8px_8px_0_#FF00FF] p-1">
            <div
              className="relative bg-[#0a0a0a] overflow-hidden border-4 border-black"
              style={{
                width: GRID_SIZE * 20,
                height: GRID_SIZE * 20,
              }}
            >
               <SnakeCanvas 
                 snake={snake} 
                 food={food} 
                 gridSize={GRID_SIZE} 
                 color="#00FFFF"
                 isGameOver={isGameOver}
                 score={score}
               />

               <AnimatePresence>
                 {isGameOver && (
                   <motion.div 
                     initial={{ opacity: 0, x: -100 }}
                     animate={{ opacity: 1, x: 0 }}
                     className="absolute inset-0 flex items-center justify-center z-50 bg-[#FF00FF] text-black"
                   >
                     <div className="text-center p-4 border-8 border-black animate-bounce">
                       <h2 className="text-6xl font-display uppercase tracking-widest leading-none mb-2">SYSTEM_CRASH</h2>
                       <p className="text-2xl font-pixel mb-6 uppercase tracking-widest">DATA_CORRUPTION_INDEX: {score}</p>
                       <button
                        onClick={resetGame}
                        className="px-12 py-4 bg-black text-[#FF00FF] text-3xl font-display uppercase tracking-widest hover:bg-white hover:text-black transition-all border-4 border-black active:scale-95"
                       >
                         REBOOT_KERN
                       </button>
                     </div>
                   </motion.div>
                 )}

                 {isPaused && !isGameOver && (
                   <motion.div 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     className="absolute inset-0 flex items-center justify-center z-40 bg-black/80 backdrop-blur-md"
                   >
                     <button
                      onClick={() => setIsPaused(false)}
                      className="group flex flex-col items-center gap-6"
                     >
                       <div className="w-24 h-24 border-4 border-[#00FFFF] bg-black flex items-center justify-center group-hover:bg-[#00FFFF] transition-all relative">
                         <div className="absolute inset-[-10px] border-2 border-[#FF00FF] animate-ping opacity-50" />
                         <Play className="w-12 h-12 text-[#00FFFF] group-hover:text-black fill-current" />
                       </div>
                       <span className="text-[#00FFFF] uppercase tracking-[0.5em] text-xl font-display">INIT_INTERFACE</span>
                     </button>
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>
          </div>
          
          {/* HUD: METRIC_OUTPUT */}
          <div className="w-full max-w-[420px] grid grid-cols-2 gap-4">
            <div className="border-4 border-[#00FFFF] p-2 bg-black">
               <span className="block text-xs uppercase text-[#FF00FF] tracking-widest mb-1">// REFLEX_VAL</span>
               <span className="text-4xl font-display leading-none">{score.toString().padStart(4, '0')}</span>
            </div>
            <div className="border-4 border-[#FF00FF] p-2 bg-black">
               <span className="block text-xs uppercase text-[#00FFFF] tracking-widest mb-1">// STATUS_LOG</span>
               <span className={`text-2xl font-display leading-none uppercase ${isPaused ? 'text-[#FF00FF]/50' : 'text-[#00FFFF] animate-pulse'}`}>
                 {isPaused ? 'STANDBY' : 'SYNC_OK'}
               </span>
            </div>
          </div>
        </div>

        {/* SECTION: SYSTEM_UTIL (Right Panel) */}
        <div className="lg:col-span-3 flex flex-col space-y-4">
          <div className="border-4 border-[#FF00FF] p-4 bg-black space-y-4">
             <div className="flex items-center gap-2 border-b-2 border-[#FF00FF] pb-2">
                <Gamepad2 className="w-5 h-5 text-[#FF00FF]" />
                <span className="text-lg font-pixel uppercase tracking-widest text-[#FF00FF]">HARDWARE_INPUTS</span>
             </div>
             <div className="space-y-3 text-sm font-pixel uppercase tracking-widest">
                <div className="flex justify-between items-center text-[#00FFFF]">
                   <span>X_AXIS / Y_AXIS</span>
                   <span className="p-1 border border-[#00FFFF]">ARROWS</span>
                </div>
                <div className="flex justify-between items-center text-[#00FFFF]">
                   <span>THROTTLE_CUT</span>
                   <span className="p-1 border border-[#00FFFF]">SPACE</span>
                </div>
             </div>
          </div>

          <div className="flex-1 border-4 border-[#00FFFF] p-4 bg-black relative overflow-hidden group">
            <div className="absolute inset-0 bg-[#00FFFF]/5 opacity-20 pointer-events-none" />
             <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-[#FF00FF] mb-4 flex items-center gap-2">
                <Volume2 className="w-3 h-3" /> BUFFER_LOG
             </h3>
             <div className="font-mono text-[10px] space-y-2 opacity-80 leading-tight">
               <p>{">"} INITIALIZING MATRIX CORE...</p>
               <p className="text-[#FF00FF]">{">"} NEURAL SENSOR CONNECTED</p>
               <p>{">"} AUDIO_BUFFER_SYNC_COMPLETE</p>
               <p>{">"} LOADING_VIRTUAL_VOID.exe</p>
               <p className="text-[#00FFFF]/40 italic">{">"} warning: high contrast exposure detected</p>
             </div>
          </div>

          <div className="p-2 border-2 border-[#00FFFF]/20 text-center font-pixel text-[#00FFFF]/30 text-xs">
            © 2026_NEURAL_RECORDS_INC.NULL
          </div>
        </div>
      </main>
    </div>
  );
}



