import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'Cyberpunk City (AI Gen)',
    url: 'https://actions.google.com/sounds/v1/science_fiction/sci_fi_drone.ogg',
  },
  {
    id: 2,
    title: 'Neon Drive (AI Gen)',
    url: 'https://actions.google.com/sounds/v1/science_fiction/alien_breath.ogg',
  },
  {
    id: 3,
    title: 'Digital Horizon (AI Gen)',
    url: 'https://actions.google.com/sounds/v1/science_fiction/space_wind.ogg',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentTime = audioRef.current?.currentTime || 0;
  const duration = audioRef.current?.duration || 0;

  return (
    <div className="w-full flex items-center gap-4 md:gap-10">
      
      {/* Now Playing */}
      <div className="flex items-center gap-4 w-[220px] shrink-0">
        <div className="w-12 h-12 rounded-md bg-gradient-to-tr from-[#00f3ff] to-[#ff00ff] shrink-0" />
        <div className="overflow-hidden">
          <div className="text-[14px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
            {currentTrack.title}
          </div>
          <div className="text-[11px] opacity-60">
            Track {currentTrackIndex + 1} of {TRACKS.length}
          </div>
        </div>
      </div>

      {/* Controls Main */}
      <div className="flex items-center gap-6 shrink-0">
        <button onClick={prevTrack} className="text-[#e0e0ff] opacity-80 hover:opacity-100 transition-opacity">
          <SkipBack size={20} />
        </button>
        <button 
          onClick={togglePlay}
          className="w-12 h-12 rounded-full bg-[#e0e0ff] text-[#050508] flex items-center justify-center hover:scale-105 transition-transform"
        >
          {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
        </button>
        <button onClick={nextTrack} className="text-[#e0e0ff] opacity-80 hover:opacity-100 transition-opacity">
          <SkipForward size={20} />
        </button>
      </div>

      {/* Progress Container */}
      <div className="flex-grow flex items-center gap-3 hidden md:flex">
        <span className="font-mono text-[11px] opacity-60 w-10 text-right">{formatTime(currentTime)}</span>
        <div className="h-1 flex-grow bg-[rgba(255,255,255,0.1)] rounded-full relative overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-[#00f3ff] shadow-[0_0_10px_#00f3ff]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-mono text-[11px] opacity-60 w-10">{formatTime(duration)}</span>
      </div>

      {/* Volume Control */}
      <div className="flex items-center gap-2 w-[100px] shrink-0 hidden sm:flex">
        <button onClick={() => setIsMuted(!isMuted)} className="text-[14px] text-[#e0e0ff] opacity-80 hover:opacity-100">
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <div className="h-[2px] flex-grow bg-[rgba(255,255,255,0.1)] rounded-full relative overflow-hidden">
          <div className="absolute top-0 left-0 h-full bg-[#e0e0ff]" style={{ width: isMuted ? '0%' : '75%' }} />
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        loop={false}
      />
    </div>
  );
}
