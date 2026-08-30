"use client";

import React, { useEffect, useRef, useState, DragEvent, KeyboardEvent } from "react";

type Props = {
  onFileSelect: (files: File[]) => void;
  acceptedTypes?: string[]; // MIME types, e.g. ["image/jpeg", "image/png"]
  maxSize?: number; // bytes
  multiple?: boolean;
  maxFiles?: number; // limit number of files accepted when multiple is true
};

const DEFAULT_MAX_SIZE = 5 * 1024 * 1024; // 5MB
const DEFAULT_ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
const DEFAULT_MAX_FILES = 5;

export default function DropZone({
  onFileSelect,
  acceptedTypes = DEFAULT_ACCEPTED,
  maxSize = DEFAULT_MAX_SIZE,
  multiple = true,
  maxFiles = DEFAULT_MAX_FILES,
}: Props) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previews, setPreviews] = useState<{ file: File; url: string }[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    return () => {
      // revoke object URLs on unmount
      previews.forEach((p) => URL.revokeObjectURL(p.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    // Revoke stale URLs when previews change (cleanup previous)
    return () => {
      previews.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [previews]);
  const validateFile = (file: File): string | null => {
    if (!file) return "No file provided.";
    // Basic MIME check first
    if (!file.type || !file.type.startsWith("image/")) return "File is not an image.";
    // Accept only configured image MIME types (jpg/jpeg, png, webp by default)
    if (!acceptedTypes.includes(file.type)) return `Unsupported image type: ${file.type || file.name}`;
    if (file.size > maxSize) return `File exceeds ${Math.round(maxSize / 1024 / 1024)}MB limit.`;
    return null;
  };
  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const arr = Array.from(fileList);
    const accepted: File[] = [];
    const errors: string[] = [];
    for (const f of arr) {
      const err = validateFile(f);
      if (err) errors.push(`${f.name}: ${err}`);
      else accepted.push(f);
    }
    if (errors.length > 0) {
      setError(errors.join("; "));
    } else {
      setError(null);
    }
    if (accepted.length > 0) {
      let toAccept = accepted;
      if (multiple && typeof maxFiles === "number" && maxFiles > 0 && accepted.length > maxFiles) {
        // accept only up to maxFiles and report that some were ignored
        toAccept = accepted.slice(0, maxFiles);
        setError((prev) => {
          const msg = `${toAccept.length} file(s) accepted, ${accepted.length - toAccept.length} file(s) ignored due to the ${maxFiles} file limit.`;
          return prev ? `${prev}; ${msg}` : msg;
        });
      }
      // create previews for accepted files
      const newPreviews = toAccept.map((f) => ({ file: f, url: URL.createObjectURL(f) }));
      setPreviews((prev) => {
        // revoke previous urls to avoid leaks
        prev.forEach((p) => URL.revokeObjectURL(p.url));
        return multiple ? [...newPreviews] : [newPreviews[0]];
      });
      onFileSelect(toAccept);
    }
  };
  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    handleFiles(e.dataTransfer?.files ?? null);
  };
  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      e.dataTransfer!.dropEffect = "copy";
    } catch {
      // dropEffect peut ne pas être assignable dans certains navigateurs
    }
    setIsDragActive(true);
  };
  const onDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };
  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };
  const onClick = () => inputRef.current?.click();
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    // reset so the same file(s) can be selected again if needed
    e.currentTarget.value = "";
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      inputRef.current?.click();
    }
  };
  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onDragOver={onDragOver}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        aria-label="Drop your art image here or click to upload"
        className={`w-full max-w-lg mx-auto p-4 rounded-lg border-2 border-dashed transition-colors flex flex-col items-center justify-center cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-violet-500 ${
          isDragActive
            ? "bg-violet-500/10 border-violet-400 ring-2 ring-violet-500/30"
            : "bg-black/40 border-violet-500/30 hover:border-violet-500/50"
        }`}
      >
        {previews.length === 0 ? (
          <div className="flex flex-col items-center">
            {/* Simple image / upload icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-14 w-14 text-slate-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16.5V8a2 2 0 012-2h3.5M16 7l3 3m0 0l-3 3m3-3H7m6 7v-6"
              />
            </svg>

            <p className="mt-4 text-center text-sm text-slate-200">
              Drop your art image here or click to upload
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Accepted: {acceptedTypes.join(", ")} • Max {Math.round(maxSize / 1024 / 1024)}MB • Limit {multiple ? `${maxFiles} file(s)` : "1 file"}
            </p>
          </div>
        ) : (
          <div className="w-full">
            <div className={`grid gap-2 ${multiple ? "grid-cols-3" : "grid-cols-1"}`}>
              {previews.map((p) => (
                <div key={p.url} className="relative rounded overflow-hidden border border-violet-500/20 bg-black/60">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.url} alt={p.file.name} className="object-cover w-full h-32" />
                  <div className="p-2 bg-gradient-to-t from-black/60 to-transparent text-xs text-slate-200">
                    {p.file.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/*"
          className="hidden"
          onChange={onFileChange}
          multiple={multiple}
        />
      </div>
      {error && (
        <p className="mt-2 text-center text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
