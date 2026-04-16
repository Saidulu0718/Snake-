import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="h-screen w-screen bg-[#050508] text-[#e0e0ff] font-sans overflow-hidden relative flex flex-col">
      {/* Background Glow */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none" 
        style={{ 
          background: 'radial-gradient(circle at 80% 20%, rgba(255, 0, 255, 0.1) 0%, transparent 40%), radial-gradient(circle at 20% 80%, rgba(0, 243, 255, 0.1) 0%, transparent 40%)' 
        }} 
      />

      {/* Layout Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[280px_1fr] grid-rows-[1fr_auto] lg:grid-rows-[1fr_100px] gap-5 p-6 h-full w-full max-w-7xl mx-auto">
        
        {/* Sidebar */}
        <aside className="bg-[rgba(15,15,25,0.8)] backdrop-blur-[20px] border border-[rgba(255,255,255,0.1)] rounded-[20px] p-5 hidden lg:flex flex-col gap-5">
          <div className="section">
            <p className="text-[12px] uppercase tracking-[2px] opacity-50 mb-2">System</p>
            <div className="text-[14px] opacity-80">
              Neon Snake Beats v2.0<br/>
              Status: Online
            </div>
          </div>
          <div className="section mt-auto">
            <p className="text-[12px] uppercase tracking-[2px] opacity-50 mb-2">Controls</p>
            <div className="text-[12px] leading-[1.6] opacity-80">
              Use Arrow Keys or WASD to move.<br/>
              Eat Magenta orbs for points.<br/>
              Don't hit the cyan walls.
            </div>
          </div>
        </aside>

        {/* Game Area */}
        <main className="flex flex-col min-h-0">
          <SnakeGame />
        </main>

        {/* Player Bar */}
        <footer className="lg:col-span-2 bg-[rgba(15,15,25,0.8)] backdrop-blur-[20px] border border-[rgba(255,255,255,0.1)] rounded-[20px] flex items-center px-6 h-[100px]">
          <MusicPlayer />
        </footer>
        
      </div>
    </div>
  );
}
