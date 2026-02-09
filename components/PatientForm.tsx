import React, { useState } from 'react';
import { PatientData } from '../types';
import { Activity, Thermometer, User, Cigarette, FileText, Ruler, Weight } from 'lucide-react';

interface PatientFormProps {
  onSubmit: (data: PatientData) => void;
  isLoading: boolean;
}

const PatientForm: React.FC<PatientFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<PatientData>({
    age: 45,
    gender: 'Male',
    weight: 85,
    height: 175,
    systolicBP: 130,
    diastolicBP: 85,
    glucose: 105,
    cholesterol: 210,
    activityLevel: 'Sedentary',
    smoker: false,
    history: 'Father had hypertension.'
  });

  const handleChange = (field: keyof PatientData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-2xl p-8 shadow-xl">
      <h2 className="text-2xl font-light text-white mb-6 border-b border-slate-700 pb-4 flex items-center gap-2">
        <User className="w-6 h-6 text-indigo-400" /> Patient Vitals Entry
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Demographics */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-400">Age</label>
          <div className="relative">
            <input 
              type="number" 
              value={formData.age}
              onChange={(e) => handleChange('age', parseInt(e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-400">Gender</label>
            <select 
                value={formData.gender}
                onChange={(e) => handleChange('gender', e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
            </select>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-400 flex items-center gap-2">
            <Weight className="w-4 h-4"/> Weight (kg) / <Ruler className="w-4 h-4"/> Height (cm)
          </label>
          <div className="flex gap-2">
            <input 
              type="number" 
              placeholder="Kg"
              value={formData.weight}
              onChange={(e) => handleChange('weight', parseFloat(e.target.value))}
              className="w-1/2 bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <input 
              type="number" 
              placeholder="Cm"
              value={formData.height}
              onChange={(e) => handleChange('height', parseFloat(e.target.value))}
              className="w-1/2 bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        {/* Clinical Vitals */}
        <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-400 flex items-center gap-2">
                <Activity className="w-4 h-4 text-rose-400"/> Blood Pressure
            </label>
            <div className="flex gap-2 items-center">
                <input 
                  type="number" 
                  value={formData.systolicBP}
                  onChange={(e) => handleChange('systolicBP', parseInt(e.target.value))}
                  className="w-20 bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-white text-center"
                />
                <span className="text-slate-500">/</span>
                <input 
                  type="number" 
                  value={formData.diastolicBP}
                  onChange={(e) => handleChange('diastolicBP', parseInt(e.target.value))}
                  className="w-20 bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-white text-center"
                />
            </div>
        </div>

        <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-400 flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-amber-400"/> Glucose & Cholesterol
            </label>
            <div className="grid grid-cols-2 gap-2">
                <div>
                     <input 
                        type="number" 
                        value={formData.glucose}
                        onChange={(e) => handleChange('glucose', parseInt(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-white"
                     />
                     <span className="text-xs text-slate-500">Glucose (mg/dL)</span>
                </div>
                <div>
                     <input 
                        type="number" 
                        value={formData.cholesterol}
                        onChange={(e) => handleChange('cholesterol', parseInt(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-white"
                     />
                     <span className="text-xs text-slate-500">Chol (mg/dL)</span>
                </div>
            </div>
        </div>

        <div className="space-y-4">
             <label className="block text-sm font-medium text-slate-400">Lifestyle</label>
             <select 
                value={formData.activityLevel}
                onChange={(e) => handleChange('activityLevel', e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-white mb-2"
            >
                <option value="Sedentary">Sedentary</option>
                <option value="Moderate">Moderate</option>
                <option value="Active">Active</option>
            </select>
            <div className="flex items-center gap-3">
                <button 
                    onClick={() => handleChange('smoker', !formData.smoker)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${formData.smoker ? 'bg-rose-900/50 border-rose-600 text-rose-200' : 'bg-slate-900 border-slate-700 text-slate-400'}`}
                >
                    <Cigarette className="w-4 h-4" /> Smoker
                </button>
            </div>
        </div>
        
        {/* Notes */}
        <div className="md:col-span-2 lg:col-span-3 space-y-2">
            <label className="block text-sm font-medium text-slate-400 flex items-center gap-2">
                <FileText className="w-4 h-4"/> Medical History
            </label>
            <textarea 
                value={formData.history}
                onChange={(e) => handleChange('history', e.target.value)}
                className="w-full h-20 bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                placeholder="Brief family history or relevant conditions..."
            />
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
            onClick={() => onSubmit(formData)}
            disabled={isLoading}
            className={`
                px-8 py-3 rounded-xl font-semibold text-white shadow-lg 
                bg-gradient-to-r from-indigo-500 to-purple-600 
                hover:from-indigo-400 hover:to-purple-500 
                transition-all transform hover:scale-105 active:scale-95
                disabled:opacity-50 disabled:cursor-not-allowed
            `}
        >
            {isLoading ? 'Analyzing...' : 'Generate Risk Analysis'}
        </button>
      </div>
    </div>
  );
};

export default PatientForm;