function Skeletons() {
  return Array.from({ length: 5 }, (_, i) => (
    <div key={i} className="mb-3 h-12 animate-pulse rounded-full bg-zinc-300" />
  ));
}

export default Skeletons;