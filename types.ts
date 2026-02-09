// Patient Demographics & Vitals
export interface PatientData {
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  weight: number; // kg
  height: number; // cm
  systolicBP: number;
  diastolicBP: number;
  glucose: number; // mg/dL
  cholesterol: number; // mg/dL
  activityLevel: 'Sedentary' | 'Moderate' | 'Active';
  smoker: boolean;
  history: string; // Brief family history or notes
}

// Analysis Result Structure
export interface RiskCondition {
  name: string;
  probability: number; // 0-100
  confidence: number; // 0-100 (Uncertainty band)
  severity: 'Low' | 'Moderate' | 'High' | 'Critical';
}

export interface RiskFactor {
  name: string;
  impact: number; // -100 to 100 (Negative reduces risk, positive increases)
  description: string;
}

export interface Recommendation {
  category: 'Lab' | 'Lifestyle' | 'Medication';
  text: string;
  priority: 'High' | 'Medium' | 'Low';
  clinicianNote?: string; // Technical detail
  patientNote?: string; // Simple language
}

export interface AnalysisResult {
  globalRiskScore: number; // 0-100
  summaryClinician: string;
  summaryPatient: string;
  conditions: RiskCondition[];
  topFactors: RiskFactor[];
  recommendations: Recommendation[];
}

export enum AppView {
  INPUT = 'INPUT',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS'
}

export enum UserRole {
  CLINICIAN = 'CLINICIAN',
  PATIENT = 'PATIENT'
}