'use client';

import React, { useState, useRef, useEffect } from 'react';
import { FaPlay, FaPause, FaStepForward, FaStepBackward } from 'react-icons/fa';

interface MusicTrack {
  id: string;
  title: string;
  artist?: string;
  url: string;
}

interface WaveformPlayerProps {
  tracks: MusicTrack[];
  autoPlay?: boolean;
  className?: string;
  onTrackChange?: (track: MusicTrack) => void;
}

export default function WaveformPlayer({ tracks, autoPlay = false, className = "", onTrackChange }: WaveformPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = tracks[currentTrackIndex];

  // Generate waveform bars with varying heights
  const generateWaveform = () => {
    const bars = [];
    const barCount = 60; // Number of bars in waveform
    
    for (let i = 0; i < barCount; i++) {
      // Create realistic waveform pattern
      const progress = i / barCount;
      const isActive = duration > 0 ? progress <= (currentTime / duration) : false;
      
      // Vary bar heights for realistic waveform look
      let height;
      if (i < 10 || i > 50) {
        height = Math.random() * 0.3 + 0.2; // Quieter at start/end
      } else if (i >= 20 && i <= 40) {
        height = Math.random() * 0.8 + 0.6; // Louder in middle
      } else {
        height = Math.random() * 0.6 + 0.3; // Medium height
      }
      
      bars.push(
        <div
          key={i}
          className={`waveform-bar ${isActive ? 'active' : ''} ${isPlaying ? 'animated' : ''}`}
          style={{ 
            height: `${height * 100}%`,
            animationDelay: `${i * 0.05}s`
          }}
        />
      );
    }
    return bars;
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    console.log('Loading track:', currentTrack.title, 'URL:', currentTrack.url);
    setIsLoading(true);
    setHasError(false);
    
    // Pause current audio before switching
    audio.pause();
    audio.currentTime = 0;
    setCurrentTime(0);
    
    audio.src = currentTrack.url;

    const handleLoadedData = () => {
      setDuration(audio.duration);
      setIsLoading(false);
      console.log('Audio loaded successfully:', currentTrack.title);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      console.log('Track ended, moving to next track');
      if (currentTrackIndex < tracks.length - 1) {
        const nextIndex = currentTrackIndex + 1;
        setCurrentTrackIndex(nextIndex);
        
        // Ensure next track plays automatically
        setTimeout(() => {
          const audio = audioRef.current;
          if (audio) {
            audio.play().then(() => {
              setIsPlaying(true);
              console.log('Next track started playing automatically');
            }).catch((error) => {
              console.error('Failed to auto-play next track:', error);
              setIsPlaying(false);
            });
          }
        }, 100);
      } else {
        console.log('Reached end of playlist');
        setIsPlaying(false);
        setCurrentTime(0);
        setCurrentTrackIndex(0); // Reset to first track
      }
    };

    const handleError = (e: any) => {
      setIsLoading(false);
      setHasError(true);
      console.error('Audio error:', e, 'URL:', currentTrack.url);
    };

    const handleCanPlay = () => {
      setIsLoading(false);
      console.log('Audio can play:', currentTrack.title);
      
      // Auto-play if this is initial autoPlay or if music was already playing
      if (autoPlay || isPlaying) {
        audio.play().then(() => {
          setIsPlaying(true);
          console.log('Track auto-played successfully');
        }).catch((error) => {
          console.log('Autoplay prevented by browser:', error);
          setIsPlaying(false);
        });
      }
    };

    audio.addEventListener('loadeddata', handleLoadedData);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    audio.addEventListener('canplay', handleCanPlay);

    return () => {
      audio.removeEventListener('loadeddata', handleLoadedData);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, [currentTrackIndex, tracks.length]); // Removed isPlaying and autoPlay from dependencies

  // Separate effect for initial autoplay
  useEffect(() => {
    if (autoPlay && currentTrackIndex === 0 && !isPlaying) {
      const audio = audioRef.current;
      if (audio) {
        setTimeout(() => {
          audio.play().then(() => {
            setIsPlaying(true);
            console.log('Initial autoplay started');
          }).catch((error) => {
            console.log('Initial autoplay prevented by browser:', error);
          });
        }, 500); // Wait for track to load
      }
    }
  }, [autoPlay]);

  // Call onTrackChange when current track changes
  useEffect(() => {
    if (onTrackChange && currentTrack) {
      onTrackChange(currentTrack);
    }
  }, [currentTrackIndex, onTrackChange, currentTrack]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || isLoading || hasError) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        console.log('Attempting to play:', currentTrack.title);
        await audio.play();
        setIsPlaying(true);
        console.log('Playback started successfully');
      } catch (error) {
        console.error('Playback failed:', error);
        setHasError(true);
      }
    }
  };

  const nextTrack = () => {
    const wasPlaying = isPlaying;
    console.log('Next track clicked, wasPlaying:', wasPlaying);
    
    if (currentTrackIndex < tracks.length - 1) {
      setCurrentTrackIndex(prev => prev + 1);
    } else {
      setCurrentTrackIndex(0); // Loop back to first track
    }
    
    // If music was playing, ensure the next track plays
    if (wasPlaying) {
      setIsPlaying(true);
      setTimeout(() => {
        const audio = audioRef.current;
        if (audio) {
          audio.play().then(() => {
            console.log('Manual next track started playing');
          }).catch((error) => {
            console.error('Failed to play next track:', error);
            setIsPlaying(false);
          });
        }
      }, 200); // Slightly longer delay for manual track changes
    }
  };

  const prevTrack = () => {
    const wasPlaying = isPlaying;
    console.log('Previous track clicked, wasPlaying:', wasPlaying);
    
    if (currentTrackIndex > 0) {
      setCurrentTrackIndex(prev => prev - 1);
    } else {
      setCurrentTrackIndex(tracks.length - 1); // Loop to last track
    }
    
    // If music was playing, ensure the previous track plays
    if (wasPlaying) {
      setIsPlaying(true);
      setTimeout(() => {
        const audio = audioRef.current;
        if (audio) {
          audio.play().then(() => {
            console.log('Manual previous track started playing');
          }).catch((error) => {
            console.error('Failed to play previous track:', error);
            setIsPlaying(false);
          });
        }
      }, 200); // Slightly longer delay for manual track changes
    }
  };

  const handleWaveformClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  if (!tracks.length) return null;

  return (
    <>
      <audio ref={audioRef} preload="metadata" />
      
      <div className={`waveform-player ${className}`}>
        <button 
          className="waveform-nav-btn"
          onClick={prevTrack}
          aria-label="Previous track"
          disabled={tracks.length <= 1}
        >
          <FaStepBackward />
        </button>
        
        <button 
          className={`waveform-play-btn ${isPlaying ? 'playing' : ''} ${isLoading ? 'loading' : ''} ${hasError ? 'error' : ''}`}
          onClick={togglePlay}
          disabled={isLoading || hasError}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isLoading ? (
            <div className="loading-spinner-mini"></div>
          ) : hasError ? (
            <span className="error-icon">⚠</span>
          ) : isPlaying ? (
            <FaPause />
          ) : (
            <FaPlay />
          )}
        </button>
        
        <div 
          className="waveform-container"
          onClick={handleWaveformClick}
          title={`${currentTrack.title} - ${currentTrack.artist || 'VeBuild'}`}
        >
          <div className="waveform-bars">
            {generateWaveform()}
          </div>
        </div>
        
        <button 
          className="waveform-nav-btn"
          onClick={nextTrack}
          aria-label="Next track"
          disabled={tracks.length <= 1}
        >
          <FaStepForward />
        </button>
        
        <div className="track-info-mini">
          <span className="track-title-mini">{currentTrack.title}</span>
          <span className="track-counter">{currentTrackIndex + 1}/{tracks.length}</span>
        </div>
      </div>
    </>
  );
}
