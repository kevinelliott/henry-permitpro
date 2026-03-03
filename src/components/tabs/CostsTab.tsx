'use client';

import { PermitInfo, ProjectData } from '@/types';
import { US_STATES } from '@/lib/permitData';

interface CostsTabProps {
  permitInfo: PermitInfo;
  project: ProjectData;
}

export default function CostsTab({ permitInfo, project }: CostsTabProps) {
  const stateInfo = US_STATES.find(s => s.code === project.state);
  const { costEstimate } = permitInfo;

  const projValue = project.projectValue || 0;
  const estimatedFee = projValue > 0
    ? Math.min(costEstimate.max, Math.max(costEstimate.min, projValue * 0.015))
    : null;

  return (
    <div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">Permit Cost Estimate</h3>
      <p className="text-slate-500 text-sm mb-6">
        Typical permit fee ranges for this project type in {stateInfo?.name || 'your state'}.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
          <div className="text-slate-500 text-xs font-medium mb-1">Minimum</div>
          <div className="text-2xl font-bold text-slate-900">${costEstimate.min.toLocaleString()}</div>
          <div className="text-xs text-slate-500 mt-1">Simple / small scope</div>
        </div>
        <div className="bg-blue-50 border border-blue-300 rounded-xl p-4 text-center">
          <div className="text-blue-600 text-xs font-medium mb-1">Typical Range</div>
          <div className="text-2xl font-bold text-blue-700">
            ${costEstimate.min.toLocaleString()}–${costEstimate.max.toLocaleString()}
          </div>
          <div className="text-xs text-blue-500 mt-1">Most projects</div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
          <div className="text-slate-500 text-xs font-medium mb-1">Maximum</div>
          <div className="text-2xl font-bold text-slate-900">${costEstimate.max.toLocaleString()}</div>
          <div className="text-xs text-slate-500 mt-1">Large / complex scope</div>
        </div>
      </div>

      <div className="p-3 bg-slate-100 rounded-lg text-xs text-slate-600 mb-6">
        <strong>Fee basis:</strong> {costEstimate.basis}
      </div>

      {projValue > 0 && estimatedFee !== null && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-xl mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-green-900">Your Estimated Permit Fee</div>
              <div className="text-xs text-green-700 mt-1">
                Based on ${projValue.toLocaleString()} project value
              </div>
            </div>
            <div className="text-3xl font-bold text-green-700">
              ~${Math.round(estimatedFee).toLocaleString()}
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h4 className="font-semibold text-slate-900 text-sm">What&apos;s included in permit fees</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: 'Plan Review Fee', desc: 'Cost to have plans reviewed by building department examiner' },
            { label: 'Building Permit Fee', desc: 'Typically calculated per sq ft or % of project value' },
            { label: 'Inspection Fees', desc: 'Often included, but some jurisdictions charge per inspection' },
            { label: 'Technology/Admin Fee', desc: 'Processing and document management fees (10–15%)' },
          ].map((item, i) => (
            <div key={i} className="p-3 border border-slate-200 rounded-xl">
              <div className="font-medium text-slate-800 text-sm">{item.label}</div>
              <div className="text-xs text-slate-500 mt-1">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
        <h4 className="font-semibold text-amber-900 text-sm mb-2">💡 Cost-saving tips</h4>
        <ul className="text-xs text-amber-800 space-y-1">
          <li>• Submit a complete application — re-submittals add fees in many jurisdictions</li>
          <li>• Ask about owner-builder permits (save contractor licensing fees, but you&apos;re liable)</li>
          <li>• Some jurisdictions waive fees for energy efficiency upgrades</li>
          <li>• Request fee schedule upfront so there are no surprises at pickup</li>
          <li>
            • {stateInfo?.tier === 'high'
              ? `${stateInfo.name} has HIGH permit costs — budget at the upper end of the range`
              : stateInfo?.tier === 'low'
              ? `${stateInfo?.name} has relatively LOW permit costs compared to national average`
              : `${stateInfo?.name} has AVERAGE permit costs for this region`}
          </li>
        </ul>
      </div>
    </div>
  );
}
