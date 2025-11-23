import { ApiService } from './api';
import type {
  Appointment,
  CreateAppointmentData,
  UpdateAppointmentData,
  ApiResponse,
} from '../types';
import { USE_MOCK_DATA } from '../config/useMockData';
import {
  MOCK_APPOINTMENTS,
  simulateDelay,
  getTodayAppointments,
  getUpcomingAppointments,
  getAppointmentsByTeacher,
} from './mockData';

/**
 * Service for managing class appointments
 */
export class AppointmentService {
  /**
   * Create a new appointment
   */
  static async createAppointment(
    data: CreateAppointmentData
  ): Promise<ApiResponse<Appointment>> {
    try {
      const result = await ApiService.post<Appointment>(
        '/appointments',
        data,
        true // requires auth
      );

      return result;
    } catch (error: any) {
      console.error('Create appointment error:', error);
      return {
        success: false,
        error: error.message || 'Failed to create appointment',
      };
    }
  }

  /**
   * Get all appointments (admin view)
   */
  static async getAllAppointments(filters?: {
    startDate?: string;
    endDate?: string;
    teacherId?: string;
    schoolId?: string;
    status?: string;
  }): Promise<ApiResponse<Appointment[]>> {
    // Use mock data for UI testing
    if (USE_MOCK_DATA) {
      await simulateDelay();
      let appointments = [...MOCK_APPOINTMENTS];

      // Apply filters
      if (filters?.teacherId) {
        appointments = appointments.filter(
          (apt) => apt.teacherId === filters.teacherId
        );
      }
      if (filters?.schoolId) {
        appointments = appointments.filter(
          (apt) => apt.schoolId === filters.schoolId
        );
      }
      if (filters?.status) {
        appointments = appointments.filter(
          (apt) => apt.status === filters.status
        );
      }
      if (filters?.startDate) {
        appointments = appointments.filter(
          (apt) => apt.date >= filters.startDate!
        );
      }
      if (filters?.endDate) {
        appointments = appointments.filter(
          (apt) => apt.date <= filters.endDate!
        );
      }

      return {
        success: true,
        data: appointments,
      };
    }

    try {
      const queryParams = new URLSearchParams();

      if (filters?.startDate)
        queryParams.append('startDate', filters.startDate);
      if (filters?.endDate) queryParams.append('endDate', filters.endDate);
      if (filters?.teacherId)
        queryParams.append('teacherId', filters.teacherId);
      if (filters?.schoolId) queryParams.append('schoolId', filters.schoolId);
      if (filters?.status) queryParams.append('status', filters.status);

      const endpoint = `/appointments${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;

      const result = await ApiService.get<Appointment[]>(endpoint, true);

      return result;
    } catch (error: any) {
      console.error('Get appointments error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch appointments',
      };
    }
  }

  /**
   * Get appointments for a specific teacher
   */
  static async getTeacherAppointments(
    teacherId: string,
    startDate?: string,
    endDate?: string
  ): Promise<ApiResponse<Appointment[]>> {
    // Use mock data for UI testing
    if (USE_MOCK_DATA) {
      await simulateDelay();
      let appointments = getAppointmentsByTeacher(teacherId);

      console.log('🔍 Mock Data - Teacher ID:', teacherId);
      console.log(
        '🔍 Mock Data - All appointments for teacher:',
        appointments.length
      );
      console.log('🔍 Mock Data - Date range:', startDate, 'to', endDate);

      // Apply date filters
      if (startDate) {
        appointments = appointments.filter((apt) => apt.date >= startDate);
      }
      if (endDate) {
        appointments = appointments.filter((apt) => apt.date <= endDate);
      }

      console.log('🔍 Mock Data - Filtered appointments:', appointments.length);
      console.log('🔍 Mock Data - Appointments:', appointments);

      return {
        success: true,
        data: appointments,
      };
    }

    try {
      const queryParams = new URLSearchParams();
      if (startDate) queryParams.append('startDate', startDate);
      if (endDate) queryParams.append('endDate', endDate);

      const endpoint = `/appointments/teacher/${teacherId}${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;

      const result = await ApiService.get<Appointment[]>(endpoint, true);

      return result;
    } catch (error: any) {
      console.error('Get teacher appointments error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch teacher appointments',
      };
    }
  }

  /**
   * Get a single appointment by ID
   */
  static async getAppointmentById(
    appointmentId: string
  ): Promise<ApiResponse<Appointment>> {
    try {
      // Use mock data if enabled
      if (USE_MOCK_DATA) {
        await simulateDelay();
        const appointment = MOCK_APPOINTMENTS.find(
          (apt) => apt.id === appointmentId
        );
        if (appointment) {
          return {
            success: true,
            data: appointment,
          };
        } else {
          return {
            success: false,
            error: 'Appointment not found',
          };
        }
      }

      const result = await ApiService.get<Appointment>(
        `/appointments/${appointmentId}`,
        true
      );

      return result;
    } catch (error: any) {
      console.error('Get appointment error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch appointment',
      };
    }
  }

  /**
   * Update an appointment
   */
  static async updateAppointment(
    appointmentId: string,
    data: UpdateAppointmentData
  ): Promise<ApiResponse<Appointment>> {
    try {
      const result = await ApiService.put<Appointment>(
        `/appointments/${appointmentId}`,
        data,
        true
      );

      return result;
    } catch (error: any) {
      console.error('Update appointment error:', error);
      return {
        success: false,
        error: error.message || 'Failed to update appointment',
      };
    }
  }

  /**
   * Cancel an appointment
   */
  static async cancelAppointment(
    appointmentId: string
  ): Promise<ApiResponse<Appointment>> {
    try {
      const result = await ApiService.put<Appointment>(
        `/appointments/${appointmentId}`,
        { status: 'cancelled' },
        true
      );

      return result;
    } catch (error: any) {
      console.error('Cancel appointment error:', error);
      return {
        success: false,
        error: error.message || 'Failed to cancel appointment',
      };
    }
  }

  /**
   * Mark appointment as completed
   */
  static async completeAppointment(
    appointmentId: string
  ): Promise<ApiResponse<Appointment>> {
    try {
      const result = await ApiService.put<Appointment>(
        `/appointments/${appointmentId}`,
        { status: 'completed' },
        true
      );

      return result;
    } catch (error: any) {
      console.error('Complete appointment error:', error);
      return {
        success: false,
        error: error.message || 'Failed to complete appointment',
      };
    }
  }

  /**
   * Delete an appointment
   */
  static async deleteAppointment(
    appointmentId: string
  ): Promise<ApiResponse<void>> {
    try {
      const result = await ApiService.delete<void>(
        `/appointments/${appointmentId}`,
        true
      );

      return result;
    } catch (error: any) {
      console.error('Delete appointment error:', error);
      return {
        success: false,
        error: error.message || 'Failed to delete appointment',
      };
    }
  }

  /**
   * Get appointments for today
   */
  static async getTodayAppointments(
    teacherId?: string
  ): Promise<ApiResponse<Appointment[]>> {
    const today = new Date().toISOString().split('T')[0];

    if (teacherId) {
      return this.getTeacherAppointments(teacherId, today, today);
    }

    return this.getAllAppointments({
      startDate: today,
      endDate: today,
    });
  }

  /**
   * Get upcoming appointments (next 7 days)
   */
  static async getUpcomingAppointments(
    teacherId?: string
  ): Promise<ApiResponse<Appointment[]>> {
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    const startDate = today.toISOString().split('T')[0];
    const endDate = nextWeek.toISOString().split('T')[0];

    if (teacherId) {
      return this.getTeacherAppointments(teacherId, startDate, endDate);
    }

    return this.getAllAppointments({
      startDate,
      endDate,
    });
  }
}
