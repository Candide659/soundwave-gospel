// Décode les codes comme &#1605; dans les titres
export const decode = (text = '') =>
  new DOMParser().parseFromString(String(text), 'text/html').documentElement.textContent;

// Le créateur peut être un texte, une liste ou absent
export const artist = (song) =>
  decode([song.creator].flat().filter(Boolean).join(', ')) || 'Artiste inconnu';

// Transforme des secondes en minutes:secondes (75 devient 1:15)
export const time = (seconds) =>
  `${Math.floor(seconds / 60) || 0}:${String(Math.floor(seconds % 60) || 0).padStart(2, '0')}`;

// Dégradés Tailwind utilisés à la place des pochettes
const GRADIENTS = [
  'from-orange-400 to-rose-700',
  'from-blue-500 to-purple-700',
  'from-teal-400 to-sky-800',
  'from-amber-400 to-orange-600'
];

export const cover = (index) => `bg-linear-to-br ${GRADIENTS[index % GRADIENTS.length]}`;