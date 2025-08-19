export type UserRole = 'guest' | 'user' | 'health_official' | 'admin';

export interface User {
  isLoggedIn: boolean;
  role: UserRole;
  email: string;
  name: string;
}

export interface Alert {
  id: string;
  location: string;
  riskLevel: string;
  symptoms: string[];
  caseCount: number;
  additionalDetails?: string;
  timestamp: Date;
}

export interface SymptomReport {
  location: string;
  dateOfOnset: string;
  symptoms: string[];
  severityLevel: string;
  additionalDetails?: string;
}
