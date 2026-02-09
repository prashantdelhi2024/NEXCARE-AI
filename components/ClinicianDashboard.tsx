import React from 'react';
import { AnalysisResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { AlertTriangle, Activity, CheckCircle, TrendingUp } from 'lucide-react';

interface ClinicianDashboardProps {
  data: AnalysisResult;
}

const ClinicianDashboard: React.FC<ClinicianDashboardProps> = ({ data }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.conditions.map((condition, idx) => (
          <div key={idx} className="bg-slate-800/60 border border-slate-700 p-4 rounded-xl backdrop-blur-sm">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-slate-200">{condition.name}</h3>
              <span className={`px-2 py-0.5 text-xs rounded-full ${
                condition.severity === 'Critical' ? 'bg-red-900 text-red-200' :
                condition.severity === 'High' ? 'bg-orange-900 text-orange-200' :
                condition.severity === 'Moderate' ? 'bg-yellow-900 text-yellow-200' :
                'bg-green-900 text-green-200'
              }`}>
                {condition.severity}
              </span>
            </div>
            <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-white">{condition.probability}%</span>
                <span className="text-xs text-slate-400 mb-1">prob.</span>
            </div>
            <div className="w-full bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                    className={`h-full rounded-full ${
                        condition.severity === 'Critical' ? 'bg-red-500' :
                        condition.severity === 'High' ? 'bg-orange-500' :
                        condition.severity === 'Moderate' ? 'bg-yellow-500' :
                        'bg-green-500'
                    }`} 
                    style={{ width: `${condition.probability}%` }}
                />
            </div>
            <div className="mt-2 text-xs text-slate-500 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Confidence Interval: +/- {100 - condition.confidence}%
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SHAP / Feature Importance Chart */}
        <div className="lg:col-span-2 bg-slate-800/60 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-400" /> Factor Impact Analysis (SHAP Approximation)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={data.topFactors}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" domain={[-100, 100]} stroke="#94a3b8" />
                <YAxis dataKey="name" type="category" stroke="#e2e8f0" width={100} tick={{fontSize: 12}} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                    cursor={{fill: '#334155', opacity: 0.2}}
                />
                <ReferenceLine x={0} stroke="#94a3b8" />
                <Bar dataKey="impact" name="Risk Contribution" radius={[0, 4, 4, 0]} barSize={20}>
                  {data.topFactors.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.impact > 0 ? '#f43f5e' : '#10b981'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-slate-400 mt-4">
            * Positive values indicate factors increasing risk. Negative values act as protective factors.
          </p>
        </div>

        {/* Clinical Summary */}
        <div className="bg-slate-800/60 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-400" /> Clinical Assessment
            </h3>
            <div className="flex-grow prose prose-invert prose-sm overflow-y-auto max-h-60 pr-2">
                <p className="text-slate-300 leading-relaxed">
                    {data.summaryClinician}
                </p>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-700">
                <h4 className="text-sm font-semibold text-indigo-300 mb-2">Priority Actions</h4>
                <ul className="space-y-2">
                    {data.recommendations.filter(r => r.priority === 'High').map((rec, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                            <CheckCircle className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                            <span>{rec.clinicianNote || rec.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ClinicianDashboard;