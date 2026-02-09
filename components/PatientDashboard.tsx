import React from 'react';
import { AnalysisResult } from '../types';
import { Heart, Activity, CheckSquare, ArrowRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface PatientDashboardProps {
  data: AnalysisResult;
}

const PatientDashboard: React.FC<PatientDashboardProps> = ({ data }) => {
  // Simplified gauge data
  const gaugeData = [
    { name: 'Risk', value: data.globalRiskScore },
    { name: 'Safe', value: 100 - data.globalRiskScore }
  ];

  const riskColor = data.globalRiskScore < 30 ? '#10b981' : data.globalRiskScore < 60 ? '#fbbf24' : '#f43f5e';

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Hero Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
            <h2 className="text-3xl font-light text-white mb-4">Your Health Summary</h2>
            <p className="text-lg text-slate-300 leading-relaxed">
                {data.summaryPatient}
            </p>
        </div>
        
        {/* Visual Gauge */}
        <div className="h-64 relative flex items-center justify-center bg-slate-800/40 rounded-3xl border border-slate-700/50">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={gaugeData}
                        cx="50%"
                        cy="70%"
                        startAngle={180}
                        endAngle={0}
                        innerRadius={80}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        <Cell key="risk" fill={riskColor} />
                        <Cell key="safe" fill="#334155" />
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-[65%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="text-4xl font-bold text-white block">{data.globalRiskScore}</span>
                <span className="text-sm text-slate-400 uppercase tracking-widest">Risk Index</span>
            </div>
        </div>
      </div>

      {/* Main Drivers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/60 border border-slate-700 p-6 rounded-2xl">
               <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center mb-4">
                   <Heart className="w-5 h-5 text-rose-400" />
               </div>
               <h3 className="font-semibold text-white mb-2">Top Risk Factor</h3>
               <p className="text-slate-300 text-sm">
                 {data.topFactors.find(f => f.impact > 0)?.description || "No major risk factors identified."}
               </p>
          </div>

          <div className="bg-slate-800/60 border border-slate-700 p-6 rounded-2xl">
               <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                   <Activity className="w-5 h-5 text-emerald-400" />
               </div>
               <h3 className="font-semibold text-white mb-2">Protective Factor</h3>
               <p className="text-slate-300 text-sm">
                 {data.topFactors.find(f => f.impact < 0)?.description || "Keep maintaining healthy habits."}
               </p>
          </div>

          <div className="bg-slate-800/60 border border-slate-700 p-6 rounded-2xl">
               <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center mb-4">
                   <ArrowRight className="w-5 h-5 text-indigo-400" />
               </div>
               <h3 className="font-semibold text-white mb-2">Next Step</h3>
               <p className="text-slate-300 text-sm">
                 {data.recommendations[0]?.patientNote || "Consult your general practitioner."}
               </p>
          </div>
      </div>

      {/* Action Plan */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-8">
          <h3 className="text-xl font-light text-white mb-6 flex items-center gap-3">
            <CheckSquare className="w-6 h-6 text-indigo-400" /> Recommended Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-slate-800 rounded-lg border border-slate-700/50">
                      <div className={`mt-1 w-2 h-2 rounded-full ${rec.priority === 'High' ? 'bg-rose-500' : 'bg-indigo-500'}`} />
                      <div>
                          <p className="text-slate-200 font-medium">{rec.patientNote || rec.text}</p>
                          <span className="text-xs text-slate-500 uppercase tracking-wider mt-1 block">{rec.category}</span>
                      </div>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
};

export default PatientDashboard;