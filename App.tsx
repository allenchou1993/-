import React, { useState } from 'react';
import { Experience } from './components/Experience';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('CHAOS');

  const toggleState = () => {
    setAppState((prev) => (prev === 'CHAOS' ? 'FORMED' : 'CHAOS'));
  };

  return (
    <div className="relative w-full h-screen bg-luxury-dark overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#022D18_0%,_#000000_100%)] opacity-80 z-0 pointer-events-none" />

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-10">
        <Experience state={appState} />
      </div>

      {/* UI Overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-8">
        
        {/* Header */}
        <header className="flex flex-col items-center text-center mt-4">
          <h1 className="font-display text-4xl md:text-6xl text-luxury-gold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wider">
            THE GRAND TREE
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-luxury-gold to-transparent mt-2" />
          <p className="font-serif text-luxury-lightGold text-sm md:text-lg mt-2 tracking-widest uppercase opacity-80">
            A Holiday Spectacle
          </p>
        </header>

        {/* Footer / Controls */}
        <footer className="mb-8 flex flex-col items-center pointer-events-auto">
          <button
            onClick={toggleState}
            className={`
              group relative px-12 py-4 
              overflow-hidden transition-all duration-500 ease-out
              bg-black/40 backdrop-blur-md border border-luxury-gold/50
              hover:border-luxury-gold hover:bg-black/60
              active:scale-95
            `}
          >
            {/* Button Inner Glow */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-luxury-gold/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            
            <span className="font-display text-xl text-luxury-gold font-bold tracking-widest relative z-10">
              {appState === 'CHAOS' ? 'ASSEMBLE' : 'SCATTER'}
            </span>
            
            {/* Ornamental Corners */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-luxury-gold" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-luxury-gold" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-luxury-gold" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-luxury-gold" />
          </button>
          
          <div className="mt-4 text-luxury-green/40 text-xs font-serif">
            INTERACTIVE EXPERIENCE
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
