import { useRef } from 'react';

function Carrousel({ title, children }) {
  const zone = useRef(null);
  const move = (x) => zone.current.scrollBy({ left: x, behavior: 'smooth' });
  return (
    <section className="mt-6 min-w-0">
      <div className="mb-3 flex items-center gap-4">
        <h2 className="text-xl font-semibold text-rose-500">{title}</h2>
        <button type="button" aria-label="Précédent" onClick={() => move(-250)}>‹</button>
        <button type="button" aria-label="Suivant" onClick={() => move(250)}>›</button>
      </div>
      <div ref={zone} className="flex gap-4 overflow-x-auto pb-2">{children}</div>
    </section>
  );
}

export default Carrousel;
