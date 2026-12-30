import { useState } from 'react';

function SearchBar({ recent, onSearch, onRemove }) {
  const [query, setQuery] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <header>
      <div className="flex flex-wrap items-center gap-6">
        <h1 className="text-2xl font-bold text-emerald-700">SoundWave Gospel</h1>
        <form onSubmit={submit} className="min-w-60 flex-1">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un chant, un artiste, une vidéo..."
            aria-label="Rechercher"
            className="w-full rounded-full bg-zinc-200 px-6 py-3 outline-rose-500"
          />
        </form>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {recent.map((r) => (
          <span key={r} className="flex rounded-full bg-white text-sm shadow-sm">
            <button type="button" onClick={() => onSearch(r)} className="py-1.5 pl-4 pr-2">{r}</button>
            <button type="button" onClick={() => onRemove(r)} aria-label={`Supprimer ${r}`} className="pr-3 text-rose-500">×</button>
          </span>
        ))}
      </div>
    </header>
  );
}

export default SearchBar;