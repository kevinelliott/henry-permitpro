'use client';

import { useState } from 'react';
import { PermitInfo, ProjectData } from '@/types';

interface ScopeTabProps {
  permitInfo: PermitInfo;
  project: ProjectData;
}

export default function ScopeTab({ permitInfo, project }: ScopeTabProps) {
  const [copied, setCopied] = useState(false);

  const filledScope = permitInfo.scopeTemplate
    .replace(/\[ADDRESS\]/g, project.address || '[Property Address]')
    .replace(/\[CONTRACTOR NAME\]/g, project.contractorName || '[Contractor Name]')
    .replace(/\[LICENSE\]/g, project.contractorLicense || '[License #]')
    .replace(/\[AMOUNT\]/g, project.projectValue ? project.projectValue.toLocaleString() : '[Project Value]')
    .replace(/\[SQUARE FOOTAGE\]/g, project.squareFootage ? String(project.squareFootage) : '[Square Footage]');

  const handleCopy = () => {
    navigator.clipboard.writeText(filledScope);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">Scope of Work Template</h3>
      <p className="text-slate-500 text-sm mb-6">
        Copy this template into your permit application. Fill in the bracketed fields with your specific project details.
      </p>

      <div className="relative">
        <div className="absolute top-3 right-3 z-10">
          <button
            onClick={handleCopy}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              copied
                ? 'bg-green-600 text-white'
                : 'bg-slate-700 text-white hover:bg-slate-800'
            }`}
          >
            {copied ? '✓ Copied!' : 'Copy Text'}
          </button>
        </div>
        <pre className="bg-slate-900 text-slate-100 rounded-xl p-5 text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap font-mono">
          {filledScope}
        </pre>
      </div>

      <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
        <div className="flex gap-2">
          <span className="text-amber-600 text-lg">✏️</span>
          <div>
            <div className="font-semibold text-amber-900 text-sm">Customize before submitting</div>
            <div className="text-amber-700 text-xs mt-1">
              Replace all bracketed [FIELDS] with your actual project specifics. The more detail you provide, the faster your permit will be approved. Vague descriptions are a common reason for rejection.
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
          <div className="text-2xl mb-1">📋</div>
          <div className="text-xs font-medium text-slate-700">Be specific</div>
          <div className="text-xs text-slate-500">Name exact materials and models</div>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
          <div className="text-2xl mb-1">📐</div>
          <div className="text-xs font-medium text-slate-700">Include dimensions</div>
          <div className="text-xs text-slate-500">Sizes, quantities, footage</div>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
          <div className="text-2xl mb-1">🏷️</div>
          <div className="text-xs font-medium text-slate-700">Show compliance</div>
          <div className="text-xs text-slate-500">Reference code sections</div>
        </div>
      </div>
    </div>
  );
}
