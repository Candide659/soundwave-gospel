import { useEffect, useRef, useState } from 'react';
import { decode, time } from '../utils/format';

function Player({ track, onStep, onStart, liked, onLike }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [volume, setVolume] = useState(0.8);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    setPlaying(false);
    setProgress({ current: 0, total: 0 });
  }, [track?.id]);

  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume, track]);

  const toggle = () => {
    if (!track) return onStart();
    if (audio.current.paused) audio.current.play();
    else audio.current.pause();
  };
  const fullscreen = () =>
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  const active = (on) => (on ? 'text-rose-400' : 'text-white');

  return (
    <footer className="fixed inset-x-0 bottom-0 flex flex-wrap items-center gap-5 bg-[#12142b] px-6 py-3 text-white">
      <div className="flex w-56 min-w-0 items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-slate-700">♪</span>
        <div className="min-w-0">
          <p className="truncate text-sm text-rose-400">{track ? decode(track.title) : 'Aucun titre'}</p>
          <p className="truncate text-xs">{error || track?.channel}</p>
        </div>
        {track && <button type="button" aria-label="Aimer" onClick={() => onLike(track.id)}>{liked.includes(track.id) ? '♥' : '♡'}</button>}
      </div>

      <div className="min-w-60 flex-1">
        <div className="flex items-center justify-center gap-6">
          <button type="button" aria-label="Aléatoire" onClick={() => setShuffle(!shuffle)} className={active(shuffle)}>⇄</button>
          <button type="button" aria-label="Précédent" onClick={() => onStep(-1)} className="text-rose-400">⏮</button>
          <button type="button" aria-label="Lecture ou pause" onClick={toggle} className="size-10 rounded-full border-2 border-rose-400 text-rose-400">{playing ? '❚❚' : '▶'}</button>
          <button type="button" aria-label="Suivant" onClick={() => onStep(1, shuffle)} className="text-rose-400">⏭</button>
          <button type="button" aria-label="Répéter" onClick={() => setRepeat(!repeat)} className={active(repeat)}>🔁</button>
        </div>
        <div className="mt-1 flex items-center gap-3 text-xs">
          {time(progress.current)}
          <input type="range" aria-label="Progression" max={progress.total} value={progress.current}
            onChange={(e) => { if (audio.current) audio.current.currentTime = Number(e.target.value); }} className="flex-1 accent-rose-500" />
          {time(progress.total)}
        </div>
      </div>

      <a href="#titres" aria-label="Liste des titres">☰</a>
      <span aria-hidden="true">🖥</span>
      <span aria-hidden="true">🔊</span>
      <input type="range" aria-label="Volume" max="1" step="0.05" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-24 accent-rose-500" />
      <button type="button" aria-label="Plein écran" onClick={fullscreen}>⤢</button>

      {track && (
        <audio key={track.id} ref={audio} src={track.src} autoPlay loop={repeat}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onEnded={() => onStep(1, shuffle)}
          onTimeUpdate={(e) => setProgress({ current: e.target.currentTime, total: e.target.duration || 0 })}
          onError={() => setError('Fichier audio introuvable')} />
      )}
    </footer>
  );
}

export default Player;