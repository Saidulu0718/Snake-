import React from 'react';
import { useSnakeGame } from '../hooks/useSnakeGame';

export default function SnakeGame() {
  const {
    snake,
    food,
    score,
    gameOver,
    isPaused,
    gridSize,
    resetGame,
    setIsPaused
  } = useSnakeGame();

  return (
    <div className="flex flex-col gap-5 h-full w-full">
      {/* Score Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl tracking-tight font-light">VIRTUAL <span className="font-extrabold text-[#00f3ff]">SYNTH</span> SNAKE</h1>
        </div>
        <div className="font-mono text-right">
          <div className="text-[10px] uppercase opacity-50">Score</div>
          <div className="text-[32px] font-extrabold text-[#39ff14] drop-shadow-[0_0_15px_rgba(57,255,20,0.4)] leading-none">
            {score.toString().padStart(6, '0')}
          </div>
        </div>
      </div>

      {/* Game Board */}
      <div className="flex-grow bg-black border-2 border-[#00f3ff] rounded-xl relative shadow-[inset_0_0_40px_rgba(0,243,255,0.1),0_0_20px_rgba(0,243,255,0.1)] flex items-center justify-center overflow-hidden p-4">
        <div 
          className="grid gap-[1px] w-full h-full max-w-[min(100%,_60vh)] max-h-[min(100%,_60vh)] aspect-square mx-auto"
          style={{ 
            gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`
          }}
        >
          {Array.from({ length: gridSize * gridSize }).map((_, i) => {
            const x = i % gridSize;
            const y = Math.floor(i / gridSize);
            
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`
                  w-full h-full transition-all duration-75
                  ${isHead ? 'bg-[#fff] shadow-[0_0_15px_#fff] rounded-sm z-10' : ''}
                  ${isBody ? 'bg-[#39ff14] shadow-[0_0_8px_#39ff14] rounded-sm' : ''}
                  ${isFood ? 'bg-[#ff00ff] shadow-[0_0_10px_#ff00ff] rounded-full scale-75' : ''}
                  ${!isHead && !isBody && !isFood ? 'bg-transparent' : ''}
                `}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#050508]/80 backdrop-blur-sm rounded-xl">
            <div className="text-center p-8 border border-[#00f3ff]/30 bg-[rgba(15,15,25,0.9)] rounded-2xl shadow-[0_0_40px_rgba(0,243,255,0.2)]">
              {gameOver ? (
                <>
                  <h2 className="text-4xl font-black text-[#ff00ff] mb-2 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,0,255,0.8)]">
                    Game Over
                  </h2>
                  <p className="text-[#00f3ff] font-mono text-xl mb-6">Final Score: {score}</p>
                  <button 
                    onClick={resetGame}
                    className="px-8 py-3 bg-[#00f3ff]/20 border-2 border-[#00f3ff] text-[#00f3ff] font-bold uppercase tracking-widest rounded-lg hover:bg-[#00f3ff] hover:text-black hover:shadow-[0_0_20px_rgba(0,243,255,0.8)] transition-all"
                  >
                    Play Again
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-black text-[#00f3ff] mb-6 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(0,243,255,0.8)]">
                    Paused
                  </h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-8 py-3 bg-[#ff00ff]/20 border-2 border-[#ff00ff] text-[#ff00ff] font-bold uppercase tracking-widest rounded-lg hover:bg-[#ff00ff] hover:text-black hover:shadow-[0_0_20px_rgba(255,0,255,0.8)] transition-all"
                  >
                    Resume
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
