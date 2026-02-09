import { GoogleGenAI, Type, Schema } from "@google/genai";
import { PatientData, AnalysisResult } from '../types';

// Define the response schema for strict JSON output
const riskAnalysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    globalRiskScore: {
      type: Type.NUMBER,
      description: "An overall health risk score from 0 (perfect health) to 100 (critical risk).",
    },
    summaryClinician: {
      type: Type.STRING,
      description: "A technical summary for a doctor, using medical terminology.",
    },
    summaryPatient: {
      type: Type.STRING,
      description: "A simplified, empathetic summary for the patient.",
    },
    conditions: {
      type: Type.ARRAY,
      description: "Specific disease predictions.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          probability: { type: Type.NUMBER, description: "0-100 probability" },
          confidence: { type: Type.NUMBER, description: "Confidence in this prediction 0-100" },
          severity: { type: Type.STRING, enum: ["Low", "Moderate", "High", "Critical"] },
        },
        required: ["name", "probability", "confidence", "severity"],
      },
    },
    topFactors: {
      type: Type.ARRAY,
      description: "Factors contributing to the risk (SHAP-style explanations).",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          impact: { type: Type.NUMBER, description: "Positive value increases risk, negative decreases it." },
          description: { type: Type.STRING },
        },
        required: ["name", "impact", "description"],
      },
    },
    recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING, enum: ["Lab", "Lifestyle", "Medication"] },
          text: { type: Type.STRING },
          priority: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
          clinicianNote: { type: Type.STRING },
          patientNote: { type: Type.STRING },
        },
        required: ["category", "text", "priority", "clinicianNote", "patientNote"],
      },
    },
  },
  required: ["globalRiskScore", "summaryClinician", "summaryPatient", "conditions", "topFactors", "recommendations"],
};

export const analyzePatientRisk = async (data: PatientData): Promise<AnalysisResult> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Act as a world-class predictive medical AI. Analyze the following patient data:
    
    Age: ${data.age}
    Gender: ${data.gender}
    Weight: ${data.weight}kg, Height: ${data.height}cm
    BP: ${data.systolicBP}/${data.diastolicBP}
    Glucose: ${data.glucose} mg/dL
    Cholesterol: ${data.cholesterol} mg/dL
    Activity: ${data.activityLevel}
    Smoker: ${data.smoker ? "Yes" : "No"}
    History: ${data.history}

    Task:
    1. Estimate the risk of Diabetes, Hypertension, and Heart Disease.
    2. Calculate a Global Risk Score (0-100).
    3. Identify key contributing factors (like feature importance).
    4. Provide specific recommendations, tailored separately for a clinician (technical) and the patient (simple, actionable).
    
    Be realistic based on medical guidelines (e.g., AHA/ACC, ADA).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: riskAnalysisSchema,
        temperature: 0.2, // Low temperature for consistent, medical reasoning
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as AnalysisResult;
    } else {
      throw new Error("No data returned from AI");
    }
  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};