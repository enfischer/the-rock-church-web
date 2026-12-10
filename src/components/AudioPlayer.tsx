'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, RotateCcw, RotateCw, Download, FileText } from 'lucide-react';
import { Sermon } from '@/lib/data';

interface AudioPlayerProps {
  sermon: Sermon;
}

export default function AudioPlayer({ sermon }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.load();
    }
  }, [sermon]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const toggleSpeed = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const nextIndex = (speeds.indexOf(playbackRate) + 1) % speeds.length;
    const nextRate = speeds[nextIndex];
    setPlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  };

  const skipTime = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(Math.max(audioRef.current.currentTime + seconds, 0), duration || 1000);
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const minutes = Math.floor(secs / 60);
    const remainingSeconds = Math.floor(secs % 60);
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  if (sermon.videoUrl) {
    const videoId = sermon.videoUrl.includes('/embed/')
      ? sermon.videoUrl.split('/embed/')[1].split('?')[0]
      : '';
    const youtubeWatchUrl = videoId
      ? `https://www.youtube.com/watch?v=${videoId}`
      : sermon.videoUrl;

    return (
      <div className="bg-compass-navy-card border border-white/10 rounded-2xl p-5 sm:p-6 text-white shadow-xl glow-teal">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-bold text-compass-cyan uppercase tracking-wider bg-compass-cyan/10 px-2.5 py-1 rounded-full border border-compass-cyan/20">
              Series: {sermon.series}
            </span>
            <h3 className="text-xl font-bold text-white mt-1.5">{sermon.title}</h3>
            <p className="text-sm text-slate-300">
              {sermon.speaker} • {sermon.date}
            </p>
          </div>
          <a
            href={youtubeWatchUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold bg-white/10 hover:bg-white/20 text-slate-100 px-3.5 py-2 rounded-lg border border-white/15 transition-colors self-start sm:self-center whitespace-nowrap"
          >
            Watch on YouTube
          </a>
        </div>

        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black/50 border border-white/10">
          <iframe
            src={sermon.videoUrl}
            title={sermon.title}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <span>Sermon video via St. Mark Lutheran Church (WELS)</span>
          <a
            href="https://www.stmark-wels.org/church/worship.phtml"
            target="_blank"
            rel="noreferrer"
            className="text-compass-cyan hover:underline font-semibold"
          >
            More sermons at stmark-wels.org →
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-compass-navy-card border border-white/10 rounded-2xl p-6 text-white shadow-xl glow-teal">
      <audio
        ref={audioRef}
        src={sermon.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <span className="text-xs font-bold text-compass-cyan uppercase tracking-wider bg-compass-cyan/10 px-2.5 py-1 rounded-full border border-compass-cyan/20">
            Series: {sermon.series}
          </span>
          <h3 className="text-xl font-bold text-white mt-1.5">{sermon.title}</h3>
          <p className="text-sm text-slate-400">
            {sermon.speaker} • {sermon.scripture} • {sermon.date}
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={toggleSpeed}
            className="text-xs font-bold bg-white/10 hover:bg-white/20 text-slate-200 px-3 py-1.5 rounded-lg border border-white/10 transition-colors"
            title="Change Playback Speed"
          >
            {playbackRate}x
          </button>
          <a
            href={sermon.audioUrl}
            download
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition-colors"
            title="Download Audio MP3"
          >
            <Download className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <input
          type="range"
          min={0}
          max={duration || 100}
          value={currentTime}
          onChange={handleSeek}
          aria-label="Seek audio position"
          className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-compass-cyan"
        />
        <div className="flex justify-between text-xs text-slate-300 font-mono">
          <span>{formatTime(currentTime)}</span>
          <span>{duration ? formatTime(duration) : sermon.duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-6 mt-4">
        <button
          onClick={() => skipTime(-15)}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          title="Rewind 15 seconds"
          aria-label="Rewind 15 seconds"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <button
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-compass-teal to-compass-cyan text-compass-navy flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform font-bold"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
        </button>

        <button
          onClick={() => skipTime(30)}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          title="Forward 30 seconds"
          aria-label="Forward 30 seconds"
        >
          <RotateCw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
