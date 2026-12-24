export default function AdminLoading() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5" aria-busy="true" aria-label="Memuat panel admin">
      <div className="h-10 w-64 rounded-xl bg-zinc-200/70 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="h-28 rounded-xl bg-zinc-200/70 animate-pulse" />
        <div className="h-28 rounded-xl bg-zinc-200/70 animate-pulse" />
        <div className="h-28 rounded-xl bg-zinc-200/70 animate-pulse" />
      </div>
      <div className="h-64 w-full rounded-xl bg-zinc-200/70 animate-pulse" />
    </div>
  );
}
