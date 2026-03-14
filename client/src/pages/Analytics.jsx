import { Sparkles } from 'lucide-react';

const Analytics = () => {
  return (
    <div className="flex h-full w-full items-center justify-center px-8 py-8">
      <div className="w-full max-w-xl rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50">
          <Sparkles size={18} className="text-violet-600" />
        </div>
        <h1 className="text-xl font-bold text-slate-900">AI Analytics & Resume Scoring</h1>
        <p className="mt-1 text-sm text-slate-500">
          Coming soon. We are training our AI to analyze your resume against industry standards.
        </p>
      </div>
    </div>
  );
};

export default Analytics;
