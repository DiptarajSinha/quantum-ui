import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- AUDIO ENGINE (Web Audio API) ---
const playQuantumSound = (type) => {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  
  const audioCtx = new AudioContext();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  if (type === 'hover') {
    // A quick, rising frequency "observation" sound
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(150, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(450, audioCtx.currentTime + 0.1);
    gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.1);
  }

  if (type === 'click') {
    // A deep, "collapse" bass drop
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(80, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
    gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.4);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.4);
  }
};

// --- SUB-COMPONENT: Quantum Tile ---
const QuantumTile = ({ title, category }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        setIsHovered(true);
        playQuantumSound('hover');
      }}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => playQuantumSound('click')}
      className="relative group aspect-video w-full bg-zinc-900 rounded-md overflow-hidden cursor-pointer border border-white/5 shadow-2xl"
    >
      {/* BACKGROUND: The Superposition Glow */}
      <motion.div
        animate={{
          scale: isHovered ? 1 : 1.4,
          opacity: isHovered ? 0.2 : 0.5,
          filter: isHovered ? 'blur(0px)' : 'blur(40px)',
        }}
        className="absolute inset-0 bg-gradient-to-tr from-red-950 via-red-600 to-zinc-900"
      />

      {/* MOUSE TRACKER: Probability Cloud */}
      <motion.div
        animate={{
          x: mousePos.x - 100,
          y: mousePos.y - 100,
          opacity: isHovered ? 0.6 : 0,
        }}
        className="pointer-events-none absolute w-48 h-48 bg-red-500/30 rounded-full blur-[60px]"
      />

      {/* CONTENT: Wavefunction Collapse */}
      <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end bg-gradient-to-t from-black via-black/40 to-transparent">
        <motion.span 
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          className="text-red-600 font-bold text-[10px] md:text-xs tracking-[0.2em] uppercase mb-1"
        >
          {category}
        </motion.span>
        
        <motion.h3 
          className={`font-bold transition-all duration-700 ${
            isHovered ? 'text-xl md:text-2xl opacity-100 blur-none' : 'text-lg opacity-40 blur-md'
          }`}
        >
          {title}
        </motion.h3>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="flex gap-2 mt-4"
            >
              <button className="bg-white text-black px-5 py-1.5 rounded text-sm font-bold hover:scale-105 transition active:scale-95">
                Watch
              </button>
              <button className="bg-zinc-800/80 text-white w-8 h-8 flex items-center justify-center rounded-full border border-white/20 hover:bg-zinc-700">
                +
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CINEMATIC GRAIN */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </motion.div>
  );
};

// --- MAIN APPLICATION ---
export default function App() {
  const movies = [
    { id: 1, title: "Schrödinger's Choice", category: "Sci-Fi Thriller" },
    { id: 2, title: "The Entanglement", category: "Mind-Bending Romance" },
    { id: 3, title: "String Theory", category: "Documentary" },
    { id: 4, title: "Dark Matter", category: "Horror" },
    { id: 5, title: "Event Horizon", category: "Action" },
    { id: 6, title: "The Singularity", category: "Limited Series" },
  ];

  // Ambient Hum on first interaction
  useEffect(() => {
    const startAmbience = () => {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 55; // Low A note hum
      gain.gain.value = 0.01;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      console.log("Quantum Ambience Started");
    };
    window.addEventListener('mousedown', startAmbience, { once: true });
  }, []);

  return (
    <div className="min-h-screen bg-[#141414] text-white font-sans selection:bg-red-600">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 px-6 md:px-12 py-5 flex items-center justify-between bg-gradient-to-b from-black/90 to-transparent">
        <div className="flex items-center gap-10">
          <h1 className="text-red-600 text-3xl font-black tracking-tighter">QUANTUM</h1>
          <div className="hidden lg:flex gap-5 text-sm font-medium text-zinc-400">
            <span className="hover:text-white cursor-pointer transition">Home</span>
            <span className="hover:text-white cursor-pointer transition">Series</span>
            <span className="hover:text-white cursor-pointer transition">New & Popular</span>
          </div>
        </div>
      </nav>

      {/* HERO HERO */}
      <header className="relative h-[70vh] flex items-center px-6 md:px-16 pt-20 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative z-10 max-w-2xl"
        >
          <h2 className="text-5xl md:text-8xl font-black mb-4 leading-[0.85] tracking-tighter">
            REALITY IS <br/><span className="text-red-600">FLUID.</span>
          </h2>
          <p className="text-zinc-400 text-base md:text-xl mb-8 max-w-lg">
            Experience the first interface that adapts to your observation. 
            The content only stabilizes when you're ready to watch.
          </p>
          <div className="flex gap-4">
            <button className="bg-white text-black px-10 py-3 rounded text-lg font-bold hover:bg-zinc-200 transition">Play</button>
            <button className="bg-zinc-500/40 text-white px-10 py-3 rounded text-lg font-bold backdrop-blur-md hover:bg-zinc-500/60 transition">Info</button>
          </div>
        </motion.div>
        
        {/* Decorative Background Blob */}
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] animate-pulse" />
      </header>

      {/* DYNAMIC GRID */}
      <main className="px-6 md:px-16 pb-24 relative z-20">
        <h3 className="text-xl font-bold mb-8 tracking-tight">Observed for You</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
          {movies.map((movie) => (
            <QuantumTile key={movie.id} title={movie.title} category={movie.category} />
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="p-10 text-center text-zinc-600 text-xs border-t border-zinc-900">
        <p>© 2025 Quantum UI Experiment. All states are probabilistic.</p>
      </footer>
    </div>
  );
}