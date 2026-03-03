'use client';

import { ProjectType } from '@/types';
import { PROJECT_TYPES } from '@/lib/permitData';

interface Step1Props {
  selected: ProjectType | null;
  onSelect: (type: ProjectType) => void;
  onNext: () => void;
}

export default function Step1ProjectType({ selected, onSelect, onNext }: Step1Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">
        What type of project are you doing?
      </h2>
      <p className="text-slate-500 text-center mb-8">
        Select your project to get a customized permit guide
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-8">
        {PROJECT_TYPES.map((project) => (
          <button
            key={project.value}
            onClick={() => onSelect(project.value)}
            className={`p-4 rounded-xl border-2 text-left transition-all hover:border-blue-400 hover:bg-blue-50 ${
              selected === project.value
                ? 'border-blue-700 bg-blue-50 ring-2 ring-blue-200'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div className="text-2xl mb-2">{project.icon}</div>
            <div className="font-semibold text-slate-900 text-sm leading-tight">
              {project.label}
            </div>
            <div className="text-xs text-slate-500 mt-1 leading-tight">
              {project.description}
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={onNext}
          disabled={!selected}
          className="bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-blue-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
