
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
      icon: "✓",
      color: "text-emerald-700",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
    },
    {
      title: "Areas for Improvement",
      items: result.improvements || [],
      icon: "↗",
      color: "text-amber-700",
      bg: "bg-amber-50",
      border: "border-amber-100",
    },
    {
      title: "Suggestions",
      items: result.suggestions || [],
      icon: "✦",
      color: "text-purple-700",
      bg: "bg-purple-50",
      border: "border-purple-100",
    },
  ];

  return (
    <div className="mt-10 space-y-6 text-left">

      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-900 via-purple-700 to-violet-600 p-7 text-white shadow-lg">

        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 right-32 h-40 w-40 rounded-full bg-white/10" />

        <div className="relative z-10">
          <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-purple-100">
            AI POWERED ANALYSIS
          </span>

          <h2 className="mt-5 text-3xl font-bold">
            Your Resume Report
          </h2>

          <p className="mt-2 text-sm text-purple-100">
            Discover your resume strengths and job compatibility.
          </p>
        </div>
      </div>

      {/* Match Score and Statistics */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        {/* Circular Match Score */}
        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition hover:shadow-md">

          <h3 className="text-center font-bold text-gray-800">
            Resume Match Score
          </h3>

          <div className="mt-5 flex justify-center">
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
                  className="text-purple-100"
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
                  className="text-purple-600 transition-all duration-1000"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold text-purple-800">
                  {matchScore}%
                </span>

                <span className="text-xs font-medium text-gray-500">
                  Match Score
                </span>
              </div>
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-gray-500">
            Based on detected job skills
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 md:col-span-2">

          <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-emerald-700">
              Matched Skills
            </p>

            <p className="mt-4 text-4xl font-extrabold text-emerald-800">
              {matchedSkills.length}
            </p>

            <p className="mt-2 text-xs text-emerald-700">
              Skills found in resume
            </p>
          </div>

          <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50 to-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-red-700">
              Missing Skills
            </p>

            <p className="mt-4 text-4xl font-extrabold text-red-800">
              {missingSkills.length}
            </p>

            <p className="mt-2 text-xs text-red-700">
              Skills to improve
            </p>
          </div>

          {/* Progress Bar */}
          <div className="col-span-2 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">

            <div className="flex justify-between text-sm">
              <span className="font-bold text-gray-700">
                Skill Match Progress
              </span>

              <span className="font-bold text-purple-700">
                {matchedSkills.length}/{totalSkills}
              </span>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-purple-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-700 to-violet-500 transition-all duration-1000"
                style={{ width: `${matchScore}%` }}
              />
            </div>

            <p className="mt-2 text-xs text-gray-500">
              {missingSkills.length} skills remaining to match
            </p>
          </div>
        </div>
      </div>

      {/* Resume Summary */}
      <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition hover:shadow-md">

        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-purple-100 p-3 text-xl text-purple-700">
            ✦
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Resume Summary
            </h3>
            <p className="text-xs text-gray-500">
              Overview of your professional profile
            </p>
          </div>
        </div>

        <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
          {result.summary || "No summary available."}
        </p>
      </div>

      {/* Technical Skills */}
      <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition hover:shadow-md">

        <div className="mb-5">
          <h3 className="text-lg font-bold text-gray-900">
            Technical Skills
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            Skills detected from your resume
          </p>
        </div>

        {skills.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="rounded-lg border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-100"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            No technical skills detected.
          </p>
        )}
      </div>

      {/* Matched and Missing Skills */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        {/* Matched Skills */}
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-bold text-emerald-800">
              ✓ Matched Skills
            </h3>

            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              {matchedSkills.length}
            </span>
          </div>

          {matchedSkills.length > 0 ? (
            <div className="space-y-3">
              {matchedSkills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-lg bg-emerald-50 p-3 text-sm font-medium text-gray-700"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    ✓
                  </span>

                  {skill}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              No matched skills found.
            </p>
          )}
        </div>

        {/* Missing Skills */}
        <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
         <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-bold text-red-700">
              Missing Skills
            </h3>

            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
              {missingSkills.length}
            </span>
          </div>

          {missingSkills.length > 0 ? (
            <div className="space-y-3">
              {missingSkills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-lg bg-red-50 p-3 text-sm font-medium text-gray-700"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-700">
                    !
                  </span>

                  {skill}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              No missing skills found.
            </p>
          )}
        </div>
      </div>

      {/* Strengths, Improvements and Suggestions */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        {sections.map((section) => (
          <div
            key={section.title}
            className={`rounded-2xl border ${section.border} bg-white p-5 shadow-sm transition hover:shadow-md`}
          >
            <h3 className={`mb-5 font-bold ${section.color}`}>
              <span className={`mr-2 inline-flex h-8 w-8 items-center justify-center rounded-lg ${section.bg}`}>
                {section.icon}
              </span>

              {section.title}
            </h3>

            {section.items.length > 0 ? (
              <div className="space-y-3">
                {section.items.map((item, index) => (
                  <div
                    key={index}
                    className={`rounded-lg p-3 text-sm leading-6 text-gray-700 ${section.bg}`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-500">
                No information available yet.
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="rounded-xl border border-purple-100 bg-purple-50 p-4 text-center">
        <p className="text-xs leading-5 text-purple-700">
          ✦ Analysis is based on detected keywords and skills.
          The match score is an estimate, not a hiring decision.
        </p>
      </div>

    </div>
  );
}
export default AnalysisResult;