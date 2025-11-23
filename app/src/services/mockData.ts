import type { Appointment, School, User } from '../types';

/**
 * Mock data for testing UI without backend
 * Remove this file once backend is ready
 */

// Mock Schools
export const MOCK_SCHOOLS: School[] = [
  {
    id: '1',
    name: 'Lincoln High School',
    address: '123 Main Street',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62701',
    contactPerson: 'John Smith',
    contactPhone: '(555) 123-4567',
    contactEmail: 'john.smith@lincoln.edu',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Washington Elementary',
    address: '456 Oak Avenue',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62702',
    contactPerson: 'Sarah Johnson',
    contactPhone: '(555) 234-5678',
    contactEmail: 'sarah.j@washington.edu',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Roosevelt Middle School',
    address: '789 Elm Street',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62703',
    contactPerson: 'Michael Brown',
    contactPhone: '(555) 345-6789',
    contactEmail: 'mbrown@roosevelt.edu',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Mock Teachers
export const MOCK_TEACHERS: User[] = [
  {
    id: 'teacher-1',
    email: 'john.doe@bear.com',
    name: 'John Doe',
    role: 'teacher',
    phoneNumber: '(555) 111-2222',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'teacher-2',
    email: 'jane.smith@bear.com',
    name: 'Jane Smith',
    role: 'teacher',
    phoneNumber: '(555) 222-3333',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'teacher-3',
    email: 'mike.wilson@bear.com',
    name: 'Mike Wilson',
    role: 'teacher',
    phoneNumber: '(555) 333-4444',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Mock Appointments
export const MOCK_APPOINTMENTS: Appointment[] = [
  // Today's appointments for teacher-1
  {
    id: 'apt-1',
    schoolId: '1',
    schoolName: 'Lincoln High School',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'Music',
    date: new Date().toISOString().split('T')[0],
    startTime: '09:00',
    endTime: '10:30',
    status: 'scheduled',
    notes: 'Piano basics for beginners',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'apt-1b',
    schoolId: '2',
    schoolName: 'Washington Elementary',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'Visual Arts',
    date: new Date().toISOString().split('T')[0],
    startTime: '11:00',
    endTime: '12:30',
    status: 'scheduled',
    notes: 'Watercolor painting session',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'apt-1c',
    schoolId: '3',
    schoolName: 'Roosevelt Middle School',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'Drama',
    date: new Date().toISOString().split('T')[0],
    startTime: '14:00',
    endTime: '15:30',
    status: 'scheduled',
    notes: 'Theater improvisation workshop',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'apt-2',
    schoolId: '2',
    schoolName: 'Washington Elementary',
    teacherId: 'teacher-2',
    teacherName: 'Jane Smith',
    classType: 'Archery',
    date: new Date().toISOString().split('T')[0],
    startTime: '13:00',
    endTime: '15:00',
    status: 'scheduled',
    notes: 'First time students - focus on basics',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  // Tomorrow's appointments for teacher-1
  {
    id: 'apt-3',
    schoolId: '3',
    schoolName: 'Roosevelt Middle School',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'Dance + Movement',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    startTime: '10:00',
    endTime: '11:30',
    status: 'scheduled',
    notes: 'Contemporary dance fundamentals',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'apt-3b',
    schoolId: '1',
    schoolName: 'Lincoln High School',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'STEM',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    startTime: '13:00',
    endTime: '14:30',
    status: 'scheduled',
    notes: 'Robotics and coding workshop',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'apt-4',
    schoolId: '1',
    schoolName: 'Lincoln High School',
    teacherId: 'teacher-3',
    teacherName: 'Mike Wilson',
    classType: 'Shooting',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    startTime: '14:00',
    endTime: '16:00',
    status: 'scheduled',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  // Next week appointments for teacher-1
  {
    id: 'apt-5',
    schoolId: '2',
    schoolName: 'Washington Elementary',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'Wellness + SEL',
    date: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0], // 2 days from now
    startTime: '09:00',
    endTime: '10:30',
    status: 'scheduled',
    notes: 'Mindfulness and meditation session',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'apt-5b',
    schoolId: '1',
    schoolName: 'Lincoln High School',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'Media Arts',
    date: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0], // 3 days from now
    startTime: '11:00',
    endTime: '12:30',
    status: 'scheduled',
    notes: 'Video production and editing',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'apt-6',
    schoolId: '3',
    schoolName: 'Roosevelt Middle School',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'Animation',
    date: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0], // 4 days from now
    startTime: '13:00',
    endTime: '14:30',
    status: 'scheduled',
    notes: 'Stop-motion animation basics',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'apt-6b',
    schoolId: '2',
    schoolName: 'Washington Elementary',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'Cooking',
    date: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0], // 5 days from now
    startTime: '10:00',
    endTime: '11:30',
    status: 'scheduled',
    notes: 'Healthy cooking for kids',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'apt-6c',
    schoolId: '1',
    schoolName: 'Lincoln High School',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'Fashion Design',
    date: new Date(Date.now() + 6 * 86400000).toISOString().split('T')[0], // 6 days from now
    startTime: '14:00',
    endTime: '15:30',
    status: 'scheduled',
    notes: 'Sustainable fashion workshop',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  // Completed appointment
  {
    id: 'apt-7',
    schoolId: '1',
    schoolName: 'Lincoln High School',
    teacherId: 'teacher-1',
    teacherName: 'John Doe',
    classType: 'Shooting',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
    startTime: '10:00',
    endTime: '12:00',
    status: 'completed',
    notes: 'Great session! Students showed improvement',
    createdBy: 'admin-1',
    createdByName: 'Admin User',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Mock Admin User
export const MOCK_ADMIN: User = {
  id: 'admin-1',
  email: 'admin@bear.com',
  name: 'Admin User',
  role: 'admin',
  phoneNumber: '(555) 999-0000',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// Helper function to simulate API delay
export const simulateDelay = (ms: number = 500): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

// Helper to get appointments by teacher
export const getAppointmentsByTeacher = (teacherId: string): Appointment[] => {
  return MOCK_APPOINTMENTS.filter((apt) => apt.teacherId === teacherId);
};

// Helper to get today's appointments
export const getTodayAppointments = (): Appointment[] => {
  const today = new Date().toISOString().split('T')[0];
  return MOCK_APPOINTMENTS.filter((apt) => apt.date === today);
};

// Helper to get upcoming appointments
export const getUpcomingAppointments = (): Appointment[] => {
  const today = new Date().toISOString().split('T')[0];
  return MOCK_APPOINTMENTS.filter(
    (apt) => apt.date >= today && apt.status === 'scheduled'
  );
};
