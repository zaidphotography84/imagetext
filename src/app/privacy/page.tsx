export default function Privacy() {
  return (
    <div className="min-h-screen bg-transparent px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">Privacy Policy</h1>
        <p className="text-slate-400 mb-8">Last updated: August 2024</p>

        <div className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-8 text-slate-300 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">Data Collection</h2>
            <p>We collect minimal data. Images are processed only for the current session and are not retained unless you explicitly opt-in.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">Your Privacy Rights</h2>
            <p>You have the right to request deletion of your data at any time. Contact us for privacy-related questions.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
