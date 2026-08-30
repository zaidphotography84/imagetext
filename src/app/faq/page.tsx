export default function FAQ() {
  const faqs = [
    {
      q: "Do you store my images?",
      a: "Images are processed and retained only as required for the session unless you opt-in to our gallery.",
    },
    {
      q: "Can I use prompts commercially?",
      a: "Yes — prompts generated are intended for creative workflows. Check the Terms for details.",
    },
    {
      q: "What formats are supported?",
      a: "We support JPEG, PNG, and WebP formats up to 10MB.",
    },
    {
      q: "How fast are the prompts generated?",
      a: "Most prompts are generated in under 5 seconds.",
    },
  ];

  return (
    <div className="min-h-screen bg-transparent px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Frequently Asked Questions</h1>
        <p className="text-slate-400 mb-8">Find answers to common questions</p>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="rounded-lg bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-4 cursor-pointer group">
              <summary className="font-medium text-white flex justify-between items-center">
                {faq.q}
                <span className="group-open:rotate-180 transition">▼</span>
              </summary>
              <p className="mt-3 text-slate-400 text-sm">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
