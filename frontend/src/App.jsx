import ArchiveVideos from './components/ArchiveVideos';
import { useState , useEffect  } from 'react';
import api from './services/api';
import { getArchiveAudio } from './services/archiveService';
import './App.css';
import Skeletons from './components/Skeletons';
import { decode } from './utils/decode';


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

      setCurrentAudio({ id: song.identifier, title: audioData.title, url: file.url });
    } catch (err) {
      setError("Impossible de récupérer l'audio de cette chanson.");
    }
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
      
      {currentAudio && (
        <div>
          <p>Lecture : {currentAudio.title}</p>
                    <audio
            controls
            autoPlay
            src={currentAudio.url}
            onError={() => {
              setCurrentAudio(null);
              setError("Ce fichier audio n'est pas accessible. Choisis une autre chanson.");
            }}
          ></audio>
        </div>
      )}

      <ArchiveVideos search={searchTerm}/>
           <section className="tracks">
        <h2>Titres tendances</h2>

        {loading ? <Skeletons /> : songs.map((song, index) => (
          <button
            key={song.identifier}
            type="button"
            className={currentAudio?.id === song.identifier ? 'track active' : 'track'}
            onClick={() => handleSelectSong(song)}
          >
            <small>{String(index + 1).padStart(2, '0')}</small>
            <img src={`https://archive.org/services/img/${encodeURIComponent(song.identifier)}`} alt="" loading="lazy" />
            <span>{decode(song.title) || 'Sans titre'}</span>
            <b aria-hidden="true">▶</b>
          </button>
        ))}

        {!loading && songs.length === 0 && !error && <p>Aucun résultat pour le moment.</p>}
      </section>
      
    </main>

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
