
import {
  UploadCloud,
  FileText,
  X,
  AlertCircle,
  FileCheck2,
} from "lucide-react";

import { useRef, useState } from "react";

function ResumeUpload({ file, setFile }) {
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Please upload a PDF file only.");
      setFile(null);
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size should not exceed 5 MB.");
      setFile(null);
      e.target.value = "";
      return;
    }

    setError("");
    setFile(selectedFile);
  };

  const handleRemove = () => {
    setFile(null);
    setError("");

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  return (
    <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-violet-100/50">

      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
          <UploadCloud size={23} />
        </div>

        <div>
          <h2 className="font-bold text-slate-900">
            Upload Your Resume
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Upload your PDF to get started
          </p>
        </div>
      </div>

      <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/50 px-5 py-10 text-center transition-all duration-300 hover:border-violet-400 hover:bg-violet-50">

        <div className="mb-4 rounded-2xl bg-white p-4 text-violet-600 shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
          <UploadCloud size={32} />
        </div>

        <p className="font-semibold text-slate-800">
          Click to upload your resume
        </p>

        <p className="mt-2 text-sm text-slate-500">
          Select a PDF file from your device
        </p>

        <span className="mt-4 rounded-full bg-white px-4 py-2 text-xs font-medium text-violet-700 shadow-sm">
          PDF only · Maximum 5 MB
        </span>

        <input
          ref={fileRef}
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
          <AlertCircle size={17} />
          <p>{error}</p>
        </div>
      )}

      {file && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">

          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-xl bg-white p-3 text-emerald-600">
              <FileCheck2 size={22} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                {file.name}
              </p>

              <p className="mt-1 text-xs text-emerald-700">
                {(file.size / 1024).toFixed(1)} KB · PDF uploaded
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
            aria-label="Remove resume"
          >
            <X size={19} />
          </button>

        </div>
      )}
    </div>
  );
}


export default ResumeUpload;