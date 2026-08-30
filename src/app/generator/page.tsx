"use client";

import { useState } from "react";
import DropZone from "../../../components/DropZone";

export default function Generator() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [style, setStyle] = useState("");
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedFile) {
      setError("Please choose an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("image", selectedFile);

    if (style.trim()) {
      formData.append("style", style.trim());
    }

    setIsLoading(true);
    setError("");
    setPrompt("");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as { error?: string; prompt?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Failed to analyze the image.");
      }

      setPrompt(data.prompt ?? "");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong while analyzing the image.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Image to Prompt</h1>
          <p className="text-slate-400">Upload an image and generate a creative prompt instantly</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Upload Area */}
              <div className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-6">
                <label className="block mb-4 text-sm font-semibold text-white">
                  Upload Image
                </label>
                <DropZone
                  onFileSelect={(files) => {
                    const f = files?.[0] ?? null;
                    setSelectedFile(f);
                  }}
                  acceptedTypes={["image/jpeg", "image/png", "image/webp"]}
                  maxSize={10 * 1024 * 1024}
                  multiple={false}
                  maxFiles={1}
                />
              </div>

              {/* Style Hint */}
              <div className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-6">
                <label htmlFor="style" className="block mb-3 text-sm font-semibold text-white">
                  Style Hint (Optional)
                </label>
                <textarea
                  id="style"
                  value={style}
                  onChange={(event) => setStyle(event.target.value)}
                  placeholder="e.g. cinematic portrait, watercolor, neon cyberpunk"
                  rows={4}
                  className="w-full rounded-lg border border-violet-500/30 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !selectedFile}
                className="w-full py-3 rounded-lg btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-semibold hover:from-violet-500 hover:to-fuchsia-400 disabled:from-gray-600 disabled:to-gray-600 transition"
              >
                {isLoading ? "Analyzing..." : "Generate Prompt"}
              </button>
            </form>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-1">
            <div className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-6 sticky top-8">
              <h3 className="text-sm font-semibold text-white mb-4">Generated Prompt</h3>

              {error && (
                <div className="rounded-lg bg-red-500/20 border border-red-500/30 p-4 text-sm text-red-300">
                  {error}
                </div>
              )}

              {prompt && (
                <div className="rounded-lg bg-emerald-500/20 border border-emerald-500/30 p-4 text-sm text-emerald-300 whitespace-pre-wrap leading-relaxed">
                  {prompt}
                </div>
              )}

              {!prompt && !error && (
                <p className="text-sm text-slate-400">
                  Upload an image and click &quot;Generate Prompt&quot; to get started.
                </p>
              )}

              {prompt && (
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => navigator.clipboard.writeText(prompt)}
                    className="flex-1 py-2 rounded-lg bg-violet-600/30 text-violet-300 text-xs font-medium hover:bg-violet-600/50 transition"
                  >
                    Copy
                  </button>
                  <button className="flex-1 py-2 rounded-lg bg-violet-600/30 text-violet-300 text-xs font-medium hover:bg-violet-600/50 transition">
                    Save
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
