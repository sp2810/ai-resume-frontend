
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

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Resume analysis failed.");
      }

      setAnalysisResult(data);
    } catch (err) {
      console.error("Analysis Error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Hero Section */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 via-purple-700 to-indigo-700 p-8 text-white shadow-xl sm:p-10">

          <div className="relative z-10 max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <Sparkles size={16} />
              AI Powered Resume Analysis
            </div>

            <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Build a Resume That
              <span className="block text-violet-200">
                Gets You Noticed.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-purple-100 sm:text-base">
              Analyze your resume against job descriptions, discover skill
              gaps, and get actionable suggestions to improve your profile.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-purple-100">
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

          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl" />

          <Sparkles
            className="absolute right-12 top-12 hidden text-white/30 sm:block"
            size={100}
          />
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
        <section className="mb-8">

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

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

            {/* Resume Upload */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
                  <UploadCloud size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Upload Your Resume
                  </h3>
                  <p className="text-xs text-slate-500">
                    Upload your resume in PDF format.
                  </p>
                </div>
              </div>

              <ResumeUpload
                file={file}
                setFile={(selectedFile) => {
                  setFile(selectedFile);
                  setExtractedText("");
                  setAnalysisResult(null);
                  setError("");
                }}
              />

              {file && (
                <div className="mt-4 flex items-center gap-3 rounded-xl bg-violet-50 p-3">
                  <FileText className="shrink-0 text-violet-600" size={20} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-800">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Job Description */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700">
                  <Target size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Job Description
                  </h3>
                  <p className="text-xs text-slate-500">
                    Paste the job requirements here.
                  </p>
                </div>
              </div>

              <JobDescription
                jobDescription={jobDescription}
                setJobDescription={(value) => {
                  setJobDescription(value);
                  setAnalysisResult(null);
                }}
              />
            </div>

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
            <WandSparkles size={19} />
            {loading ? "Analyzing Resume..." : "Analyze Resume"}
            {!loading && <ArrowRight size={18} />}
          </button>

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
          <section className="mb-10">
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
  );
}
function FeatureCard({ icon, title, description }) {
  return (
    <div className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg">
      <div className="rounded-xl bg-violet-100 p-3 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white">
        {icon}
      </div>

      <div>
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}
export default Dashboard;