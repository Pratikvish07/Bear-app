import { Platform } from 'react-native';
import type { Appointment, ApiResponse } from '../types';

// Only import Google Sign-In on web platform
let GoogleSignin: any = null;
let statusCodes: any = null;

if (Platform.OS === 'web') {
  try {
    const googleSigninModule = require('@react-native-google-signin/google-signin');
    GoogleSignin = googleSigninModule.GoogleSignin;
    statusCodes = googleSigninModule.statusCodes;
  } catch (error) {
    console.warn('Google Sign-In not available on this platform');
  }
}

/**
 * Service for Google Calendar integration
 * Handles authentication and syncing appointments to Google Calendar
 */
export class GoogleCalendarService {
  private static SCOPES = [
    'https://www.googleapis.com/auth/calendar',
    'https://www.googleapis.com/auth/calendar.events',
  ];

  // TODO: Replace with your actual Web Client ID from Google Cloud Console
  private static WEB_CLIENT_ID =
    'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';

  /**
   * Configure Google Sign-In
   * Call this before using any Google Calendar features
   */
  static configure() {
    if (!GoogleSignin) {
      console.warn('Google Sign-In not available on this platform');
      return;
    }

    try {
      GoogleSignin.configure({
        scopes: this.SCOPES,
        webClientId: this.WEB_CLIENT_ID,
        offlineAccess: true,
        forceCodeForRefreshToken: true,
      });
    } catch (error) {
      console.error('Failed to configure Google Sign-In:', error);
    }
  }

  /**
   * Sign in to Google and get access token
   */
  static async signIn(): Promise<ApiResponse<string>> {
    if (!GoogleSignin) {
      return {
        success: false,
        error: 'Google Sign-In is only available on web platform',
      };
    }

    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      const tokens = await GoogleSignin.getTokens();

      return {
        success: true,
        data: tokens.accessToken,
      };
    } catch (error: any) {
      console.error('Google Sign-In error:', error);

      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        return {
          success: false,
          error: 'Sign in was cancelled',
        };
      } else if (error.code === statusCodes.IN_PROGRESS) {
        return {
          success: false,
          error: 'Sign in is already in progress',
        };
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        return {
          success: false,
          error: 'Play services not available',
        };
      }

