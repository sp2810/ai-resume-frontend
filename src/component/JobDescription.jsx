
import { FileText, ClipboardPaste } from "lucide-react";

function JobDescription({ jobDescription, setJobDescription }) {
  return (
    <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-violet-100/50">

      {/* Card Header */}
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
          <FileText size={23} />
        </div>

        <div>
          <h2 className="font-bold text-slate-900">
            Job Description
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Add the role requirements for comparison
          </p>
        </div>
      </div>

      {/* Textarea */}
      <div className="relative">
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here...

Example:
- React.js
- JavaScript
- HTML and CSS
- Redux Toolkit
- REST APIs
- Responsive UI development"
          rows={10}
          className="w-full resize-none rounded-xl border border-violet-100 bg-violet-50/40 p-4 text-sm leading-6 text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
        />

        {!jobDescription && (
          <div className="pointer-events-none absolute right-4 top-4 text-violet-300">
            <ClipboardPaste size={20} />
          </div>
        )}
      </div>

      {/* Character Count */}
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs text-slate-400">
          Include skills and responsibilities for better analysis.
        </p>

        <p className="whitespace-nowrap text-xs font-medium text-violet-600">
          {jobDescription.length} characters
        </p>
      </div>

    </div>
  );
}
export default JobDescription;