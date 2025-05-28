'use client';
import { useState, useRef, useEffect } from 'react';
import styles from './PodcastPlayer.module.css';
import Image from 'next/image';
import { Play, Pause, Volume2 } from 'lucide-react';

function PodcastPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    
    const setAudioData = () => {
      setDuration(audio.duration);
      setCurrentTime(audio.currentTime);
    };

    const setAudioTime = () => setCurrentTime(audio.currentTime);

    if (audio) {
      audio.addEventListener('loadeddata', setAudioData);
      audio.addEventListener('timeupdate', setAudioTime);

      return () => {
        audio.removeEventListener('loadeddata', setAudioData);
        audio.removeEventListener('timeupdate', setAudioTime);
      };
    }
  }, []);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * duration;
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <section className={styles.wrapper}>
      <h2 className={styles.title}>PODCAST</h2>
      <div className={styles.content}>
        <div className={styles.podcastInfo}>
          <h3 className={styles.episodeTitle}>
            Episodio 1: La Historia de FreshFusion® - Transformando la Alimentación en México
          </h3>
          <p className={styles.description}>
            En este episodio especial, Yair Salgado, emprendedor detrás de FreshFusion®, nos cuenta cómo nació este proyecto universitario que busca revolucionar la manera en que nos alimentamos.
          </p>
          <p className={styles.description}>
            Descubre cómo este equipo de jóvenes emprendedores está combatiendo la epidemia silenciosa de diabetes y obesidad en México, creando kits de almuerzo equilibrados que son deliciosos, prácticos y nutritivos.
          </p>

          {/* Reproductor de Audio */}
          <div className={styles.audioPlayer}>
            <audio
              ref={audioRef}
              src="/podcast-episode-1.MP3"
              onEnded={() => setIsPlaying(false)}
            />
            
            <div className={styles.playerControls}>
              <button 
                className={styles.playButton}
                onClick={togglePlayPause}
              >
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
              </button>
              
              <div className={styles.timeInfo}>
                <span className={styles.time}>{formatTime(currentTime)}</span>
                <div 
                  className={styles.progressBar}
                  onClick={handleSeek}
                >
                  <div 
                    className={styles.progressFill}
                    style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
                  />
                </div>
                <span className={styles.time}>{formatTime(duration)}</span>
              </div>
              
              <div className={styles.volumeControl}>
                <Volume2 size={20} className={styles.volumeIcon} />
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={handleVolumeChange}
                  className={styles.volumeSlider}
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.image}>
          <Image 
            src="/podcast-cover.png" 
            alt="Fresh Fusion Podcast Cover" 
            fill 
            className={styles.img} 
          />
        </div>
      </div>
    </section>
  );
}

export default PodcastPlayer;