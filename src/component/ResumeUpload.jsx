
import { Upload, FileText, X, AlertCircle } from "lucide-react";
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
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-2">
        Upload Your Resume
      </h2>

      <p className="text-sm text-gray-500 mb-5">
        Upload your resume to analyze your skills and experience.
      </p>

      <label className="border-2 border-dashed border-indigo-300 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-indigo-50 transition">
        <Upload size={35} className="text-indigo-600 mb-3" />

        <p className="font-medium text-gray-700">
          Click to upload your resume
        </p>

        <p className="text-xs text-gray-400 mt-2">
          PDF format (Maximum 5 MB)
        </p>

        <input
          ref={fileRef}
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>

      {error && (
        <div className="mt-3 flex items-center gap-2 text-sm text-red-600">
          <AlertCircle size={16} />
          <p>{error}</p>
        </div>
      )}

      {file && (
        <div className="mt-4 flex items-center justify-between gap-3 bg-gray-50 p-3 rounded-lg">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="text-indigo-600 shrink-0" />

            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {file.name}
              </p>

              <p className="text-xs text-gray-500">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="text-gray-500 hover:text-red-600"
            aria-label="Remove resume"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

export default ResumeUpload;