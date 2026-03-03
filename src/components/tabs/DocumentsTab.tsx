'use client';

import { PermitInfo } from '@/types';

interface DocumentsTabProps {
  permitInfo: PermitInfo;
}

export default function DocumentsTab({ permitInfo }: DocumentsTabProps) {
  return (
    <div>
      <h3 className="text-lg font-bold text-slate-900 mb-1">Required Documents</h3>
      <p className="text-slate-500 text-sm mb-6">
        Gather these documents before submitting your permit application to avoid delays.
      </p>

      <div className="space-y-3">
        {permitInfo.documents.map((doc, i) => (
          <div key={i} className="flex items-start gap-3 p-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="w-6 h-6 border-2 border-slate-300 rounded flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-slate-400 text-xs">□</span>
            </div>
            <div>
              <div className="text-sm font-medium text-slate-800">{doc}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <div className="flex gap-2">
          <span className="text-blue-600 text-lg">💡</span>
          <div>
            <div className="font-semibold text-blue-900 text-sm">Pro Tip</div>
            <div className="text-blue-700 text-xs mt-1">
              Submit a complete application package the first time. Incomplete applications are the #1 cause of delays — often adding 2–4 weeks to your timeline.
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
        <h4 className="font-semibold text-slate-900 text-sm mb-2">🏢 Where to submit</h4>
        <div className="text-xs text-slate-600 space-y-1">
          <p>• <strong>In-person:</strong> Your local city or county building department</p>
          <p>• <strong>Online:</strong> Many jurisdictions now accept e-permits — search &quot;[your city] building permit online&quot;</p>
          <p>• <strong>Call ahead:</strong> Ask if the jurisdiction offers pre-application meetings (highly recommended for large projects)</p>
        </div>
      </div>
    </div>
  );
}
