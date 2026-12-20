
import { Sparkles, ShieldCheck, Bell } from "lucide-react";

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-violet-100 bg-white/95 backdrop-blur-md">
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">

        {/* Page Title */}
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Resume Analyzer
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Manage and improve your career profile
          </p>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">

          <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-medium text-emerald-700">
              AI Assistant
            </span>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <Sparkles size={20} />
          </div>

          <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 sm:flex">
            <ShieldCheck size={19} />
          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;