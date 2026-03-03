'use client';

import { PermitInfo, ProjectData } from '@/types';

const PERMIT_COLORS: Record<string, string> = {
  building: 'bg-blue-100 text-blue-800 border-blue-200',
  electrical: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  plumbing: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  mechanical: 'bg-purple-100 text-purple-800 border-purple-200',
};

const PERMIT_ICONS: Record<string, string> = {
  building: '🏗️',
  electrical: '⚡',
  plumbing: '🔧',
  mechanical: '❄️',
};

interface PermitsTabProps {
  permitInfo: PermitInfo;
  project: ProjectData;
}

export default function PermitsTab({ permitInfo }: PermitsTabProps) {
  const required = permitInfo.permits.filter(p => p.required);
  const notRequired = permitInfo.permits.filter(p => !p.required);

  return (
    <div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">Permit Requirements</h3>
      <p className="text-slate-500 text-sm mb-6">
        Based on standard requirements for this project type. Always verify with your local building department.
      </p>

      {required.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-red-600 text-xs">!</span>
            </span>
            <h4 className="font-semibold text-slate-900">Permits Required ({required.length})</h4>
          </div>
          <div className="space-y-3">
            {required.map((permit) => (
              <div
                key={permit.type}
                className={`flex items-start gap-3 p-4 rounded-xl border ${PERMIT_COLORS[permit.type]}`}
              >
                <span className="text-xl">{PERMIT_ICONS[permit.type]}</span>
                <div>
                  <div className="font-semibold capitalize">{permit.type} Permit</div>
                  <div className="text-sm mt-0.5 opacity-80">{permit.notes}</div>
                </div>
                <div className="ml-auto">
                  <span className="text-xs font-bold px-2 py-1 bg-white/60 rounded-full">REQUIRED</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {notRequired.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-xs">✓</span>
            </span>
            <h4 className="font-semibold text-slate-900">Typically Not Required ({notRequired.length})</h4>
          </div>
          <div className="space-y-2">
            {notRequired.map((permit) => (
              <div
                key={permit.type}
                className="flex items-start gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50"
              >
                <span className="text-lg opacity-40">{PERMIT_ICONS[permit.type]}</span>
                <div>
                  <div className="font-medium text-slate-500 capitalize text-sm">
                    {permit.type} Permit — Not required
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{permit.notes}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
        <div className="flex gap-2">
          <span className="text-amber-500 text-lg">⚠️</span>
          <div>
            <div className="font-semibold text-amber-900 text-sm">Always verify locally</div>
            <div className="text-amber-700 text-xs mt-1">
              Requirements vary by city and county. Contact your local building department to confirm what permits are required for your specific project and location.
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
        <h4 className="font-semibold text-red-900 mb-2 text-sm">⛔ Top Rejection Reasons</h4>
        <ul className="space-y-1">
          {permitInfo.rejectionReasons.map((reason, i) => (
            <li key={i} className="flex gap-2 text-xs text-red-800">
              <span className="font-bold shrink-0">{i + 1}.</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
