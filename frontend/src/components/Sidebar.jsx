const bibliotheque = ['🎧 Créée pour vous', '🕘 Écoutés récemment', '♥ Chansons aimées', '♫ Albums', '👤 Artistes', '🎙 Podcasts'];
const playlists = ['Louange', 'Adoration', 'Chorales', 'Gospel francophone', 'Gospel africain'];

function Sidebar() {
  return (
    <aside className="hidden bg-[#171a36] px-6 py-6 pb-40 text-sm text-white lg:block">
      <div className="text-right">🔔</div>
      <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-rose-500 text-2xl">C</div>
      <p className="mt-2 text-center text-lg text-emerald-400">Candide</p>
      <h3 className="mt-6 mb-3 text-rose-500">BIBLIOTHÈQUE</h3>
      <ul className="space-y-2">{bibliotheque.map((x) => <li key={x}>{x}</li>)}</ul>
      <h3 className="mt-6 mb-2 text-rose-500">PLAYLISTS</h3>
      <button type="button" className="mb-3 rounded-full border border-rose-500 px-3 py-1 text-xs">+ Nouvelle playlist</button>
      <ul className="space-y-2">{playlists.map((x) => <li key={x}>{x}</li>)}</ul>
    </aside>
  );
}

export default Sidebar;