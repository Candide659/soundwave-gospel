import Explorer from './components/Explorer';
import { useState , useEffect  } from 'react';
import api from './services/api';
import { getArchiveAudio } from './services/archiveService';
import { decode } from './utils/format';
import SearchBar from './components/SearchBar';
import TrackList from './components/TrackList';
import Player from './components/Player';
import { artist } from './utils/format';



function App() {
  const [query, setQuery] = useState('');
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentAudio, setCurrentAudio] = useState(null);
  const [recent, setRecent] = useState(() =>
    JSON.parse(localStorage.getItem('recherches') || '[]')
  );
  const [searchTerm, setSearchTerm] = useState('gospel');


  useEffect(() => {
    localStorage.setItem('recherches', JSON.stringify(recent));
  }, [recent]);

  const loadSongs = async (q) => {
    try {
      setLoading(true);
      setError('');
      const { data } = await api.get('/songs/archive/search', { params: { q } });
      setSongs(data);
    } catch {
      setError('Impossible de récupérer les chansons.');
      setSongs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSongs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    loadSongs(query);
    setSearchTerm(query);
    setRecent((list) => [query, ...list.filter((r) => r !== query)].slice(0, 6));
  };

  const handleSelectSong = async (song) => {
    try {
      setError('');
      setCurrentAudio(null);

      const audioData = await getArchiveAudio(song.identifier);
      const files = audioData.audioFiles || [];
      const formats = ['.mp3', '.m4a', '.ogg', '.wav', '.flac'];
      const file = formats
      .map((ext) => files.find((f) => f.name.toLowerCase().endsWith(ext)))
      .find(Boolean);

      if (!file) {
        setError("Aucun fichier audio disponible pour cette chanson.");
        return;
      }

      setCurrentAudio({ id: song.identifier, title: audioData.title, artist: artist(song), url: file.url });
    } catch (err) {
      setError("Impossible de récupérer l'audio de cette chanson.");
    }
  };

    const step = (direction) => {
    const i = songs.findIndex((s) => s.identifier === currentAudio?.id);
    const next = songs[(i + direction + songs.length) % songs.length];
    if (next) handleSelectSong(next);
  };


  return (
    <div className="app">
    <main>
      <h1>SoundWave Gospel</h1>
      <p>Découvre la musique gospel.</p>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Rechercher une chanson..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Recherche...' : 'Rechercher'}
        </button>
      </form>

        {recent.length > 0 && (
        <nav className="recent" aria-label="Recherches récentes">
          <span>Récentes :</span>
          {recent.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => { setQuery(r); loadSongs(r); setSearchTerm(r); }}
            >
              {r}
            </button>
          ))}
        </nav>
      )}

      {error && <p>{error}</p>}
      
      

      <Explorer search={searchTerm} />
      <TrackList songs={songs} loading={loading} currentId={currentAudio?.id} onSelect={handleSelectSong} />
      
    </main>

    <Player
        track={currentAudio}
        onPrevious={() => step(-1)}
        onNext={() => step(1)}
        onError={() => { setCurrentAudio(null); setError("Ce fichier audio n'est pas accessible."); }}
      />

          <aside>
        <h3>Recherches récentes</h3>
        {recent.map((r) => (
          <button key={r} type="button" onClick={() => { setQuery(r); loadSongs(r); setSearchTerm(r); }}>{r}</button>
        ))}
      </aside>
    </div>
  );
}

export default App;
