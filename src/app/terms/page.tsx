export default function Terms() {
  return (
    <div className="min-h-screen bg-transparent px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">Terms of Service</h1>
        <p className="text-slate-400 mb-8">Last updated: August 2024</p>

        <div className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-8 text-slate-300 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">Acceptable Use</h2>
            <p>Users agree to use IMAGETEXT only for lawful purposes and not for generating harmful content.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">Intellectual Property</h2>
            <p>Generated prompts are owned by the user. Images remain the property of the uploader.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
