function ResumeAnalysis({ result }) {
  if (!result) {
    return null;
  }

  return (
    <div className="mt-6 space-y-5 rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="text-2xl font-bold text-gray-900">
        Resume Analysis
      </h2>

      <section>
        <h3 className="font-semibold text-lg">Summary</h3>
        <p className="mt-2 text-gray-600">{result.summary}</p>
      </section>

      <section>
        <h3 className="font-semibold text-lg">Technical Skills</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {result.skills?.map((skill, index) => (
            <span
              key={index}
              className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-semibold text-lg">Strengths</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600">
          {result.strengths?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="font-semibold text-lg">Improvements</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600">
          {result.improvements?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="font-semibold text-lg">Suggestions</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600">
          {result.suggestions?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

    </div>
  );
}

export default ResumeAnalysis;