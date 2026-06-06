"use client";

import { useCallback, useState } from "react";

interface CVUploadBoxProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  disabled?: boolean;
  uploadProgress?: number | null;
  error?: string;
  success?: boolean;
}

export function CVUploadBox({
  file,
  onFileChange,
  disabled,
  uploadProgress,
  error,
  success,
}: CVUploadBoxProps) {
  const [dragOver, setDragOver] = useState(false);
  const [localError, setLocalError] = useState("");

  const validateAndSet = useCallback(
    (selected: File | null) => {
      setLocalError("");
      if (!selected) {
        onFileChange(null);
        return;
      }

      const ext = selected.name.split(".").pop()?.toLowerCase();
      const isPdf =
        selected.type === "application/pdf" || ext === "pdf";

      if (!isPdf) {
        setLocalError("Only PDF files are accepted. Please upload a PDF CV.");
        return;
      }

      if (selected.size > 10 * 1024 * 1024) {
        setLocalError("File must be smaller than 10 MB.");
        return;
      }

      onFileChange(selected);
    },
    [onFileChange],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      if (disabled) return;
      const dropped = e.dataTransfer.files[0];
      validateAndSet(dropped ?? null);
    },
    [disabled, validateAndSet],
  );

  const displayError = error || localError;
  const isUploading = uploadProgress !== null && uploadProgress !== undefined;

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`relative rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-300 ${
          success
            ? "border-emerald-400 bg-emerald-50"
            : dragOver
              ? "border-brand-400 bg-brand-50 scale-[1.01]"
              : displayError
                ? "border-red-300 bg-red-50/50"
                : "border-slate-300 bg-slate-50/50 hover:border-brand-300"
        } ${disabled ? "pointer-events-none opacity-60" : ""}`}
      >
        <input
          type="file"
          accept=".pdf,application/pdf"
          disabled={disabled}
          onChange={(e) => validateAndSet(e.target.files?.[0] ?? null)}
          className="absolute inset-0 cursor-pointer opacity-0"
          aria-label="Upload CV as PDF"
        />

        {success ? (
          <div className="pointer-events-none">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
              <svg className="h-7 w-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="font-semibold text-emerald-900">Upload complete!</p>
            <p className="mt-1 text-sm text-emerald-700">{file?.name}</p>
          </div>
        ) : file ? (
          <div className="pointer-events-none">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-brand-100">
              <svg className="h-7 w-7 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <p className="font-semibold text-slate-900">{file.name}</p>
            <p className="mt-1 text-sm text-slate-500">
              {(file.size / 1024).toFixed(1)} KB — click or drop to replace
            </p>
          </div>
        ) : (
          <div className="pointer-events-none">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-200">
              <svg className="h-7 w-7 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
            </div>
            <p className="font-semibold text-slate-900">
              Drag & drop your CV here
            </p>
            <p className="mt-1 text-sm text-slate-500">
              PDF only — max 10 MB
            </p>
            <p className="mt-3 text-sm font-medium text-brand-600">
              or click to browse
            </p>
          </div>
        )}
      </div>

      {isUploading && (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">Uploading…</span>
            <span className="font-semibold text-brand-600">{uploadProgress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600 transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {displayError && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {displayError}
        </p>
      )}
    </div>
  );
}
