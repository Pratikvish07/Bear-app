// User types
export type UserRole = 'admin' | 'teacher' | 'student';

export interface User {
  id: string;
  email: string;
  name?: string;
  role?: UserRole;
  phoneNumber?: string;
  avatar?: string;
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
  AdminDashboard: undefined;
  CreateAppointment: { editMode?: boolean; appointmentId?: string };
  TeacherSchedule: undefined;
  TeacherCalendar: undefined;
  AppointmentDetail: { appointmentId: string };
  SchoolManagement: undefined;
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

// School types
export interface School {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;
  createdAt: string;
  updatedAt: string;
}

// Appointment types
export type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled';
export type ClassType =
  | 'Music'
  | 'Visual Arts'
  | 'Dance + Movement'
  | 'Media Arts'
  | 'Wellness + SEL'
  | 'Tutoring'
  | 'Animation'
  | 'Drama'
  | 'STEM'
  | 'Fashion Design'
  | 'Cooking'
  | 'Sports'
  | 'Shooting'
  | 'Archery';

export interface Appointment {
  id: string;
  schoolId: string;
  schoolName: string;
  teacherId: string;
  teacherName: string;
  classType: ClassType;
  date: string; // ISO date string
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
  status: AppointmentStatus;
  notes?: string;
  createdBy: string; // admin user id
  createdByName: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAppointmentData {
  schoolId: string;
  teacherId: string;
  classType: ClassType;
  date: string;
  startTime: string;
  endTime: string;
  notes?: string;
}

export interface UpdateAppointmentData {
  schoolId?: string;
  teacherId?: string;
  classType?: ClassType;
  date?: string;
  startTime?: string;
  endTime?: string;
  status?: AppointmentStatus;
  notes?: string;
}
