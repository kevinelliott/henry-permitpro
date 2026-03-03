'use client';

interface LandingHeroProps {
  onStart: () => void;
}

const FEATURES = [
  { icon: '📋', label: 'Permit Checklist', desc: 'Know exactly which permits you need' },
  { icon: '✏️', label: 'Scope of Work', desc: 'Professional template ready to paste' },
  { icon: '📄', label: 'Required Docs', desc: 'Never show up to the office missing papers' },
  { icon: '📅', label: 'Timeline Estimate', desc: 'Realistic timeline by project complexity' },
  { icon: '🔍', label: 'Inspector Checklist', desc: 'Know what inspectors are looking for' },
  { icon: '💰', label: 'Cost Estimator', desc: 'Typical permit fees by state' },
];

const TESTIMONIALS = [
  {
    quote: "I saved 3 weeks of back-and-forth with the building department. PermitPro told me exactly what I needed upfront.",
    name: "Marcus T.",
    role: "Homeowner, Austin TX",
  },
  {
    quote: "As a small contractor, I use this for every new project type in a new state. The scope template alone is worth it.",
    name: "Sandra K.",
    role: "General Contractor, CO",
  },
  {
    quote: "My permit got approved first submission. The inspector checklist helped my contractor not miss anything.",
    name: "David L.",
    role: "Homeowner, Portland OR",
  },
];

export default function LandingHero({ onStart }: LandingHeroProps) {
  return (
    <div>
      {/* Hero */}
      <div className="text-center py-16 px-4">
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
          <span>🏗️</span> Free permit checklist for 12 project types × 50 states
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
          Stop guessing what<br />
          <span className="text-blue-700">permits you need</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
          PermitPro gives homeowners and small contractors a complete permit guide — checklist, scope of work, required docs, timeline, and red flags — in 60 seconds.
        </p>
        <button
          onClick={onStart}
          className="bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold text-xl hover:bg-blue-800 transition-all transform hover:scale-105 shadow-lg shadow-blue-200"
        >
          Check My Permits — Free →
        </button>
        <p className="text-sm text-slate-400 mt-3">No account required. Instant results.</p>
      </div>

      {/* Features grid */}
      <div id="how-it-works" className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
          Everything you need in one place
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div key={f.label} className="bg-white border border-slate-200 rounded-2xl p-5 text-center hover:border-blue-300 hover:shadow-sm transition-all">
              <div className="text-3xl mb-2">{f.icon}</div>
              <div className="font-semibold text-slate-900 text-sm">{f.label}</div>
              <div className="text-xs text-slate-500 mt-1">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Social proof */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="text-yellow-400 text-sm mb-3">★★★★★</div>
              <p className="text-slate-700 text-sm italic mb-4">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <div className="font-semibold text-slate-900 text-sm">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div id="pricing" className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-2">Simple pricing</h2>
        <p className="text-slate-500 text-center mb-8">Start free. Upgrade when you need more.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <div className="bg-white border-2 border-slate-200 rounded-2xl p-6">
            <div className="text-slate-500 text-sm font-medium mb-2">Free</div>
            <div className="text-3xl font-bold text-slate-900 mb-4">$0</div>
            <ul className="space-y-2 mb-6 text-sm text-slate-600">
              <li className="flex gap-2"><span className="text-green-500">✓</span> 1 project checklist</li>
              <li className="flex gap-2"><span className="text-green-500">✓</span> All 12 project types</li>
              <li className="flex gap-2"><span className="text-green-500">✓</span> All 50 states</li>
              <li className="flex gap-2"><span className="text-green-500">✓</span> Basic scope template</li>
              <li className="flex gap-2"><span className="text-green-500">✓</span> Print-ready results</li>
            </ul>
            <button
              onClick={onStart}
              className="w-full border-2 border-blue-700 text-blue-700 py-2.5 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
            >
              Get Started Free
            </button>
          </div>
          <div className="bg-blue-700 border-2 border-blue-700 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-3 right-3 bg-amber-400 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full">
              POPULAR
            </div>
            <div className="text-blue-200 text-sm font-medium mb-2">Pro</div>
            <div className="text-3xl font-bold mb-1">$12<span className="text-lg font-normal text-blue-200">/mo</span></div>
            <div className="text-blue-300 text-xs mb-4">or $99/year — save 31%</div>
            <ul className="space-y-2 mb-6 text-sm text-blue-100">
              <li className="flex gap-2"><span className="text-blue-300">✓</span> Everything in Free</li>
              <li className="flex gap-2"><span className="text-blue-300">✓</span> Unlimited projects</li>
              <li className="flex gap-2"><span className="text-blue-300">✓</span> PDF export</li>
              <li className="flex gap-2"><span className="text-blue-300">✓</span> Contractor mode — manage multiple jobs</li>
              <li className="flex gap-2"><span className="text-blue-300">✓</span> Custom scope templates</li>
              <li className="flex gap-2"><span className="text-blue-300">✓</span> Priority support</li>
            </ul>
            <button className="w-full bg-white text-blue-700 py-2.5 rounded-xl font-semibold hover:bg-blue-50 transition-colors">
              Start Pro — $12/mo
            </button>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <button
          onClick={onStart}
          className="bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold text-xl hover:bg-blue-800 transition-all shadow-lg shadow-blue-200"
        >
          Check My Permits Now →
        </button>
        <p className="text-sm text-slate-400 mt-3">Takes 60 seconds. Free forever.</p>
      </div>
    </div>
  );
}
