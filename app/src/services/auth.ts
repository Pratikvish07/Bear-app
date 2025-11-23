import {
  signUp,
  confirmSignUp,
  signIn,
  signOut,
  getCurrentUser,
  fetchUserAttributes,
} from 'aws-amplify/auth';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type {
  LoginCredentials,
  RegisterCredentials,
  ConfirmationData,
  User,
} from '../types';
import { USE_MOCK_DATA, MOCK_USER_ROLE } from '../config/useMockData';
import { MOCK_ADMIN, MOCK_TEACHERS } from './mockData';

// Secure storage keys
const STORAGE_KEYS = {
  USER_TOKEN: 'user_token',
  USER_DATA: 'user_data',
} as const;

// Storage helper that works on all platforms
const storage = {
  async setItem(key: string, value: string): Promise<void> {
    if (Platform.OS === 'web') {
      await AsyncStorage.setItem(key, value);
    } else {
      await SecureStore.setItemAsync(key, value);
    }
  },

  async getItem(key: string): Promise<string | null> {
    if (Platform.OS === 'web') {
      return await AsyncStorage.getItem(key);
    } else {
      return await SecureStore.getItemAsync(key);
    }
  },

  async deleteItem(key: string): Promise<void> {
    if (Platform.OS === 'web') {
      await AsyncStorage.removeItem(key);
    } else {
      await SecureStore.deleteItemAsync(key);
    }
  },
};

export class AuthService {
  // Register a new user
  static async register(
    credentials: RegisterCredentials
  ): Promise<{ success: boolean; message?: string }> {
    try {
      const { email, password, name } = credentials;

      const result = await signUp({
        username: email,
        password,
        options: {
          userAttributes: {
            email,
            name,
          },
        },
      });

      return {
        success: true,
        message:
          'Registration successful. Please check your email for confirmation code.',
      };
    } catch (error: any) {
      console.error('Registration error:', error);
      return {
        success: false,
        message: error.message || 'Registration failed. Please try again.',
      };
    }
  }

  // Confirm user registration
  static async confirmRegistration(
    data: ConfirmationData
  ): Promise<{ success: boolean; message?: string }> {
    try {
      const { email, code } = data;

      await confirmSignUp({
        username: email,
        confirmationCode: code,
      });

      return {
        success: true,
        message: 'Email confirmed successfully. You can now sign in.',
      };
    } catch (error: any) {
      console.error('Confirmation error:', error);
      return {
        success: false,
        message:
          error.message ||
          'Confirmation failed. Please check your code and try again.',
      };
    }
  }

  // Sign in user
  static async login(
    credentials: LoginCredentials
  ): Promise<{ success: boolean; user?: User; message?: string }> {
    try {
      const { email, password } = credentials;

      console.log('🔐 Starting login process...');
      console.log('📧 Email:', email);

      // Try to sign out first to clear any existing session
      try {
        console.log('🚪 Attempting to sign out existing session...');
        await signOut();
        console.log('✅ Signed out successfully');
      } catch (signOutError) {
        console.log('ℹ️ No existing session to sign out');
      }

      console.log('🔑 Attempting sign in with USER_PASSWORD_AUTH...');
      const result = await signIn({
        username: email,
        password,
        options: {
          authFlowType: 'USER_PASSWORD_AUTH', // Use USER_PASSWORD_AUTH instead of SRP for React Native compatibility
        },
      });

      console.log('✅ SignIn result:', result);

      if (result.isSignedIn) {
        console.log('👤 Fetching user details...');
        const user = await this.getCurrentUser();
        console.log('👤 User details:', user);

        if (user) {
          console.log('💾 Storing user data...');
          await this.storeUserData(user);
          return {
            success: true,
            user,
            message: 'Login successful',
          };
        }
      }

      return {
        success: false,
        message: 'Login failed. Please check your credentials.',
      };
    } catch (error: any) {
      // Enhanced error logging for debugging
      console.error('=== Login Error Details ===');
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
      console.error('Full error:', JSON.stringify(error, null, 2));
      console.error('Error constructor:', error.constructor?.name);
      console.error('Underlying error:', error.underlyingError);
      console.error('Error cause:', error.cause);

      // Try to extract more details
      if (error.underlyingError) {
        console.error('=== Underlying Error Details ===');
        console.error('Type:', typeof error.underlyingError);
        console.error('Keys:', Object.keys(error.underlyingError));
        console.error('String:', String(error.underlyingError));
        console.error('JSON:', JSON.stringify(error.underlyingError, null, 2));
      }
      console.error('=========================');

      // Handle already authenticated error
      if (error.name === 'UserAlreadyAuthenticatedException') {
        console.log('⚠️ User already authenticated, fetching details...');
        try {
          const user = await this.getCurrentUser();
          if (user) {
            await this.storeUserData(user);
            return {
              success: true,
              user,
              message: 'Already logged in',
            };
          }
        } catch (getUserError) {
          console.error('Failed to get current user:', getUserError);
        }
      }

      // If it's an "Unknown" error, it might be a network/configuration issue
      if (error.name === 'Unknown') {
        return {
          success: false,
          message:
            'Connection error. Please check your internet connection and try again. If the problem persists, the user account may need to be recreated.',
        };
      }

      return {
        success: false,
        message: error.message || 'Login failed. Please try again.',
      };
    }
  }

  // Sign out user
  static async logout(): Promise<{ success: boolean; message?: string }> {
    try {
      await signOut();
      await this.clearUserData();

      return {
        success: true,
        message: 'Logged out successfully',
      };
    } catch (error: any) {
      console.error('Logout error:', error);
      return {
        success: false,
        message: error.message || 'Logout failed',
      };
    }
  }

  // Get current authenticated user
  static async getCurrentUser(): Promise<User | null> {
    // Use mock data for UI testing
    if (USE_MOCK_DATA) {
      if (MOCK_USER_ROLE === 'admin') {
        return MOCK_ADMIN;
      } else if (MOCK_USER_ROLE === 'teacher') {
        return MOCK_TEACHERS[0]; // Return first teacher
      }
      return null;
    }

    try {
      const user = await getCurrentUser();
      const attributes = await fetchUserAttributes();

      return {
        id: user.userId || '',
        email: attributes.email || user.signInDetails?.loginId || '',
        name: attributes.name || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  // Check if user is authenticated
  static async isAuthenticated(): Promise<boolean> {
    try {
      const user = await getCurrentUser();
      return !!user;
    } catch (error) {
      return false;
    }
  }

  // Store user data securely
  private static async storeUserData(user: User): Promise<void> {
    try {
      await storage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
    } catch (error) {
      console.error('Failed to store user data:', error);
    }
  }

  // Get stored user data
  static async getStoredUserData(): Promise<User | null> {
    try {
      const userData = await storage.getItem(STORAGE_KEYS.USER_DATA);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Failed to get stored user data:', error);
      return null;
    }
  }

  // Clear stored user data
  private static async clearUserData(): Promise<void> {
    try {
      await storage.deleteItem(STORAGE_KEYS.USER_DATA);
      await storage.deleteItem(STORAGE_KEYS.USER_TOKEN);
    } catch (error) {
      console.error('Failed to clear user data:', error);
    }
  }
}
