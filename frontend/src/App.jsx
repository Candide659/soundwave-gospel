import ArchiveVideos from './components/ArchiveVideos';
import { useState } from 'react';
import api from './services/api';
import { getArchiveAudio } from './services/archiveService';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentAudio, setCurrentAudio] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    try {
      setLoading(true);
      setError('');

      const { data } = await api.get('/songs/archive/search', {
      params: { q: query }
});

      console.log('Résultats Archive :', data);

      const results = Array.isArray(data)
        ? data
        : data.results || data.data || [];

      setSongs(results);
    } catch (err) {
      setError('Impossible de récupérer les chansons.');
      setSongs([]);
    } finally {
      setLoading(false);
    }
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

      setCurrentAudio({ title: audioData.title, url: file.url });
    } catch (err) {
      setError("Impossible de récupérer l'audio de cette chanson.");
    }
  };


  return (
    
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


      <section>
        <h2>Résultats de recherche</h2>

        {songs.map((song, index) => (
            <article key={song.identifier || index}>
            <button type="button" onClick={() => handleSelectSong(song)}>
               Écouter
            </button>
            <h3>{song.title || song.name || 'Sans titre'}</h3>
            <p>{song.identifier}</p>
          </article>
        ))}

        {!loading && songs.length === 0 && !error && (
          <p>Aucun résultat pour le moment.</p>
        )}
      </section>
      <ArchiveVideos />
    </main>
  );
}

export default App;
