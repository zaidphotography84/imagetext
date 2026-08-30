export default function HowItWorks() {
  const steps = [
    { num: 1, title: "Upload", desc: "Upload or paste an image." },
    { num: 2, title: "Analyze", desc: "IMAGETEXT analyzes visual features and optional style hints." },
    { num: 3, title: "Generate", desc: "A concise creative prompt is generated for your workflows." },
    { num: 4, title: "Use", desc: "Save, copy, or share generated prompts." },
  ];

  return (
    <div className="min-h-screen bg-transparent px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">How it works</h1>
        <p className="text-slate-400 mb-12">A quick overview of the image → prompt pipeline and privacy controls.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-6">
              <div className="w-12 h-12 rounded-full glow-card bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center text-white font-bold text-lg mb-4">
                {step.num}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-slate-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
