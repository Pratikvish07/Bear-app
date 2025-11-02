import { fetchAuthSession } from 'aws-amplify/auth';
import { AWS_CONFIG } from '../config/amplify';

/**
 * API Service for making authenticated requests to backend
 */
export class ApiService {
  private static baseUrl = AWS_CONFIG.apiEndpoint;

  /**
   * Get authentication headers with JWT token
   */
  private static async getAuthHeaders(): Promise<HeadersInit> {
    try {
      const session = await fetchAuthSession();
      const token = session.tokens?.idToken?.toString();
      
      return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
      };
    } catch (error) {
      return {
        'Content-Type': 'application/json',
      };
    }
  }

  /**
   * Make a POST request to the API
   */
  static async post<T = any>(
    endpoint: string,
    data: any,
    requiresAuth: boolean = false
  ): Promise<{ success: boolean; data?: T; error?: string }> {
    try {
      const headers = requiresAuth 
        ? await this.getAuthHeaders()
        : { 'Content-Type': 'application/json' };

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: responseData.message || `HTTP ${response.status}: ${response.statusText}`,
        };
      }

      return {
        success: true,
        data: responseData,
      };
    } catch (error: any) {
      console.error('API POST error:', error);
      return {
        success: false,
        error: error.message || 'Network request failed',
      };
    }
  }

  /**
   * Make a GET request to the API
   */
  static async get<T = any>(
    endpoint: string,
    requiresAuth: boolean = true
  ): Promise<{ success: boolean; data?: T; error?: string }> {
    try {
      const headers = requiresAuth 
        ? await this.getAuthHeaders()
        : { 'Content-Type': 'application/json' };

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'GET',
        headers,
      });

      const responseData = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: responseData.message || `HTTP ${response.status}: ${response.statusText}`,
        };
      }

      return {
        success: true,
        data: responseData,
      };
    } catch (error: any) {
      console.error('API GET error:', error);
      return {
        success: false,
        error: error.message || 'Network request failed',
      };
    }
  }

  /**
   * Make a PUT request to the API
   */
  static async put<T = any>(
    endpoint: string,
    data: any,
    requiresAuth: boolean = true
  ): Promise<{ success: boolean; data?: T; error?: string }> {
    try {
      const headers = requiresAuth 
        ? await this.getAuthHeaders()
        : { 'Content-Type': 'application/json' };

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: responseData.message || `HTTP ${response.status}: ${response.statusText}`,
        };
      }

      return {
        success: true,
        data: responseData,
      };
    } catch (error: any) {
      console.error('API PUT error:', error);
      return {
        success: false,
        error: error.message || 'Network request failed',
      };
    }
  }

  /**
   * Make a DELETE request to the API
   */
  static async delete<T = any>(
    endpoint: string,
    requiresAuth: boolean = true
  ): Promise<{ success: boolean; data?: T; error?: string }> {
    try {
      const headers = requiresAuth 
        ? await this.getAuthHeaders()
        : { 'Content-Type': 'application/json' };

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'DELETE',
        headers,
      });

      const responseData = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: responseData.message || `HTTP ${response.status}: ${response.statusText}`,
        };
      }

      return {
        success: true,
        data: responseData,
      };
    } catch (error: any) {
      console.error('API DELETE error:', error);
      return {
        success: false,
        error: error.message || 'Network request failed',
      };
    }
  }
}
