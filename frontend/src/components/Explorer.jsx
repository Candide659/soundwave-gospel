import { useEffect, useState } from 'react';
import api from '../services/api';
import { decode } from '../utils/format';
import Rail from './Rail';

function Explorer({ search }) {
  const [videos, setVideos] = useState(null); // null = chargement
  const [video, setVideo] = useState(null);   // adresse de la vidéo choisie
  const [message, setMessage] = useState('');

  // Nouvelle recherche à chaque changement de "search"
  useEffect(() => {
    setVideos(null);
    setVideo(null);
    setMessage('');
    api.get('/songs/archive/videos/search', { params: { q: search } })
      .then(({ data }) => setVideos(data))
      .catch(() => {
        setVideos([]);
        setMessage('Impossible de rechercher les vidéos.');
      });
  }, [search]);

  const watch = async (item) => {
    try {
      const { data } = await api.get(`/songs/archive/${encodeURIComponent(item.identifier)}/video`);
      const file = data.videoFiles[0];
      setVideo(file ? file.url : null);
      setMessage(file ? '' : 'Aucune vidéo MP4 disponible.');
    } catch {
      setMessage('Impossible de récupérer la vidéo.');
    }
  };

  return (
    <>
      {message && <p>{message}</p>}
      {video && (
        <video key={video} src={video} controls autoPlay className="mt-4 max-h-96 w-full rounded-2xl bg-black" />
      )}

      <Rail title="Explorer">
        {/* Skeleton pendant le chargement */}
        {!videos && [1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="size-40 shrink-0 animate-pulse rounded-3xl bg-zinc-300" />
        ))}

        {videos?.map((item) => (
          <button key={item.identifier} type="button" onClick={() => watch(item)} className="w-40 shrink-0 text-left">
            <img
              src={`https://archive.org/services/img/${encodeURIComponent(item.identifier)}`}
              alt=""
              loading="lazy"
              className="size-40 rounded-3xl bg-zinc-300 object-cover"
            />
            <span className="mt-2 block truncate">{decode(item.title)}</span>
          </button>
        ))}
      </Rail>
    </>
  );
}

export default Explorer;