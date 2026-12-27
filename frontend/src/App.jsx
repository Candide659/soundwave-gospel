
import { useState } from 'react';
import { searchArchiveSongs } from './services/archiveService';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    try {
      setLoading(true);
      setError('');

      const data = await searchArchiveSongs(query);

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

      <section>
        <h2>Résultats de recherche</h2>

        {songs.map((song, index) => (
          <article key={song.identifier || index}>
            <h3>{song.title || song.name || 'Sans titre'}</h3>
            <p>{song.identifier}</p>
          </article>
        ))}

        {!loading && songs.length === 0 && !error && (
          <p>Aucun résultat pour le moment.</p>
        )}
      </section>
    </main>
  );
}

export default App;
