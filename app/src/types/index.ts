// User types
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
  updatedAt: string;
}

// Authentication types
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  name: string;
}

export interface ConfirmationData {
  email: string;
  code: string;
}

// Navigation types
export type RootStackParamList = {
  Landing: undefined;
  Register: undefined;
  Confirm: { email: string };
  Home: undefined;
  Login: undefined;
  ProgramDetail: { 
    programName: string; 
    programData: ProgramData;
  };
};

// Program data type
export interface ProgramData {
  name: string;
  icon: string;
  color: string;
  description: string;
  fullDescription: string;
  objectives: string[];
  ageGroups: string[];
  duration: string;
  materials: string[];
  outcomes: string[];
}

// Form validation types
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
