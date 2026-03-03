'use client';

import { ProjectData, ProjectType } from '@/types';
import { US_STATES, PROJECT_TYPES } from '@/lib/permitData';

interface Step2Props {
  projectData: Partial<ProjectData>;
  onChange: (data: Partial<ProjectData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function Step2Details({ projectData, onChange, onNext, onBack }: Step2Props) {
  const projectInfo = PROJECT_TYPES.find(p => p.value === projectData.type);

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">
        Tell us about your project
      </h2>
      <p className="text-slate-500 text-center mb-8">
        {projectInfo ? `${projectInfo.icon} ${projectInfo.label}` : ''} — fill in details for a personalized result
      </p>

      <div className="max-w-xl mx-auto space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            State <span className="text-red-500">*</span>
          </label>
          <select
            value={projectData.state || ''}
            onChange={(e) => onChange({ ...projectData, state: e.target.value })}
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Select your state…</option>
            {US_STATES.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Property Address
          </label>
          <input
            type="text"
            placeholder="123 Main St, Anytown, CA 90210"
            value={projectData.address || ''}
            onChange={(e) => onChange({ ...projectData, address: e.target.value })}
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Estimated Project Value ($)
            </label>
            <input
              type="number"
              placeholder="e.g. 25000"
              value={projectData.projectValue || ''}
              onChange={(e) => onChange({ ...projectData, projectValue: Number(e.target.value) })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Square Footage (optional)
            </label>
            <input
              type="number"
              placeholder="e.g. 500"
              value={projectData.squareFootage || ''}
              onChange={(e) => onChange({ ...projectData, squareFootage: Number(e.target.value) })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className="text-sm font-semibold text-slate-700 mb-3">Contractor Information (optional)</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Contractor Name</label>
              <input
                type="text"
                placeholder="ABC Construction"
                value={projectData.contractorName || ''}
                onChange={(e) => onChange({ ...projectData, contractorName: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">License Number</label>
              <input
                type="text"
                placeholder="LIC-123456"
                value={projectData.contractorLicense || ''}
                onChange={(e) => onChange({ ...projectData, contractorLicense: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Brief Project Description (optional)
          </label>
          <textarea
            rows={3}
            placeholder="Describe your project in a sentence or two…"
            value={projectData.description || ''}
            onChange={(e) => onChange({ ...projectData, description: e.target.value })}
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>
      </div>

      <div className="flex justify-between items-center mt-8 max-w-xl mx-auto">
        <button
          onClick={onBack}
          className="text-slate-600 hover:text-slate-900 font-medium transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!projectData.state}
          className="bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-blue-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Get My Permits →
        </button>
      </div>
    </div>
  );
}
