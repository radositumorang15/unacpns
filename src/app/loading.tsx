export default function GlobalLoading() {
  return (
    <div
      className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-5 pb-28 md:pb-12"
      aria-busy="true"
      aria-label="Memuat konten halaman"
    >
      <div className="h-40 sm:h-44 w-full rounded-hero bg-subtle animate-pulse" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="h-28 rounded-card bg-subtle animate-pulse" />
        <div className="h-28 rounded-card bg-subtle animate-pulse" />
      </div>
      <div className="space-y-3">
        <div className="h-20 rounded-card bg-subtle animate-pulse" />
        <div className="h-20 rounded-card bg-subtle animate-pulse" />
      </div>
    </div>
  );
}
