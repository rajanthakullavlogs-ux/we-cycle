"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export default function ImageUploader({
  value,
  onChange,
  label = "Image Photo",
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file (PNG, JPG, WEBP, SVG)");
      return;
    }

    setError(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to upload image");
      }

      onChange(data.url);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Upload failed");
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      uploadFile(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold uppercase text-on-surface-variant">
        {label}
      </label>

      {/* Drag & Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all duration-200 ${
          isDragging
            ? "border-primary bg-primary/10"
            : value
            ? "border-outline-variant bg-surface-container-low"
            : "border-outline-variant hover:border-primary/60 bg-surface"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileSelect}
        />

        {isUploading ? (
          <div className="py-6 flex flex-col items-center gap-2">
            <div className="w-7 h-7 border-3 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs font-bold text-primary">Uploading photo...</span>
          </div>
        ) : value ? (
          <div className="flex flex-col items-center gap-3">
            <div className="relative w-full h-40 rounded-xl overflow-hidden bg-surface-container border border-surface-variant">
              <img src={value} alt="Uploaded Preview" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between w-full text-xs font-bold">
              <span className="text-primary truncate max-w-[200px]">{value}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="text-primary hover:underline font-label-btn"
              >
                Replace Photo
              </button>
            </div>
          </div>
        ) : (
          <div className="py-6 flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-secondary-fixed text-primary flex items-center justify-center mb-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 0115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <p className="text-sm font-bold text-on-surface">
              Drag & Drop image here, or <span className="text-primary underline">browse device</span>
            </p>
            <p className="text-xs text-on-surface-variant/70">Supports PNG, JPG, WEBP, SVG</p>
          </div>
        )}
      </div>

      {error && <p className="text-xs text-error font-medium">{error}</p>}

      {/* Manual URL Input Option */}
      <div className="pt-1">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-on-surface-variant uppercase">Or Paste Image URL:</span>
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... or /gallery/..."
          className="w-full mt-1 px-3.5 py-2 rounded-xl bg-surface border border-outline-variant text-xs text-on-surface font-body-md"
        />
      </div>
    </div>
  );
}
