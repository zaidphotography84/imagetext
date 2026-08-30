"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-violet-600/30 to-fuchsia-600/25 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-fuchsia-600/25 to-violet-600/30 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="mb-6 inline-block">
            <span className="px-4 py-2 rounded-full bg-violet-600/20 border border-violet-500/40 text-violet-300 text-sm font-medium">
              ✨ AI-Powered Image Analysis
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            Transform Images into
            <span className="text-gradient">
              {" "}Creative Prompts
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Upload any image and get detailed, inspiring prompts perfect for creative workflows, AI models, and artistic projects.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/generator"
              className="px-8 py-4 rounded-lg btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-semibold hover:from-violet-500 hover:to-fuchsia-400 transition"
            >
              Get Started Free
            </a>
            <a
              href="/how-it-works"
              className="px-8 py-4 rounded-lg border border-violet-500/40 text-violet-300 font-semibold hover:bg-violet-600/10 transition"
            >
              Learn More
            </a>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm text-slate-400">
            <span>✅ No signup required</span>
            <span>✅ Privacy-first</span>
            <span>✅ Fast processing</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-center mb-12">
            Powerful Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "⚡",
                title: "Instant Analysis",
                desc: "Get AI-generated prompts in seconds",
              },
              {
                icon: "🎨",
                title: "Style Control",
                desc: "Guide the tone with custom style hints",
              },
              {
                icon: "💾",
                title: "Save & Share",
                desc: "Store favorites and share with others",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-gradient-to-br from-violet-900/30 to-fuchsia-900/20 border border-violet-500/20 hover:border-violet-500/40 transition"
              >
                <span className="text-4xl mb-3 block">{feature.icon}</span>
                <h3 className="text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
            Ready to create?
          </h2>
          <p className="text-slate-400 mb-8">
            Start generating prompts for free today. No credit card required.
          </p>
          <a
            href="/generator"
            className="inline-block px-8 py-4 rounded-lg btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-semibold hover:from-violet-500 hover:to-fuchsia-400 transition"
          >
            Launch Generator
          </a>
        </div>
      </section>
    </div>
  );
}
