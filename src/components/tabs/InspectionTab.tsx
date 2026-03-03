'use client';

import { PermitInfo } from '@/types';

interface InspectionTabProps {
  permitInfo: PermitInfo;
}

const GENERAL_TIPS = [
  'Post your permit placard visibly at the job site before any work begins',
  'Do not cover rough framing, plumbing, or electrical until inspected and approved',
  'Be on-site or have your contractor available during inspection',
  'Have your approved plans available for the inspector to review',
  'Schedule inspections at least 24–48 hours in advance',
  'Correct any noted deficiencies before requesting a re-inspection',
];

export default function InspectionTab({ permitInfo }: InspectionTabProps) {
  return (
    <div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">Inspection Checklist</h3>
      <p className="text-slate-500 text-sm mb-6">
        These are the inspection phases required for your project. Each must be completed and signed off before proceeding.
      </p>

      <div className="space-y-3 mb-8">
        {permitInfo.inspections.map((inspection, i) => (
          <div key={i} className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl">
            <div className="w-7 h-7 bg-slate-100 border-2 border-slate-300 rounded-lg flex items-center justify-center text-xs font-bold text-slate-500 shrink-0">
              {i + 1}
            </div>
            <div className="flex-1">
              <div className="font-medium text-slate-900 text-sm">{inspection}</div>
            </div>
            <div className="w-6 h-6 border-2 border-slate-300 rounded flex items-center justify-center shrink-0">
              <span className="text-slate-300 text-xs">□</span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl mb-4">
        <h4 className="font-semibold text-blue-900 mb-3 text-sm">📋 General Inspection Tips</h4>
        <ul className="space-y-2">
          {GENERAL_TIPS.map((tip, i) => (
            <li key={i} className="flex gap-2 text-xs text-blue-800">
              <span className="text-blue-500 shrink-0">→</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
        <h4 className="font-semibold text-red-900 mb-2 text-sm">🚫 What causes failed inspections</h4>
        <ul className="text-xs text-red-800 space-y-1">
          <li>• Work covered before inspection (automatic fail — must open walls)</li>
          <li>• Work not matching approved plans without plan change approval</li>
          <li>• Missing required components (AFCI breakers, GFCI outlets, P-traps)</li>
          <li>• Inspector unable to access work area or no one on-site</li>
          <li>• Approved plans not available at job site</li>
        </ul>
      </div>
    </div>
  );
}
