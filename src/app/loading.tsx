export default function GlobalLoading() {
  return (
    <div
      className="min-h-screen bg-canvas p-4 sm:p-6 max-w-4xl mx-auto space-y-5"
      aria-busy="true"
      aria-label="Memuat halaman"
    >
      <div className="h-11 w-40 rounded-full bg-subtle animate-pulse" />
      <div className="h-44 w-full rounded-hero bg-subtle animate-pulse" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="h-32 rounded-card bg-subtle animate-pulse" />
        <div className="h-32 rounded-card bg-subtle animate-pulse" />
      </div>
      <div className="space-y-3">
        <div className="h-20 rounded-card bg-subtle animate-pulse" />
        <div className="h-20 rounded-card bg-subtle animate-pulse" />
      </div>
    </div>
  );
}
