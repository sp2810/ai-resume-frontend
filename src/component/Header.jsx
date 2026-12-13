import { FileUser, Sparkles } from "lucide-react";

function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <FileUser className="text-white" size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-900">
              ResumeAI
            </h1>
            <p className="text-xs text-gray-500">
              Smart Resume Analyzer
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-indigo-600">
          <Sparkles size={18} />
          <span className="text-sm font-medium">
            AI Powered
          </span>
        </div>

      </div>
    </header>
  );
}

export default Header;