import { useState, useRef, useEffect } from "react";
import "../blocks/player.css";

function AudioPlayer({ src, title, artist }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const setAudioDuration = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", setAudioDuration);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", setAudioDuration);
      audio.removeEventListener("ended", onEnded);
    };
  }, [src]);

  const togglePlay = () => {
    if (!src) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const time = (e.target.value / 100) * duration;
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolume = (e) => {
    const vol = e.target.value / 100;
    audioRef.current.volume = vol;
    setVolume(vol);
  };

  const formatTime = (secs) => {
    if (!secs || isNaN(secs)) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="player">
      <audio ref={audioRef} src={src} preload="metadata" />
      <button
        className={`player__play-btn ${isPlaying ? "player__play-btn_playing" : ""}`}
        onClick={togglePlay}
        disabled={!src}
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? "||" : "\u25B6"}
      </button>
      <div className="player__info">
        <p className="player__title">{title}</p>
        <p className="player__artist">{artist}</p>
      </div>
      <div className="player__controls">
        <span className="player__time">{formatTime(currentTime)}</span>
        <input
          type="range"
          className="player__progress"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
        />
        <span className="player__time">{formatTime(duration)}</span>
      </div>
      <div className="player__volume">
        <input
          type="range"
          className="player__volume-slider"
          min="0"
          max="100"
          value={volume * 100}
          onChange={handleVolume}
        />
      </div>
    </div>
  );
}

export default AudioPlayer;
