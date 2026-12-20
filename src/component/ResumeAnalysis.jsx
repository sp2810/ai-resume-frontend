
import {
  FileSearch,
  Code2,
  Trophy,
  TrendingUp,
  Lightbulb,
  Sparkles,
} from "lucide-react";

function ResumeAnalysis({ result }) {
  if (!result) {
    return null;
  }
   const sections = [
    {
      title: "Strengths",
      items: result.strengths,
      icon: Trophy,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: "Improvements",
      items: result.improvements,
      icon: TrendingUp,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Suggestions",
      items: result.suggestions,
      icon: Lightbulb,
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
  ];

  return (
    <div className="mt-6 space-y-6 rounded-2xl border border-violet-100 bg-white p-6 shadow-sm sm:p-8">

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-violet-100 pb-5">
        <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
          <FileSearch size={24} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Resume Analysis
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            AI-powered insights about your resume
          </p>
        </div>
      </div>

      {/* Summary */}
      <section className="rounded-xl bg-violet-50/60 p-5">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles size={19} className="text-violet-600" />
          <h3 className="font-semibold text-slate-900">Summary</h3>
        </div>

        <p className="text-sm leading-7 text-slate-600">
          {result.summary}
        </p>
      </section>

      {/* Technical Skills */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <Code2 size={20} className="text-violet-600" />
          <h3 className="font-semibold text-slate-900">
            Technical Skills
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {result.skills?.map((skill, index) => (
            <span
              key={index}
              className="rounded-lg border border-violet-100 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Feedback Sections */}
      <div className="grid gap-4 md:grid-cols-3">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <section
              key={section.title}
              className="rounded-xl border border-slate-100 p-5"
            >
              <div className="mb-4 flex items-center gap-2">
                <div className={`rounded-lg p-2 ${section.bg} ${section.color}`}>
                  <Icon size={19} />
                </div>

                <h3 className="font-semibold text-slate-900">
                  {section.title}
                </h3>
              </div>

              <ul className="space-y-3 text-sm leading-6 text-slate-600">
                {section.items?.map((item, index) => (
                  <li key={index} className="flex gap-2">
                    <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${section.bg}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

    </div>
  );
}
export default ResumeAnalysis;