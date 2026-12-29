function Skeletons() {
  return Array.from({ length: 8 }, (_, i) => (
    <article key={i} className="skeleton" aria-hidden="true">
      <span></span><span></span><span></span>
    </article>
  ));
}

export default Skeletons;