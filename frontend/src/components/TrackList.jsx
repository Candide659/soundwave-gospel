import { decode } from '../utils/format';

function TrackList({ songs, currentId, onSelect, liked, onLike }) {
  return (
    <section id="titres" className="mt-6">
      <h2 className="mb-3 text-xl font-semibold text-rose-500">Titres tendances</h2>
      {songs.map((song, index) => (
        <div key={song.id} className={`flex items-center gap-3 rounded-full px-3 py-2 ${currentId === song.id ? 'bg-rose-500 text-white' : 'hover:bg-white'}`}>
          <button type="button" onClick={() => onSelect(song)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
            <small>{String(index + 1).padStart(2, '0')}</small>
            <span className="grid size-10 place-items-center rounded-lg bg-slate-700 text-white">♪</span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{decode(song.title)}</span>
              <small className="block truncate">{song.channel}</small>
            </span>
          </button>
          <button type="button" aria-label="Aimer" onClick={() => onLike(song.id)}>{liked.includes(song.id) ? '♥' : '♡'}</button>
          <span aria-hidden="true">+</span>
        </div>
      ))}
    </section>
  );
}

export default TrackList;