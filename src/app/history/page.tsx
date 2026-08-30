export default function History() {
  return (
    <div className="min-h-screen bg-transparent px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">History</h1>
        <p className="text-slate-400 mb-8">Your previous image-to-prompt sessions will appear here when signed in.</p>

        <div className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-8">
          <p className="text-sm text-slate-400">No history yet — try generating a prompt first.</p>
          <a href="/generator" className="mt-4 inline-block px-4 py-2 rounded-lg btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white text-sm font-medium hover:from-violet-500 hover:to-fuchsia-400 transition">
            Go to Generator
          </a>
        </div>
      </div>
    </div>
  );
}
