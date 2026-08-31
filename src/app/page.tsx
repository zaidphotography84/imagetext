"use client";

import Button from "../../components/Button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Full Viewport */}
      <section className="relative h-screen flex items-center justify-center px-4 overflow-hidden text-center">
        {/*
          Tesla design relies on cinematic photography.
          Using a high-quality placeholder that fits the minimal aesthetic.
        */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1617791160505-6f01f77775f7?auto=format&fit=crop&q=80&w=2000"
            alt="Cinematic background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-[40px] md:text-[40px] font-medium tracking-normal text-white mb-6 leading-tight">
            IMAGETEXT
          </h1>

          <p className="text-[14px] md:text-[14px] text-white/90 mb-8 max-w-2xl mx-auto font-normal leading-relaxed">
            Transform images into detailed, inspiring prompts perfect for creative workflows, AI models, and artistic projects.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/generator">
              <Button variant="primary" className="w-[200px]">
                Get Started Free
              </Button>
            </Link>
            <Link href="/how-it-works">
              <Button variant="secondary" className="w-[200px] !bg-white/20 !text-white border-none hover:bg-white/30">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Carousel-style indicators (Tesla signature) */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
          <div className="h-2 w-2 rounded-full bg-white" />
          <div className="h-2 w-2 rounded-full bg-white/50" />
          <div className="h-2 w-2 rounded-full bg-white/50" />
        </div>
      </section>

      {/* Features Section - White Space Luxury */}
      <section className="py-32 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-medium tracking-tight text-carbon-dark mb-20">
            Engineered for Creativity
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                title: "Instant Analysis",
                desc: "Get AI-generated prompts in seconds with precision.",
              },
              {
                title: "Style Control",
                desc: "Guide the tone with custom style hints for tailored results.",
              },
              {
                title: "Save & Share",
                desc: "Maintain a library of your best prompts for future use.",
              },
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <h3 className="text-lg font-medium text-carbon-dark mb-4">
                  {feature.title}
                </h3>
                <p className="text-[14px] text-graphite leading-relaxed max-w-xs">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Full Viewport Light Ash */}
      <section className="h-screen flex items-center justify-center px-4 bg-light-ash text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-medium tracking-tight text-carbon-dark mb-6">
            Ready to create?
          </h2>
          <p className="text-[14px] text-graphite mb-12 max-w-md mx-auto">
            Start generating prompts for free today. No credit card required.
          </p>
          <Link href="/generator">
            <Button variant="primary" className="w-[200px]">
              Launch Generator
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
