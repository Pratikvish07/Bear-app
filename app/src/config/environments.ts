import Constants from 'expo-constants';

/**
 * Environment-specific configurations
 * Switch between dev, staging, and production
 */

export type Environment = 'dev' | 'staging' | 'prod';

export interface EnvironmentConfig {
  name: string;
  apiEndpoint: string;
  region: string;
  userPoolId: string;
  userPoolClientId: string;
  debug: boolean;
}

/**
 * Get current environment from Expo config
 */
export const getCurrentEnvironment = (): Environment => {
  const env = Constants.expoConfig?.extra?.env as Environment;
  
  if (env && ['dev', 'staging', 'prod'].includes(env)) {
    return env;
  }
  
  // Default to dev
  return 'dev';
};

/**
 * Get configuration for current environment from Expo config
 */
export const getEnvironmentConfig = (): EnvironmentConfig => {
  const currentEnv = getCurrentEnvironment();
  const extra = Constants.expoConfig?.extra;
  
  // Hard-coded fallback values for development
  const DEV_FALLBACK = {
    apiEndpoint: 'https://1fjuucdu76.execute-api.us-west-2.amazonaws.com',
    region: 'us-west-2',
    userPoolId: 'us-west-2_ilWAep9Ry',
    userPoolClientId: '7aohtbb0vde7lif99etssj8014',
  };
  
  // Build config from Expo Constants with fallbacks
  const config: EnvironmentConfig = {
    name: currentEnv === 'prod' ? 'Production' : currentEnv === 'staging' ? 'Staging' : 'Development',
    apiEndpoint: extra?.apiEndpoint || DEV_FALLBACK.apiEndpoint,
    region: extra?.region || DEV_FALLBACK.region,
    userPoolId: extra?.userPoolId || DEV_FALLBACK.userPoolId,
    userPoolClientId: extra?.userPoolClientId || DEV_FALLBACK.userPoolClientId,
    debug: currentEnv !== 'prod',
  };
  
  console.log('📋 Environment config loaded:', {
    source: extra ? 'Expo Config' : 'Fallback',
    ...config,
  });
  
  return config;
};

/**
 * Check if running in development mode
 */
export const isDevelopment = (): boolean => {
  return getCurrentEnvironment() === 'dev';
};

/**
 * Check if running in production mode
 */
export const isProduction = (): boolean => {
  return getCurrentEnvironment() === 'prod';
};

/**
 * Log environment info (only in debug mode)
 */
export const logEnvironmentInfo = (): void => {
  const config = getEnvironmentConfig();
  
  if (config.debug) {
    console.log('=================================');
    console.log(`🌍 Environment: ${config.name}`);
    console.log(`🌐 API Endpoint: ${config.apiEndpoint}`);
    console.log(`📍 Region: ${config.region}`);
    console.log(`🔐 User Pool: ${config.userPoolId}`);
    console.log(`📱 Client ID: ${config.userPoolClientId}`);
    console.log('=================================');
  }
};

export default { getCurrentEnvironment, getEnvironmentConfig, isDevelopment, isProduction, logEnvironmentInfo };
