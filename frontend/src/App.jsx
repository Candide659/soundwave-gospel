import { useState, useEffect } from 'react';
import Explorer from './components/Explorer';
import TrackList from './components/TrackList';
import Player from './components/Player';
import Sidebar from './components/Sidebar';
import Carrousel from './components/Carrousel';
import { searchYoutube } from './services/youtubeApi';
import { audios } from './data/audios';
import { decode } from './utils/format';

const lire = (cle) => JSON.parse(localStorage.getItem(cle) || '[]');
const populaires = ['Louange', 'Adoration', 'Chorale', 'Worship'];

function App() {
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [track, setTrack] = useState(null);
  const [video, setVideo] = useState(null);
  const [recent, setRecent] = useState(() => lire('recherches'));
  const [history, setHistory] = useState(() => lire('historique'));
  const [liked, setLiked] = useState(() => lire('aimes'));

  useEffect(() => { localStorage.setItem('recherches', JSON.stringify(recent)); }, [recent]);
  useEffect(() => { localStorage.setItem('historique', JSON.stringify(history)); }, [history]);
  useEffect(() => { localStorage.setItem('aimes', JSON.stringify(liked)); }, [liked]);

  const loadVideos = async (q = '') => {
    try {
      setLoading(true);
      setError('');
      setVideos(await searchYoutube(q));
    } catch {
      setError('Impossible de récupérer les vidéos.');
      setVideos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadVideos(); }, []);

  const search = (q) => {
    if (!q.trim()) return;
    setQuery(q);
    loadVideos(q);
    setRecent((l) => [q, ...l.filter((r) => r !== q)].slice(0, 5));
  };

  // Un élément avec videoId ouvre la vidéo, sinon il se lit en audio
  const play = (item) => {
    setTrack(item.videoId ? null : item);
    setVideo(item.videoId ? item : null);
    const id = item.videoId || item.id;
    setHistory((l) => [item, ...l.filter((x) => (x.videoId || x.id) !== id)].slice(0, 8));
  };

  const step = (direction, shuffle) => {
    const i = audios.findIndex((a) => a.id === track?.id);
    const next = shuffle
      ? (i + 1 + Math.floor(Math.random() * (audios.length - 1))) % audios.length
      : (i + direction + audios.length) % audios.length;
    play(audios[next]);
  };

  const like = (id) => setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(0,1fr)_230px]">
      <main className="min-w-0 px-8 py-6 pb-40">
        <header className="flex flex-wrap items-center gap-8 text-sm font-medium">
          <h1 className="font-bold text-emerald-600">ılı SoundWave</h1>
          <span>Explorer</span><span>Artistes</span><span>Podcasts</span>
          <form className="min-w-56 flex-1" onSubmit={(e) => { e.preventDefault(); search(query); }}>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="🔍 Rechercher des artistes ou des chansons" className="w-full rounded-full bg-zinc-200 px-5 py-2" />
          </form>
          <span aria-hidden="true">⚙</span>
        </header>

        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          {recent.map((r) => (
            <span key={r} className="flex gap-2 rounded-full bg-white px-3 py-1">
              <button type="button" onClick={() => search(r)}>{r}</button>
              <button type="button" aria-label={`Retirer ${r}`} onClick={() => setRecent((l) => l.filter((x) => x !== r))}>×</button>
            </span>
          ))}
        </div>
        {error && <p className="mt-3 text-rose-600">{error}</p>}

        <Explorer videos={videos} loading={loading} onSelect={play} />

        <div className="grid gap-10 xl:grid-cols-2">
          <TrackList songs={audios} currentId={track?.id} onSelect={play} liked={liked} onLike={like} />
          <div className="min-w-0">
            <Carrousel title="Écoutés récemment">
              {history.length === 0 && <p className="text-sm">Aucune écoute pour le moment.</p>}
              {history.map((x) => (
                <button key={x.videoId || x.id} type="button" onClick={() => play(x)} className="w-28 shrink-0 text-left">
                  {x.thumbnail
                    ? <img src={x.thumbnail} alt="" className="size-28 rounded-xl object-cover" />
                    : <span className="grid size-28 place-items-center rounded-xl bg-slate-700 text-2xl text-white">♪</span>}
                  <span className="mt-2 block truncate text-sm">{decode(x.title)}</span>
                  <small className="block truncate text-slate-500">{x.channel}</small>
                </button>
              ))}
            </Carrousel>
            <Carrousel title="Playlists populaires">
              {populaires.map((p) => (
                <button key={p} type="button" onClick={() => search(p)} className="grid size-28 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-indigo-900 font-semibold text-white">{p}</button>
              ))}
            </Carrousel>
          </div>
        </div>
      </main>

      <Sidebar />

      {video && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-black/80 p-6">
          <div className="w-full max-w-3xl">
            <button type="button" onClick={() => setVideo(null)} className="mb-2 block ml-auto text-white">✕ Fermer</button>
            <iframe className="aspect-video w-full" title={video.title} allow="autoplay; encrypted-media; fullscreen" allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin" src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`} />
          </div>
        </div>
      )}

      <Player track={track} onStep={step} onStart={() => play(audios[0])} liked={liked} onLike={like} />
    </div>
  );
}

export default App;