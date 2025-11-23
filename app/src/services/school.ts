import { ApiService } from './api';
import type { School, ApiResponse } from '../types';
import { USE_MOCK_DATA } from '../config/useMockData';
import { MOCK_SCHOOLS, simulateDelay } from './mockData';

/**
 * Service for managing schools
 */
export class SchoolService {
  /**
   * Get all schools
   */
  static async getAllSchools(): Promise<ApiResponse<School[]>> {
    // Use mock data for UI testing
    if (USE_MOCK_DATA) {
      await simulateDelay();
      return {
        success: true,
        data: MOCK_SCHOOLS,
      };
    }

    try {
      const result = await ApiService.get<School[]>('/schools', true);
      return result;
    } catch (error: any) {
      console.error('Get schools error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch schools',
      };
    }
  }

  /**
   * Get a single school by ID
   */
  static async getSchoolById(schoolId: string): Promise<ApiResponse<School>> {
    try {
      const result = await ApiService.get<School>(`/schools/${schoolId}`, true);
      return result;
    } catch (error: any) {
      console.error('Get school error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch school',
      };
    }
  }

  /**
   * Create a new school
   */
  static async createSchool(
    data: Omit<School, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<ApiResponse<School>> {
    try {
      const result = await ApiService.post<School>('/schools', data, true);
      return result;
    } catch (error: any) {
      console.error('Create school error:', error);
      return {
        success: false,
        error: error.message || 'Failed to create school',
      };
    }
  }

  /**
   * Update a school
   */
  static async updateSchool(
    schoolId: string,
    data: Partial<Omit<School, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<ApiResponse<School>> {
    try {
      const result = await ApiService.put<School>(
        `/schools/${schoolId}`,
        data,
        true
      );
      return result;
    } catch (error: any) {
      console.error('Update school error:', error);
      return {
        success: false,
        error: error.message || 'Failed to update school',
      };
    }
  }

  /**
   * Delete a school
   */
  static async deleteSchool(schoolId: string): Promise<ApiResponse<void>> {
    try {
      const result = await ApiService.delete<void>(
        `/schools/${schoolId}`,
        true
      );
      return result;
    } catch (error: any) {
      console.error('Delete school error:', error);
      return {
        success: false,
        error: error.message || 'Failed to delete school',
      };
    }
  }

  /**
   * Search schools by name
   */
  static async searchSchools(query: string): Promise<ApiResponse<School[]>> {
    try {
      const result = await ApiService.get<School[]>(
        `/schools/search?q=${encodeURIComponent(query)}`,
        true
      );
      return result;
    } catch (error: any) {
      console.error('Search schools error:', error);
      return {
        success: false,
        error: error.message || 'Failed to search schools',
      };
    }
  }
}
