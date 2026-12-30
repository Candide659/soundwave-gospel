import { cover, decode, artist } from '../utils/format';
import Skeletons from './Skeletons';

function TrackList({ songs, loading, currentId, onSelect }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-2xl font-medium text-rose-500">Titres tendances</h2>

      {loading && <Skeletons />}

      {!loading && songs.length === 0 && <p>Aucun titre trouvé.</p>}

      {!loading && songs.map((song, index) => (
        <button
          key={song.identifier}
          type="button"
          onClick={() => onSelect(song)}
          className={`flex w-full items-center gap-4 rounded-full px-4 py-2 text-left ${currentId === song.identifier ? 'bg-rose-500 text-white' : 'hover:bg-white'}`}
        >
          <small>{String(index + 1).padStart(2, '0')}</small>
          <span className={`grid size-11 shrink-0 place-items-center rounded-xl text-white ${cover(index)}`}>♪</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-medium">{decode(song.title) || 'Sans titre'}</span>
            <small className="block truncate">{artist(song)}</small>
          </span>
          <span aria-hidden="true">▶</span>
        </button>
      ))}
    </section>
  );
}

export default TrackList;