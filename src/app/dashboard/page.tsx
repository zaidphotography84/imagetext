"use client";

import { useState } from "react";

export default function Dashboard() {
  const [stats] = useState({
    prompts: 247,
    images: 89,
    saved: 34,
    quota: { used: 247, limit: 500 },
  });

  const recentSessions = [
    { id: 1, image: "landscape.jpg", style: "cinematic", date: "2 hours ago" },
    { id: 2, image: "portrait.jpg", style: "watercolor", date: "1 day ago" },
    { id: 3, image: "abstract.png", style: "neon", date: "2 days ago" },
  ];

  return (
    <div className="min-h-screen bg-transparent p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-slate-400">
            Here&apos;s your IMAGETEXT activity overview
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Prompts", value: stats.prompts, icon: "✨" },
            { label: "Images Analyzed", value: stats.images, icon: "🖼️" },
            { label: "Saved", value: stats.saved, icon: "💾" },
            { label: "Quota Used", value: `${stats.quota.used}/${stats.quota.limit}`, icon: "📊" },
          ].map((stat, i) => (
            <div
              key={i}
              className="relative group p-6 rounded-xl bg-gradient-to-br from-violet-900/30 to-fuchsia-900/20 border border-violet-500/20 hover:border-violet-500/40 transition"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/0 to-fuchsia-600/0 group-hover:from-violet-600/5 group-hover:to-fuchsia-600/5 rounded-xl transition" />
              <div className="relative">
                <p className="text-slate-400 text-sm mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-violet-300">{stat.value}</p>
                <span className="text-2xl absolute top-4 right-4">{stat.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Sessions */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-6">
              <h2 className="text-xl font-bold text-white mb-4">Recent Sessions</h2>
              <div className="space-y-3">
                {recentSessions.map((session) => (
                  <div
                    key={session.id}
                    className="p-4 rounded-lg bg-slate-700/20 border border-violet-500/10 hover:border-violet-500/30 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-medium">{session.image}</p>
                        <p className="text-sm text-slate-400">
                          Style: {session.style}
                        </p>
                      </div>
                      <p className="text-xs text-slate-500">{session.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <div className="rounded-xl glow-card bg-gradient-to-br from-violet-600 to-fuchsia-500 p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Generate Prompt</h3>
              <p className="text-sm text-violet-100 mb-4">
                Analyze new images and create prompts
              </p>
              <a
                href="/generator"
                className="block text-center bg-white text-violet-600 font-semibold py-2 rounded-lg hover:bg-violet-50 transition"
              >
                Go to Generator
              </a>
            </div>

            <div className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-6">
              <h3 className="text-lg font-bold text-white mb-2">Upgrade Plan</h3>
              <p className="text-sm text-slate-400 mb-4">
                Unlock unlimited prompts and features
              </p>
              <a
                href="/pricing"
                className="block text-center btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-semibold py-2 rounded-lg hover:from-violet-500 hover:to-fuchsia-400 transition"
              >
                View Plans
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
