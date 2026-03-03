'use client';

import { useState, useCallback } from 'react';
import Header from '@/components/Header';
import LandingHero from '@/components/LandingHero';
import StepIndicator from '@/components/StepIndicator';
import Step1ProjectType from '@/components/Step1ProjectType';
import Step2Details from '@/components/Step2Details';
import ResultsTabs from '@/components/ResultsTabs';
import { ProjectData, ProjectType } from '@/types';
import { getPermitInfo } from '@/lib/permitData';

type AppStep = 'landing' | 'step1' | 'step2' | 'results';

export default function Home() {
  const [appStep, setAppStep] = useState<AppStep>('landing');
  const [projectData, setProjectData] = useState<Partial<ProjectData>>({});

  const handleStart = useCallback(() => {
    setAppStep('step1');
  }, []);

  const handleSelectType = useCallback((type: ProjectType) => {
    setProjectData(prev => ({ ...prev, type }));
  }, []);

  const handleStep1Next = useCallback(() => {
    setAppStep('step2');
  }, []);

  const handleStep2Next = useCallback(() => {
    setAppStep('results');
  }, []);

  const handleReset = useCallback(() => {
    setProjectData({});
    setAppStep('landing');
  }, []);

  const currentStep =
    appStep === 'step1' ? 1 :
    appStep === 'step2' ? 2 :
    appStep === 'results' ? 3 : 0;

  const showWizard = appStep !== 'landing';

  const permitInfo =
    appStep === 'results' && projectData.type && projectData.state
      ? getPermitInfo(projectData as ProjectData)
      : null;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {appStep === 'landing' ? (
        <LandingHero onStart={handleStart} />
      ) : (
        <main className="max-w-4xl mx-auto px-4 py-8">
          {showWizard && (
            <StepIndicator currentStep={currentStep} totalSteps={3} />
          )}

          {appStep === 'step1' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <Step1ProjectType
                selected={projectData.type || null}
                onSelect={handleSelectType}
                onNext={handleStep1Next}
              />
            </div>
          )}

          {appStep === 'step2' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <Step2Details
                projectData={projectData}
                onChange={setProjectData}
                onNext={handleStep2Next}
                onBack={() => setAppStep('step1')}
              />
            </div>
          )}

          {appStep === 'results' && permitInfo && projectData.type && projectData.state && (
            <ResultsTabs
              project={projectData as ProjectData}
              permitInfo={permitInfo}
              onReset={handleReset}
            />
          )}
        </main>
      )}

      <footer className="border-t border-slate-200 mt-16 py-8 px-4 text-center text-sm text-slate-500 no-print">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-blue-700 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">P</span>
            </div>
            <span className="font-semibold text-slate-700">PermitPro</span>
          </div>
          <p>Permit requirements vary by jurisdiction. Always verify with your local building department.</p>
          <div className="flex gap-4">
            <a href="#pricing" className="hover:text-blue-700 transition-colors">Pricing</a>
            <a href="#how-it-works" className="hover:text-blue-700 transition-colors">How it works</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
