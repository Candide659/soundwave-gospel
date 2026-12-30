import { useEffect, useRef, useState } from 'react';
import { decode, time } from '../utils/format';

function Player({ track, onPrevious, onNext, onError }) {
  const audio = useRef(null); // désigne la balise <audio>
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [volume, setVolume] = useState(0.8);

  // Applique le volume, aussi quand le titre change
  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume, track]);

  if (!track) return null; // rien à afficher sans titre

  const toggle = () => (audio.current.paused ? audio.current.play() : audio.current.pause());

  return (
    <footer className="fixed inset-x-0 bottom-0 flex flex-wrap items-center gap-4 bg-slate-900 px-6 py-3 text-white">
      <div className="w-56 min-w-0">
        <p className="truncate font-medium text-rose-400">{decode(track.title)}</p>
        <p className="truncate text-sm">{track.artist}</p>
      </div>

      <div className="min-w-64 flex-1">
        <div className="flex items-center justify-center gap-6 text-xl text-rose-400">
          <button type="button" onClick={onPrevious} aria-label="Précédent">⏮</button>
          <button type="button" onClick={toggle} aria-label="Lecture ou pause" className="size-11 rounded-full border-2 border-rose-400 text-base">
            {playing ? '❚❚' : '▶'}
          </button>
          <button type="button" onClick={onNext} aria-label="Suivant">⏭</button>
        </div>
        <div className="flex items-center gap-3 text-xs">
          {time(progress.current)}
          <input type="range" aria-label="Progression" max={progress.total} value={progress.current}
            onChange={(e) => { audio.current.currentTime = e.target.value; }}
            className="flex-1 accent-rose-500" />
          {time(progress.total)}
        </div>
      </div>

      <input type="range" aria-label="Volume" max="1" step="0.05" value={volume}
        onChange={(e) => setVolume(Number(e.target.value))} className="w-24 accent-rose-500" />

      <audio key={track.url} ref={audio} src={track.url} autoPlay
        onLoadStart={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={onNext}
        onTimeUpdate={(e) => setProgress({ current: e.target.currentTime, total: e.target.duration || 0 })}
        onError={onError} />
    </footer>
  );
}

export default Player;