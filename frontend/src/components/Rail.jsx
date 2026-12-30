import { useRef } from 'react';

function Rail({ title, children }) {
  const rail = useRef(null); // désigne la rangée à faire défiler
  const move = (direction) =>
    rail.current.scrollBy({ left: direction * 400, behavior: 'smooth' });

  return (
    <section className="mt-8">
      <div className="mb-3 flex items-center gap-3">
        <h2 className="text-2xl font-medium text-rose-500">{title}</h2>
        <button type="button" aria-label="Reculer" onClick={() => move(-1)} className="px-2 text-2xl">‹</button>
        <button type="button" aria-label="Avancer" onClick={() => move(1)} className="px-2 text-2xl">›</button>
      </div>
      <div ref={rail} className="flex gap-4 overflow-x-auto [scrollbar-width:none]">{children}</div>
    </section>
  );
}

export default Rail;