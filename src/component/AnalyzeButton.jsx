function AnalyzeButton({ onAnalyze, disabled, loading }) {
  return (
    <button
      onClick={onAnalyze}
      disabled={disabled || loading}
      className="w-full rounded-lg bg-indigo-600 p-3 text-white disabled:opacity-50"
    >
      {loading ? "Analyzing..." : "Analyze Resume"}
    </button>
  );
}

export default AnalyzeButton;