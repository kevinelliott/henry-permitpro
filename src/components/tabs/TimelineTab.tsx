'use client';

import { PermitInfo } from '@/types';

interface TimelineTabProps {
  permitInfo: PermitInfo;
}

const PHASES = [
  {
    label: 'Prepare Application',
    description: 'Gather documents, complete forms, prepare drawings',
    typical: '1–2 weeks',
    tip: 'Hire a draftsman or architect if drawings are required',
    icon: '📝',
  },
  {
    label: 'Submit & Initial Review',
    description: 'Submit to building department, wait for intake',
    typical: '1–3 days',
    tip: 'Submit online if available to track status',
    icon: '📨',
  },
  {
    label: 'Plan Review',
    description: 'Plans examiner reviews your application',
    typical: 'Varies — see estimate below',
    tip: 'Simple projects may get same-day or over-counter approval',
    icon: '🔍',
  },
  {
    label: 'Permit Issued',
    description: 'Pay fees and receive permit',
    typical: '1–2 days after approval',
    tip: 'Post permit placard at job site before work begins',
    icon: '✅',
  },
  {
    label: 'Construction',
    description: 'Complete permitted work with required inspections',
    typical: 'Project-dependent',
    tip: 'Do not cover rough work until inspected',
    icon: '🏗️',
  },
  {
    label: 'Final Inspection',
    description: 'Inspector signs off on completed work',
    typical: '1–3 days to schedule',
    tip: 'Have all finish work done before scheduling final',
    icon: '🏆',
  },
];

export default function TimelineTab({ permitInfo }: TimelineTabProps) {
  const { timeline } = permitInfo;

  const complexityColor = {
    simple: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    complex: 'bg-red-100 text-red-800 border-red-200',
  }[timeline.complexity];

  const complexityLabel = {
    simple: '✅ Simple Project',
    medium: '⚡ Medium Complexity',
    complex: '🏗️ Complex Project',
  }[timeline.complexity];

  return (
    <div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">Timeline Estimate</h3>
      <p className="text-slate-500 text-sm mb-6">
        Typical permit processing and inspection timeline for this project type.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1 bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-blue-700">
            {timeline.min}–{timeline.max}
          </div>
          <div className="text-blue-600 font-medium capitalize">{timeline.unit}</div>
          <div className="text-xs text-blue-500 mt-1">Typical permit review time</div>
        </div>
        <div className={`flex-1 border rounded-xl p-4 text-center ${complexityColor}`}>
          <div className="text-2xl font-bold">{complexityLabel}</div>
          <div className="text-sm mt-1 opacity-70">Project complexity rating</div>
        </div>
      </div>

      <h4 className="font-semibold text-slate-900 mb-4">Phase-by-Phase Breakdown</h4>
      <div className="space-y-3">
        {PHASES.map((phase, i) => (
          <div key={i} className="flex gap-4 p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm">
                {phase.icon}
              </div>
              {i < PHASES.length - 1 && (
                <div className="w-0.5 flex-1 bg-slate-200 mt-1" />
              )}
            </div>
            <div className="flex-1 pb-2">
              <div className="flex items-start justify-between gap-2">
                <div className="font-semibold text-slate-900 text-sm">{phase.label}</div>
                <div className="text-xs text-slate-500 whitespace-nowrap">{phase.typical}</div>
              </div>
              <div className="text-xs text-slate-600 mt-1">{phase.description}</div>
              <div className="text-xs text-blue-600 mt-1 font-medium">💡 {phase.tip}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
        <h4 className="font-semibold text-slate-900 text-sm mb-2">⏱️ Factors that affect your timeline</h4>
        <ul className="text-xs text-slate-600 space-y-1">
          <li>• <strong>Jurisdiction workload:</strong> Large cities often have 4–8 week backlogs</li>
          <li>• <strong>Plan completeness:</strong> Incomplete plans add 2–4 weeks per correction cycle</li>
          <li>• <strong>Project complexity:</strong> Structural changes, engineering, and multi-trade work take longer</li>
          <li>• <strong>Expedited review:</strong> Many jurisdictions offer paid fast-track service (2–3x fee)</li>
          <li>• <strong>Seasonal peaks:</strong> Spring/summer permit volume is typically highest</li>
        </ul>
      </div>
    </div>
  );
}
