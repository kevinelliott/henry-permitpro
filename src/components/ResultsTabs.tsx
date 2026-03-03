'use client';

import { useState } from 'react';
import { ProjectData, PermitInfo } from '@/types';
import { PROJECT_TYPES, US_STATES } from '@/lib/permitData';
import PermitsTab from './tabs/PermitsTab';
import DocumentsTab from './tabs/DocumentsTab';
import TimelineTab from './tabs/TimelineTab';
import InspectionTab from './tabs/InspectionTab';
import CostsTab from './tabs/CostsTab';
import ScopeTab from './tabs/ScopeTab';

const TABS = [
  { id: 'permits', label: '📋 Permits', shortLabel: 'Permits' },
  { id: 'documents', label: '📄 Documents', shortLabel: 'Docs' },
  { id: 'scope', label: '✏️ Scope of Work', shortLabel: 'Scope' },
  { id: 'timeline', label: '📅 Timeline', shortLabel: 'Timeline' },
  { id: 'inspection', label: '🔍 Inspection', shortLabel: 'Inspect' },
  { id: 'costs', label: '💰 Costs', shortLabel: 'Costs' },
];

interface ResultsTabsProps {
  project: ProjectData;
  permitInfo: PermitInfo;
  onReset: () => void;
}

export default function ResultsTabs({ project, permitInfo, onReset }: ResultsTabsProps) {
  const [activeTab, setActiveTab] = useState('permits');

  const projectInfo = PROJECT_TYPES.find(p => p.value === project.type);
  const stateInfo = US_STATES.find(s => s.code === project.state);

  return (
    <div>
      {/* Print header */}
      <div className="hidden print:block mb-6">
        <h1 className="text-2xl font-bold">PermitPro — Permit Guide</h1>
        <p className="text-slate-600">
          {projectInfo?.icon} {projectInfo?.label} — {stateInfo?.name}
          {project.address ? ` | ${project.address}` : ''}
        </p>
      </div>

      {/* Results header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-800 rounded-2xl p-6 mb-6 text-white no-print">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-blue-200 text-sm font-medium mb-1">Your permit guide is ready</div>
            <h2 className="text-2xl font-bold">
              {projectInfo?.icon} {projectInfo?.label}
            </h2>
            <p className="text-blue-100 mt-1">
              {stateInfo?.name}{project.address ? ` · ${project.address}` : ''}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => window.print()}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-white/30"
            >
              🖨️ Print
            </button>
            <button
              onClick={onReset}
              className="bg-white text-blue-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors"
            >
              New Project
            </button>
          </div>
        </div>
      </div>

      {/* Tab nav */}
      <div className="flex gap-1 bg-white border border-slate-200 rounded-xl p-1 mb-6 overflow-x-auto no-print">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 min-w-0 px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <span className="hidden sm:inline">{tab.label}</span>
            <span className="sm:hidden">{tab.shortLabel}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        {activeTab === 'permits' && <PermitsTab permitInfo={permitInfo} project={project} />}
        {activeTab === 'documents' && <DocumentsTab permitInfo={permitInfo} />}
        {activeTab === 'scope' && <ScopeTab permitInfo={permitInfo} project={project} />}
        {activeTab === 'timeline' && <TimelineTab permitInfo={permitInfo} />}
        {activeTab === 'inspection' && <InspectionTab permitInfo={permitInfo} />}
        {activeTab === 'costs' && <CostsTab permitInfo={permitInfo} project={project} />}
      </div>
    </div>
  );
}
