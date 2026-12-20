
import {
  FileSearch,
  Code2,
  Trophy,
  TrendingUp,
  Lightbulb,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Target,
} from "lucide-react";

function AnalysisResult({ result }) {
  if (!result) return null;

  const matchedSkills = result.matchedSkills || [];
  const missingSkills = result.missingSkills || [];
  const skills = result.skills || [];

  const totalSkills = matchedSkills.length + missingSkills.length;

  const matchScore =
    totalSkills > 0
      ? Math.round((matchedSkills.length / totalSkills) * 100)
      : 0;

  const circumference = 2 * Math.PI * 52;
  const progress = (matchScore / 100) * circumference;

  const sections = [
    {
      title: "Strengths",
      items: result.strengths || [],
      icon: Trophy,
      color: "text-emerald-700",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
    },
    {
      title: "Areas for Improvement",
      items: result.improvements || [],
      icon: TrendingUp,
      color: "text-amber-700",
      bg: "bg-amber-50",
      border: "border-amber-100",
    },
    {
      title: "Suggestions",
      items: result.suggestions || [],
      icon: Lightbulb,
      color: "text-violet-700",
      bg: "bg-violet-50",
      border: "border-violet-100",
    },
  ];

  return (
    <div className="mt-10 space-y-6 text-left">

      {/* Header */}
      <div className="rounded-2xl border border-violet-100 bg-white p-7 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
            <Sparkles size={25} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
              AI Powered Analysis
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Your Resume Report
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-slate-500">
          Discover your resume strengths and job compatibility.
        </p>
      </div>

      {/* Match Score and Statistics */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        {/* Circular Match Score */}
        <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-center gap-2">
            <Target size={19} className="text-violet-600" />
            <h3 className="font-bold text-slate-800">
              Resume Match Score
            </h3>
          </div>

          <div className="flex justify-center">
            <div className="relative h-40 w-40">
              <svg
                className="h-full w-full -rotate-90"
                viewBox="0 0 120 120"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="none"
                  className="text-violet-100"
                />

                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference - progress}
                  className="text-violet-600 transition-all duration-1000"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold text-slate-900">
                  {matchScore}%
                </span>
                <span className="text-xs font-medium text-slate-500">
                  Match Score
                </span>
              </div>
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-slate-500">
            Based on detected job skills
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 md:col-span-2">

          <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={19} className="text-emerald-600" />
              <p className="text-sm font-semibold text-slate-600">
                Matched Skills
              </p>
            </div>

            <p className="mt-5 text-4xl font-extrabold text-emerald-700">
              {matchedSkills.length}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Skills found in resume
            </p>
          </div>

          <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <AlertCircle size={19} className="text-rose-600" />
              <p className="text-sm font-semibold text-slate-600">
                Missing Skills
              </p>
            </div>

            <p className="mt-5 text-4xl font-extrabold text-rose-700">
              {missingSkills.length}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Skills to improve
            </p>
          </div>

          {/* Progress Bar */}
          <div className="col-span-2 rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
            <div className="flex justify-between text-sm">
              <span className="font-semibold text-slate-700">
                Skill Match Progress
              </span>

              <span className="font-bold text-violet-700">
                {matchedSkills.length}/{totalSkills}
              </span>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-violet-100">
              <div
                className="h-full rounded-full bg-violet-600 transition-all duration-1000"
                style={{ width: `${matchScore}%` }}
              />
            </div>

            <p className="mt-2 text-xs text-slate-500">
              {missingSkills.length} skills remaining to match
            </p>
          </div>
        </div>
      </div>

      {/* Resume Summary */}
      <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
            <FileSearch size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Resume Summary
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Overview of your professional profile
            </p>
          </div>
        </div>

        <p className="whitespace-pre-line text-sm leading-7 text-slate-600">
          {result.summary || "No summary available."}
        </p>
      </div>

      {/* Technical Skills */}
      <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-2">
          <Code2 size={21} className="text-violet-600" />
          <div>
            <h3 className="font-bold text-slate-900">
              Technical Skills
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Skills detected from your resume
            </p>
          </div>
        </div>

        {skills.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="rounded-lg border border-violet-100 bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            No technical skills detected.
          </p>
        )}
      </div>

      {/* Matched and Missing Skills */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        {/* Matched Skills */}
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">
              Matched Skills
            </h3>

            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              {matchedSkills.length}
            </span>
          </div>

          {matchedSkills.length > 0 ? (
            <div className="space-y-3">
              {matchedSkills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-xl bg-emerald-50/70 p-3 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 size={19} className="shrink-0 text-emerald-600" />
                  {skill}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              No matched skills found.
            </p>
          )}
        </div>

        {/* Missing Skills */}
        <div className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">
              Missing Skills
            </h3>

            <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700">
              {missingSkills.length}
            </span>
          </div>

          {missingSkills.length > 0 ? (
            <div className="space-y-3">
              {missingSkills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-xl bg-rose-50/70 p-3 text-sm font-medium text-slate-700"
                >
                  <AlertCircle size={19} className="shrink-0 text-rose-600" />
                  {skill}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              No missing skills found.
            </p>
          )}
        </div>
      </div>

      {/* Strengths, Improvements and Suggestions */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <div
              key={section.title}
              className={`rounded-2xl border ${section.border} bg-white p-5 shadow-sm`}
            >
              <div className="mb-5 flex items-center gap-2">
                <div className={`rounded-lg p-2 ${section.bg} ${section.color}`}>
                  <Icon size={19} />
                </div>

                <h3 className="font-bold text-slate-900">
                  {section.title}
                </h3>
              </div>

              {section.items.length > 0 ? (
                <div className="space-y-3">
                  {section.items.map((item, index) => (
                    <div
                      key={index}
                      className={`rounded-xl p-3 text-sm leading-6 text-slate-600 ${section.bg}`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-slate-50 p-3 text-sm text-slate-500">
                  No information available yet.
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="rounded-xl border border-violet-100 bg-violet-50/60 p-4 text-center">
        <p className="text-xs leading-5 text-violet-700">
          <Sparkles size={14} className="mr-1 inline" />
          Analysis is based on detected keywords and skills.
          The match score is an estimate, not a hiring decision.
        </p>
      </div>

    </div>
  );
}

export default AnalysisResult;