      return {
        success: false,
        error: error.message || 'Failed to sign in to Google',
      };
    }
  }

  /**
   * Check if user is already signed in
   */
  static async isSignedIn(): Promise<boolean> {
    try {
      return await GoogleSignin.isSignedIn();
    } catch (error) {
      console.error('Failed to check sign-in status:', error);
      return false;
    }
  }

  /**
   * Get current user info
   */
  static async getCurrentUser(): Promise<any | null> {
    try {
      const userInfo = await GoogleSignin.signInSilently();
      return userInfo;
    } catch (error) {
      console.error('Failed to get current user:', error);
      return null;
    }
  }

  /**
   * Get access token for API calls
   */
  static async getAccessToken(): Promise<string | null> {
    try {
      const tokens = await GoogleSignin.getTokens();
      return tokens.accessToken;
    } catch (error) {
      console.error('Failed to get access token:', error);
      return null;
    }
  }

  /**
   * Create a single event in Google Calendar
   */
  static async createEvent(
    appointment: Appointment
  ): Promise<ApiResponse<any>> {
    try {
      const accessToken = await this.getAccessToken();
      if (!accessToken) {
        return { success: false, error: 'Not authenticated with Google' };
      }

      // Format date and time for Google Calendar
      const startDateTime = `${appointment.date}T${appointment.startTime}:00`;
      const endDateTime = `${appointment.date}T${appointment.endTime}:00`;

      const event = {
        summary: `${appointment.classType} Class - ${appointment.schoolName}`,
        description: appointment.notes
          ? `Notes: ${appointment.notes}\n\nTeacher: ${appointment.teacherName}\nStatus: ${appointment.status}`
          : `Teacher: ${appointment.teacherName}\nStatus: ${appointment.status}`,
        location: appointment.schoolName,
        start: {
          dateTime: startDateTime,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        },
        end: {
          dateTime: endDateTime,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        },
        colorId: this.getEventColorId(appointment.classType),
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'popup', minutes: 30 },
            { method: 'email', minutes: 1440 }, // 24 hours before
          ],
        },
        // Add custom metadata
        extendedProperties: {
          private: {
            appointmentId: appointment.id,
            classType: appointment.classType,
            status: appointment.status,
          },
        },
      };

      const response = await fetch(
        'https://www.googleapis.com/calendar/v3/calendars/primary/events',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(event),
        }
      );

      if (response.ok) {
        const data = await response.json();
        return { success: true, data };
      } else {
        const errorData = await response.json();
        console.error('Google Calendar API error:', errorData);
        return {
          success: false,
          error: errorData.error?.message || 'Failed to create calendar event',
        };
      }
    } catch (error: any) {
      console.error('Create event error:', error);
      return {
        success: false,
        error: error.message || 'Failed to create calendar event',
      };
    }
  }

  /**
   * Sync multiple appointments to Google Calendar
   */
  static async syncAppointments(
    appointments: Appointment[]
  ): Promise<ApiResponse<void>> {
    try {
      if (appointments.length === 0) {
        return { success: true };
      }

      // Filter out cancelled appointments
      const activeAppointments = appointments.filter(
        (apt) => apt.status !== 'cancelled'
      );

      // Create events in batches to avoid rate limiting
      const batchSize = 5;
      const results: ApiResponse<any>[] = [];

      for (let i = 0; i < activeAppointments.length; i += batchSize) {
        const batch = activeAppointments.slice(i, i + batchSize);
        const batchResults = await Promise.all(
          batch.map((apt) => this.createEvent(apt))
        );
        results.push(...batchResults);

        // Small delay between batches to avoid rate limiting
        if (i + batchSize < activeAppointments.length) {
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      }

      const failed = results.filter((r) => !r.success);
      if (failed.length > 0) {
        return {
          success: false,
          error: `Failed to sync ${failed.length} out of ${activeAppointments.length} appointments`,
        };
      }

      return { success: true };
    } catch (error: any) {
      console.error('Sync appointments error:', error);
      return {
        success: false,
        error: error.message || 'Failed to sync appointments',
      };
    }
  }

  /**
   * Get list of events from Google Calendar
   */
  static async getEvents(
    startDate: string,
    endDate: string
  ): Promise<ApiResponse<any[]>> {
    try {
      const accessToken = await this.getAccessToken();
      if (!accessToken) {
        return { success: false, error: 'Not authenticated with Google' };
      }

      const timeMin = `${startDate}T00:00:00Z`;
      const timeMax = `${endDate}T23:59:59Z`;

      const response = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${timeMin}&timeMax=${timeMax}&singleEvents=true&orderBy=startTime`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        return { success: true, data: data.items || [] };
      } else {
        const errorData = await response.json();
        return {
          success: false,
          error: errorData.error?.message || 'Failed to fetch events',
        };
      }
    } catch (error: any) {
      console.error('Get events error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch events',
      };
    }
  }

  /**
   * Delete an event from Google Calendar
   */
  static async deleteEvent(eventId: string): Promise<ApiResponse<void>> {
    try {
      const accessToken = await this.getAccessToken();
      if (!accessToken) {
        return { success: false, error: 'Not authenticated with Google' };
      }

      const response = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/primary/events/${eventId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (response.ok || response.status === 204) {
        return { success: true };
      } else {
        const errorData = await response.json();
        return {
          success: false,
          error: errorData.error?.message || 'Failed to delete event',
        };
      }
    } catch (error: any) {
      console.error('Delete event error:', error);
      return {
        success: false,
        error: error.message || 'Failed to delete event',
      };
    }
  }

  /**
   * Sign out from Google
   */
  static async signOut(): Promise<ApiResponse<void>> {
    try {
      await GoogleSignin.signOut();
      return { success: true };
    } catch (error: any) {
      console.error('Sign out error:', error);
      return {
        success: false,
        error: error.message || 'Failed to sign out',
      };
    }
  }

  /**
   * Revoke access (disconnect account)
   */
  static async revokeAccess(): Promise<ApiResponse<void>> {
    try {
      await GoogleSignin.revokeAccess();
      return { success: true };
    } catch (error: any) {
      console.error('Revoke access error:', error);
      return {
        success: false,
        error: error.message || 'Failed to revoke access',
      };
    }
  }

  /**
   * Get color ID for event based on class type
   * Google Calendar color IDs: 1-11
   */
  private static getEventColorId(classType: string): string {
    const colorMap: Record<string, string> = {
      Music: '9', // Purple
      'Visual Arts': '11', // Red
      'Dance + Movement': '4', // Pink
      'Media Arts': '1', // Blue
      'Wellness + SEL': '10', // Green
      Tutoring: '7', // Cyan
      Animation: '6', // Orange
      Drama: '11', // Red
      STEM: '7', // Cyan
      'Fashion Design': '8', // Gray
      Cooking: '6', // Orange
      Sports: '10', // Green
      Shooting: '8', // Gray
      Archery: '5', // Yellow
    };
    return colorMap[classType] || '1'; // Default to blue
  }
}
