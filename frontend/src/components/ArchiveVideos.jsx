import { useState, useEffect  } from 'react';
import Skeletons from './Skeletons';
import api from '../services/api';
import { decode } from '../utils/decode';

function ArchiveVideos({ search }) {
  const [videos, setVideos] = useState([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const loadVideos = async (q) => {
    try {
      setLoading(true);
      setMessage('');
      setVideoUrl('');
      const { data } = await api.get('/songs/archive/videos/search', { params: { q } });
      setVideos(data);
      if (!data.length) setMessage('Aucune vidéo trouvée.');
    } catch {
      setVideos([]);
      setMessage('Impossible de rechercher les vidéos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVideos(search);
  }, [search]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) loadVideos(query);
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
      <h2>Explorer</h2>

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

        <div className="row">
          {loading ? <Skeletons /> : videos.map((video) => (
            <button
              key={video.identifier}
              type="button"
              className="card"
              onClick={() => handleSelect(video.identifier)}
            >
            <img
              src={`https://archive.org/services/img/${encodeURIComponent(video.identifier)}`}
              alt=""
              loading="lazy"
            />
            <span>{decode(video.title) || 'Sans titre'}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default ArchiveVideos;