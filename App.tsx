import React, { useState } from 'react';
import { AppView, PatientData, AnalysisResult, UserRole } from './types';
import LivingRiskCore from './components/LivingRiskCore';
import PatientForm from './components/PatientForm';
import ClinicianDashboard from './components/ClinicianDashboard';
import PatientDashboard from './components/PatientDashboard';
import { analyzePatientRisk } from './services/geminiService';
import { Stethoscope, UserCircle, RefreshCcw, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.INPUT);
  const [role, setRole] = useState<UserRole>(UserRole.CLINICIAN);
  const [data, setData] = useState<AnalysisResult | null>(null);
  const [patientData, setPatientData] = useState<PatientData | null>(null); // For "counterfactual" simple display if needed

  const handleAnalyze = async (inputData: PatientData) => {
    setPatientData(inputData);
    setView(AppView.ANALYZING);
    try {
      const result = await analyzePatientRisk(inputData);
      setData(result);
      setView(AppView.RESULTS);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze data. Please check API Key or try again.");
      setView(AppView.INPUT);
    }
  };

  const handleReset = () => {
    setView(AppView.INPUT);
    setData(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-rose-500 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              NEXCARE <span className="font-light">AI</span>
            </h1>
          </div>
          
          {view === AppView.RESULTS && (
            <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
                <button
                    onClick={() => setRole(UserRole.CLINICIAN)}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                        role === UserRole.CLINICIAN ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                    }`}
                >
                    <Stethoscope className="w-4 h-4" /> Clinician
                </button>
                <button
                    onClick={() => setRole(UserRole.PATIENT)}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                        role === UserRole.PATIENT ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                    }`}
                >
                    <UserCircle className="w-4 h-4" /> Patient
                </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto relative">
        
        {/* Living Risk Core Display Logic */}
        <div className="flex justify-center mb-12">
            <LivingRiskCore 
                score={data?.globalRiskScore || 0} 
                status={view === AppView.INPUT ? 'idle' : view === AppView.ANALYZING ? 'analyzing' : 'complete'}
                size={view === AppView.RESULTS ? 'sm' : 'lg'}
            />
        </div>

        {view === AppView.INPUT && (
             <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-light text-white mb-2">Preventive Intelligence</h2>
                    <p className="text-slate-400">Enter patient vitals to generate predictive risk models.</p>
                </div>
                <PatientForm onSubmit={handleAnalyze} isLoading={false} />
             </div>
        )}

        {view === AppView.ANALYZING && (
            <div className="text-center mt-12 animate-in pulse duration-1000">
                <h3 className="text-xl font-medium text-indigo-400">Processing Clinical Data...</h3>
                <p className="text-slate-500 mt-2">Calculating probabilistic risk models and SHAP values.</p>
            </div>
        )}

        {view === AppView.RESULTS && data && (
            <div className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold text-white">
                        {role === UserRole.CLINICIAN ? 'Clinical Risk Assessment' : 'My Health Report'}
                    </h2>
                    <button 
                        onClick={handleReset}
                        className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                    >
                        <RefreshCcw className="w-4 h-4" /> New Assessment
                    </button>
                </div>

                {role === UserRole.CLINICIAN ? (
                    <ClinicianDashboard data={data} />
                ) : (
                    <PatientDashboard data={data} />
                )}
            </div>
        )}
      </main>
    </div>
  );
};

export default App;