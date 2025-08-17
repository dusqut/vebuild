'use client';

import React, { useState, useRef, useEffect } from 'react';
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaVolumeUp, FaVolumeMute, FaMusic } from 'react-icons/fa';

interface MusicTrack {
  id: string;
  title: string;
  artist?: string;
  url: string;
}

interface MusicPlayerProps {
  tracks: MusicTrack[];
  autoPlay?: boolean;
  className?: string;
}

export default function MusicPlayer({ tracks, autoPlay = false, className = "" }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [isMinimized, setIsMinimized] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    console.log('Loading track:', currentTrack.title, 'URL:', currentTrack.url);
    setIsLoading(true);
    setHasError(false);
    setErrorMessage('');
    
    audio.src = currentTrack.url;

    const setAudioData = () => {
      setDuration(audio.duration);
      setCurrentTime(audio.currentTime);
      setIsLoading(false);
      console.log('Audio loaded successfully:', currentTrack.title);
    };

    const setAudioTime = () => setCurrentTime(audio.currentTime);

    const handleEnded = () => {
      nextTrack();
    };

    const handleLoadStart = () => {
      setIsLoading(true);
      console.log('Loading audio:', currentTrack.title);
    };
    
    const handleCanPlay = () => {
      setIsLoading(false);
      console.log('Audio can play:', currentTrack.title);
    };

    const handleError = (e: any) => {
      setIsLoading(false);
      setHasError(true);
      setErrorMessage('Unable to load audio. Please check the file URL.');
      console.error('Audio error:', e, 'URL:', currentTrack.url);
    };

    const handleLoadedData = () => {
      console.log('Audio data loaded for:', currentTrack.title);
      setIsLoading(false);
      setHasError(false);
      setErrorMessage('');
    };

    audio.addEventListener('loadeddata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('error', handleError);
    audio.addEventListener('loadedmetadata', handleLoadedData);
    audio.volume = volume;

    if (autoPlay && !isPlaying) {
      audio.play().catch((error) => {
        console.log('Autoplay prevented by browser:', error);
      });
      setIsPlaying(true);
    }

    return () => {
      audio.removeEventListener('loadeddata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('loadedmetadata', handleLoadedData);
    };
  }, [currentTrackIndex, volume, autoPlay]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || isLoading) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        console.log('Attempting to play:', currentTrack.title, 'URL:', currentTrack.url);
        await audio.play();
        setIsPlaying(true);
        console.log('Playback started successfully');
      } catch (error) {
        console.error('Playback failed:', error);
        // Try to reload the audio source
        audio.load();
      }
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    const progressBar = progressRef.current;
    if (!audio || !progressBar || isLoading) return;

    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume;
        setIsMuted(false);
      } else {
        audioRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  if (!tracks.length) return null;

  return (
    <>
      <audio ref={audioRef} preload="metadata" />
      
      <div className={`footer-music-player ${isMinimized ? 'minimized' : 'expanded'} ${className}`}>
        <button 
          className="player-toggle"
          onClick={() => setIsMinimized(!isMinimized)}
          aria-label={isMinimized ? 'Expand music player' : 'Minimize music player'}
        >
          <FaMusic />
          {isPlaying && <span className="playing-indicator">♪</span>}
        </button>
        
        {!isMinimized && (
          <div className="player-content">
            <div className="track-info">
              <div className="track-title">{currentTrack?.title || 'Unknown Track'}</div>
              <div className="track-artist">{currentTrack?.artist || 'VeBuild Playlist'}</div>
              {hasError && <div className="error-message">{errorMessage}</div>}
            </div>
            
            <div className="player-controls">
              <button 
                onClick={prevTrack}
                className="control-button"
                aria-label="Previous track"
                disabled={tracks.length <= 1}
              >
                <FaStepBackward />
              </button>
              
              <button 
                onClick={togglePlay}
                className="play-button"
                aria-label={isPlaying ? 'Pause' : 'Play'}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="loading-spinner"></div>
                ) : isPlaying ? (
                  <FaPause />
                ) : (
                  <FaPlay />
                )}
              </button>
              
              <button 
                onClick={nextTrack}
                className="control-button"
                aria-label="Next track"
                disabled={tracks.length <= 1}
              >
                <FaStepForward />
              </button>
            </div>
            
            <div className="progress-container">
              <span className="time-display">{formatTime(currentTime)}</span>
              <div 
                className="progress-bar"
                ref={progressRef}
                onClick={handleProgressClick}
              >
                <div 
                  className="progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="time-display">{formatTime(duration)}</span>
            </div>
            
            <div className="volume-controls">
              <button 
                onClick={toggleMute}
                className="volume-button"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="volume-slider"
                aria-label="Volume"
              />
            </div>
            
            <div className="track-counter">
              {currentTrackIndex + 1} / {tracks.length}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
