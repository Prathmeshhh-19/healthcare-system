export interface SymptomCheckRequest {
  symptoms: string[];
  patientAge: number;
  gender: string;
}

export interface SymptomCheckResponse {
  possibleConditions: string[];
  recommendation: string;
  urgency: string;
}