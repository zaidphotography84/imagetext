"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-transparent px-4 py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Contact Us</h1>
        <p className="text-slate-400 mb-8">Send us a message and we&apos;ll get back to you shortly.</p>

        <form onSubmit={handleSubmit} className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-8 space-y-4">
          <input
            type="email"
            placeholder="Your email"
            className="w-full rounded-lg border border-violet-500/30 bg-black/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            required
          />
          <input
            type="text"
            placeholder="Subject"
            className="w-full rounded-lg border border-violet-500/30 bg-black/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            required
          />
          <textarea
            placeholder="Message"
            rows={6}
            className="w-full rounded-lg border border-violet-500/30 bg-black/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="w-full py-3 rounded-lg btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-semibold hover:from-violet-500 hover:to-fuchsia-400 transition"
          >
            Send Message
          </button>
          {submitted && (
            <p className="text-center text-emerald-400">✓ Message sent! We&apos;ll reply soon.</p>
          )}
        </form>
      </div>
    </div>
  );
}
