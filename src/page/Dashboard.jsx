import { useState } from "react";
import {
  FileSearch,
  Target,
  Lightbulb,
  Sparkles,
  FileText,
  UploadCloud,
  WandSparkles,
  ArrowRight,
  ShieldCheck,
  LoaderCircle,
  Menu,
  X,
} from "lucide-react";

import Header from "../component/Header";
import ResumeUpload from "../component/ResumeUpload";
import JobDescription from "../component/JobDescription";
import { extractPDFText } from "../util/pdfExtractor";
import ResumeAnalysis from "../component/ResumeAnalysis";
import AnalysisResult from "../component/AnalysisResult";

function Dashboard() {
  const [jobDescription, setJobDescription] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [extractedText, setExtractedText] = useState("");
  const [extracting, setExtracting] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleExtractText = async () => {
    if (!file) {
      setError("Please upload your resume first.");
      return;
    }

    setExtracting(true);
    setError("");
    setExtractedText("");
    setAnalysisResult(null);

    try {
      const text = await extractPDFText(file);

      if (!text.trim()) {
        throw new Error("No readable text found in this PDF.");
      }

      setExtractedText(text);
    } catch (err) {
      console.error("PDF Error:", err);
      setError(err.message || "Unable to extract PDF text.");
    } finally {
      setExtracting(false);
    }
  };

  const handleAnalyze = async () => {
    if (!file || !jobDescription.trim()) {
      setError("Please upload your resume and enter a job description.");
      return;
    }

    if (!extractedText.trim()) {
      setError("Please extract your resume text first.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysisResult(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/analyze-resume`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resumeText: extractedText,
            jobDescription: jobDescription,
          }),
        }
      );

      const responseText = await response.text();

let data;

