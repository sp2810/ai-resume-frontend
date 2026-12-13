function JobDescription({ jobDescription, setJobDescription }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">

      <h2 className="text-lg font-semibold text-gray-800 mb-2">
        Job Description
      </h2>

      <p className="text-sm text-gray-500 mb-5">
        Paste the job description you want to compare with your resume.
      </p>

      <textarea
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        placeholder="Paste job description here..."
        rows={10}
        className="w-full border border-gray-300 rounded-lg p-4 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none text-sm"
      />

      <p className="text-xs text-gray-400 text-right mt-2">
        {jobDescription.length} characters
      </p>

    </div>
  );
}

export default JobDescription;