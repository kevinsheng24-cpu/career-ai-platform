import { useMemo, useState } from "react";

const STORAGE_KEY = "career-ai-resume";

function readResumeData() {
  if (typeof window === "undefined") return null;

  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function saveResumeData(data) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export default function ResumeUploader() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const existingResume = useMemo(() => readResumeData(), []);

  function handleFileChange(event) {
    const file = event.target.files?.[0] ?? null;
    setError("");
    setMessage("");

    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (file.type !== "application/pdf") {
      setSelectedFile(null);
      setError("Please choose a PDF file.");
      return;
    }

    setSelectedFile(file);
  }

  async function handleUpload() {
    if (!selectedFile) {
      setError("Please select a PDF file first.");
      return;
    }

    setUploading(true);
    setError("");
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch("/api/upload-resume", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to upload resume right now.");
      }

      const payload = {
        resumeId: data.resumeId,
        fileName: data.fileName,
        url: data.url,
        uploadedAt: data.uploadedAt,
        status: "uploaded",
      };

      saveResumeData(payload);
      setMessage("Resume uploaded successfully");
    } catch (uploadError) {
      setError(uploadError.message || "Unable to upload resume right now.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
      <div className="grid gap-6">
        <div className="rounded-3xl border border-dashed border-white/15 bg-slate-950/30 px-5 py-8 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">
            Resume upload
          </p>
          <p className="mt-3 text-sm text-slate-300">
            Upload a PDF resume to prepare your data for AI analysis.
          </p>

          <label className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            Select PDF
            <input
              className="hidden"
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
            />
          </label>

          <p className="mt-4 text-sm text-slate-300">
            {selectedFile ? `Selected file: ${selectedFile.name}` : existingResume ? `Current uploaded file: ${existingResume.fileName}` : "No file selected yet."}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleUpload}
            disabled={uploading}
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {uploading ? "Uploading..." : "Upload Resume"}
          </button>

          {message ? (
            <div className="inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
              {message}
            </div>
          ) : null}
        </div>

        {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p> : null}
      </div>
    </div>
  );
}
