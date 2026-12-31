import { decode } from '../utils/format';
import Rail from './Rail';

function Explorer({ videos, loading, onSelect }) {
  return (
    <Rail title="Explorer">
      {loading && [1, 2, 3, 4, 5].map((n) => (
        <div key={n} className="size-40 shrink-0 animate-pulse rounded-3xl bg-zinc-300" />
      ))}

      {!loading && videos.map((video) => (
        <button key={video.videoId} type="button" onClick={() => onSelect(video)} className="w-40 shrink-0 text-left">
          <img src={video.thumbnail} alt="" loading="lazy" className="size-40 rounded-3xl bg-zinc-300 object-cover" />
          <span className="mt-2 block truncate">{decode(video.title)}</span>
        </button>
      ))}
    </Rail>
  );
}

export default Explorer;