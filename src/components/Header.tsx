'use client';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 no-print">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">P</span>
          </div>
          <span className="text-xl font-bold text-slate-900">PermitPro</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
          <a href="#pricing" className="hover:text-blue-700 transition-colors">Pricing</a>
          <a href="#how-it-works" className="hover:text-blue-700 transition-colors">How it works</a>
          <button className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors font-medium">
            Go Pro — $12/mo
          </button>
        </nav>
      </div>
    </header>
  );
}
