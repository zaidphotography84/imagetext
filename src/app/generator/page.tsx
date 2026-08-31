"use client";

import { useState } from "react";
import DropZone from "../../../components/DropZone";
import Button from "../../../components/Button";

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
    <div className="min-h-screen bg-white px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-left">
          <h1 className="text-3xl font-medium tracking-tight text-carbon-dark mb-2">Image to Prompt</h1>
          <p className="text-graphite">Upload an image and generate a creative prompt instantly</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Upload Area */}
              <div className="rounded-[4px] bg-white border border-pale-silver p-6">
                <label className="block mb-4 text-sm font-medium text-carbon-dark">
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
              <div className="rounded-[4px] bg-white border border-pale-silver p-6">
                <label htmlFor="style" className="block mb-3 text-sm font-medium text-carbon-dark">
                  Style Hint (Optional)
                </label>
                <textarea
                  id="style"
                  value={style}
                  onChange={(event) => setStyle(event.target.value)}
                  placeholder="e.g. cinematic portrait, watercolor, neon cyberpunk"
                  rows={4}
                  className="w-full rounded-[4px] border border-pale-silver bg-transparent px-4 py-3 text-sm text-carbon-dark placeholder:text-silver-fog focus:border-graphite focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                className="w-full h-10"
                disabled={isLoading || !selectedFile}
              >
                {isLoading ? "Analyzing..." : "Generate Prompt"}
              </Button>
            </form>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-1">
            <div className="rounded-[4px] bg-white border border-pale-silver p-6 sticky top-8">
              <h3 className="text-sm font-medium text-carbon-dark mb-4">Generated Prompt</h3>

              {error && (
                <div className="rounded-[4px] bg-red-50 border border-red-200 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              {prompt && (
                <div className="rounded-[4px] bg-light-ash border border-pale-silver p-4 text-sm text-graphite whitespace-pre-wrap leading-relaxed">
                  {prompt}
                </div>
              )}

              {!prompt && !error && (
                <p className="text-sm text-silver-fog">
                  Upload an image and click &quot;Generate Prompt&quot; to get started.
                </p>
              )}

              {prompt && (
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => navigator.clipboard.writeText(prompt)}
                    className="flex-1 py-2 rounded-[4px] bg-white border border-pale-silver text-graphite text-xs font-medium hover:bg-light-ash transition-all duration-300"
                  >
                    Copy
                  </button>
                  <button className="flex-1 py-2 rounded-[4px] bg-white border border-pale-silver text-graphite text-xs font-medium hover:bg-light-ash transition-all duration-300">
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