try {
  data = responseText ? JSON.parse(responseText) : {};
} catch {
  throw new Error("The server returned an invalid response. Please try again.");
}

      if (!response.ok) {
  throw new Error(
    data.message ||
    data.error ||
    `Analysis failed. Status: ${response.status}`
  );
}

      setAnalysisResult(data);
    } catch (err) {
      console.error("Analysis Error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
  setJobDescription("");
  setFile(null);
  setLoading(false);
  setError("");
  setExtractedText("");
  setExtracting(false);
  setAnalysisResult(null);
};

  return (
  <div className="flex min-h-screen bg-slate-50">

    {/* Sidebar */}
    {sidebarOpen && (
  <div
    className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
    onClick={() => setSidebarOpen(false)}
  />
)}

<aside
  className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-violet-100 bg-white p-6 transition-transform duration-300 lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:translate-x-0 ${
    sidebarOpen ? "translate-x-0" : "-translate-x-full"
  }`}
>
  <div className="mb-10 flex items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-violet-600 p-3 text-white">
        <Sparkles size={23} />
      </div>
      <div>
        <h2 className="text-lg font-bold text-slate-900">ResumeAI</h2>
        <p className="text-xs text-slate-400">Smart Career Assistant</p>
      </div>
    </div>

    <button
      type="button"
      onClick={() => setSidebarOpen(false)}
      className="rounded-lg p-2 text-slate-500 hover:bg-violet-50 lg:hidden"
      aria-label="Close sidebar"
    >
      <X size={20} />
    </button>
  </div>

  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
    Workspace
  </p>

  <nav className="space-y-2">
    <a href="#dashboard" onClick={() => setSidebarOpen(false)}
      className="flex items-center gap-3 rounded-xl bg-violet-50 px-4 py-3 font-semibold text-violet-700">
      <FileSearch size={19} /> Dashboard
    </a>

    <a href="#resume-upload" onClick={() => setSidebarOpen(false)}
      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 hover:bg-violet-50 hover:text-violet-700">
      <UploadCloud size={19} /> Resume Analysis
    </a>

    <a href="#analysis-results" onClick={() => setSidebarOpen(false)}
      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 hover:bg-violet-50 hover:text-violet-700">
      <Target size={19} /> Analysis Results
    </a>
  </nav>

  <div className="mt-auto rounded-2xl bg-violet-50 p-4">
    <Sparkles className="mb-2 text-violet-600" size={22} />
    <p className="text-sm font-semibold text-slate-800">
  Developed by the Suraj Pawar
</p>
<p className="mt-1 text-xs leading-5 text-slate-500">
  Turning career goals into opportunities with AI.
</p>
  </div>
</aside>

    {/* Main Workspace */}
    <div className="min-w-0 flex-1">
      <Header />

      <button
  type="button"
  onClick={() => setSidebarOpen(true)}
  className="m-4 inline-flex items-center gap-2 rounded-xl border border-violet-100 bg-white px-4 py-2 text-sm font-medium text-violet-700 shadow-sm hover:bg-violet-50 lg:hidden"
>
  <Menu size={20} />
  Menu
</button>

      <main id="dashboard" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Hero Section */}
        {/* Hero Section */}
<section className="mb-8 rounded-3xl border border-violet-100 bg-gradient-to-r from-violet-50 to-purple-50 p-8 sm:p-10">

  <div className="max-w-2xl">

    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-violet-700 shadow-sm">
      <Sparkles size={16} />
      AI Powered Resume Analysis
    </div>

    <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">
      Build a Resume That
      <span className="block text-violet-600">
        Gets You Noticed.
      </span>
    </h1>

    <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
      Analyze your resume with Gemini AI, discover missing skills,
      and get smart recommendations to improve your career profile.
    </p>

    <div className="mt-6 flex flex-wrap gap-3 text-sm text-violet-700">
      <span className="flex items-center gap-2">
        <ShieldCheck size={17} />
        Smart Skill Matching
      </span>

      <span className="flex items-center gap-2">
        <FileSearch size={17} />
        Resume Insights
      </span>
    </div>

  </div>
</section>

        {/* Feature Cards */}
        <section className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">

          <FeatureCard
            icon={<FileSearch size={23} />}
            title="Resume Analysis"
            description="Understand your resume content and identify strengths."
          />

          <FeatureCard
            icon={<Target size={23} />}
            title="Skill Matching"
            description="Discover matching skills and missing job requirements."
          />

          <FeatureCard
            icon={<Lightbulb size={23} />}
            title="Smart Suggestions"
            description="Get useful recommendations to improve your resume."
          />

        </section>

        {/* Main Section */}
        <section id="resume-upload" className="mb-8">

          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-violet-600">
              Get Started
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Analyze Your Resume
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Upload your resume and provide the job description to begin.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

  {/* Resume Upload */}
  <ResumeUpload
    file={file}
    setFile={(selectedFile) => {
      setFile(selectedFile);
      setExtractedText("");
      setAnalysisResult(null);
      setError("");
    }}
  />

  {/* Job Description */}
  <JobDescription
    jobDescription={jobDescription}
    setJobDescription={(value) => {
      setJobDescription(value);
      setAnalysisResult(null);
    }}
  />

</div>
        </section>

        {/* Action Buttons */}
        <section className="mx-auto mb-8 max-w-xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

          <div className="mb-5 text-center">
            <h3 className="text-lg font-bold text-slate-900">
              Ready to Analyze?
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              First extract your resume text, then start the analysis.
            </p>
          </div>

          <button
            type="button"
            onClick={handleExtractText}
            disabled={!file || extracting || loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-5 py-3 font-semibold text-violet-700 transition hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FileText size={19} />
            {extracting ? "Extracting Resume..." : "Extract Resume Text"}
          </button>

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={
              !file ||
              !jobDescription.trim() ||
              !extractedText.trim() ||
              extracting ||
              loading
            }
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 font-semibold text-white shadow-md transition hover:from-violet-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
  <>
    <LoaderCircle size={19} className="animate-spin" />
    Analyzing with Gemini AI...
  </>
) : (
  <>
    <WandSparkles size={19} />
    Analyze Resume
    <ArrowRight size={18} />
  </>
)}
          </button>
          <button
  type="button"
  onClick={handleReset}
  disabled={loading || extracting}
  className="mt-3 w-full rounded-xl border border-slate-300 px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
>
  Reset
</button>
          {loading && (
  <div className="mt-4 rounded-xl bg-violet-50 p-4 text-center">
    <p className="text-sm font-medium text-violet-700">
      Gemini AI is analyzing your resume...
    </p>
    <p className="mt-1 text-xs text-slate-500">
      Please wait while we compare your skills with the job description.
    </p>
  </div>
)}

          {error && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
              {error}
            </p>
          )}

          {extractedText && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
              <ShieldCheck size={18} />
              Resume text extracted successfully.
            </div>
          )}

        </section>

        {/* Extracted Resume Preview */}
        {extractedText && (
          <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700">
                <FileText size={21} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">
                  Extracted Resume Content
                </h3>
                <p className="text-xs text-slate-500">
                  Preview of the text extracted from your PDF.
                </p>
              </div>
            </div>

            <div className="max-h-72 overflow-y-auto rounded-xl bg-slate-50 p-4">
              <ResumeAnalysis resumeText={extractedText} />
            </div>
          </section>
        )}

        {/* Analysis Result */}
        {analysisResult && (
          <section id="analysis-results" className="mb-10">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-violet-600">
                Analysis Complete
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                Your Resume Insights
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Review your skill match, strengths, and improvement areas.
              </p>
            </div>

            <AnalysisResult result={analysisResult} />
          </section>
        )}

        {/* Empty State */}
        {!analysisResult && (
          <section className="rounded-2xl border border-dashed border-violet-200 bg-white px-5 py-12 text-center sm:py-16">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <Sparkles size={30} />
            </div>

            <h3 className="text-xl font-bold text-slate-800">
              Your Analysis Will Appear Here
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Upload your resume, add a job description, and analyze your
              profile to discover your career opportunities.
            </p>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-10 border-t border-slate-200 py-6 text-center">
          <p className="text-xs text-slate-400">
            AI Resume Analyzer · Built to help you improve your career profile.
          </p>
        </footer>
          </main>
    </div>
  </div>
  );
}
function FeatureCard({ icon, title, description }) {
  return (
    <div className="group rounded-2xl border border-violet-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-100">

      <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-100 p-4 text-violet-700 transition-all duration-300 group-hover:from-violet-600 group-hover:to-indigo-600 group-hover:text-white">
        {icon}
      </div>

      <h3 className="text-lg font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {description}
      </p>

    </div>
  );
}
export default Dashboard;