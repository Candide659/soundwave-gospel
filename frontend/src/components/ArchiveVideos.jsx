import { useState } from 'react';
import api from '../services/api';

function ArchiveVideos() {
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [message, setMessage] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      setMessage('Recherche...');
      setVideoUrl('');
      const { data } = await api.get('/songs/archive/videos/search', {
        params: { q: query }
      });
      setVideos(data);
      setMessage(data.length ? '' : 'Aucune vidéo trouvée.');
    } catch {
      setMessage('Impossible de rechercher les vidéos.');
    }
  };

  const handleSelect = async (identifier) => {
    try {
      setMessage('Chargement...');
      setVideoUrl('');
      const { data } = await api.get(
        `/songs/archive/${encodeURIComponent(identifier)}/video`
      );
      const file = data.videoFiles[0];
      setVideoUrl(file ? file.url : '');
      setMessage(file ? '' : 'Aucune vidéo MP4 disponible.');
    } catch {
      setMessage('Impossible de récupérer la vidéo.');
    }
  };

  return (
    <section>
      <h2>Vidéos gospel</h2>

      <form onSubmit={handleSearch}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher une vidéo..."
        />
        <button type="submit">Rechercher</button>
      </form>

      {message && <p>{message}</p>}

      {videoUrl && (
        <video
          controls
          autoPlay
          width="100%"
          src={videoUrl}
          onError={() => {
            setVideoUrl('');
            setMessage("Cette vidéo n'est pas accessible.");
          }}
        ></video>
      )}

      {videos.map((video) => (
        <article key={video.identifier}>
          <h3>{video.title || 'Sans titre'}</h3>
          <button type="button" onClick={() => handleSelect(video.identifier)}>
            Regarder
          </button>
        </article>
      ))}
    </section>
  );
}

export default ArchiveVideos;