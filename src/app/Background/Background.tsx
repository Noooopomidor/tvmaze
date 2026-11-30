export const Background = () => (
  <div
    className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    aria-hidden="true"
  >
    <div className="absolute inset-x-0 top-0 h-96 bg-linear-to-b from-violet-950/40 to-transparent" />
    <div className="absolute -top-32 -left-32 size-96 rounded-full bg-fuchsia-600/20 blur-3xl" />
    <div className="absolute top-48 -right-32 size-96 rounded-full bg-cyan-500/15 blur-3xl" />
    <div className="absolute right-1/4 bottom-0 size-96 rounded-full bg-violet-600/10 blur-3xl" />
  </div>
);
