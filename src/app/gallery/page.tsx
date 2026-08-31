export default function Gallery() {
  return (
    <div className="min-h-screen bg-transparent px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Community Gallery</h1>
        <p className="text-slate-400 mb-8">Explore public shared examples and inspirations.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl overflow-hidden border border-violet-500/20 hover:border-violet-500/40 transition bg-white/[0.03] backdrop-blur-sm">
              <div className="h-48 bg-gradient-to-br from-violet-600/25 to-fuchsia-600/25" />
              <div className="p-4">
                <p className="text-sm font-medium text-white">Sample prompt #{i + 1}</p>
                <p className="text-xs text-slate-400 mt-2">Style: cinematic</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
