import { Amplify } from 'aws-amplify';
import { getEnvironmentConfig, logEnvironmentInfo } from './environments';

// Get environment-specific configuration
const envConfig = getEnvironmentConfig();

// AWS Amplify configuration using environment settings
const amplifyConfig = {
  Auth: {
    Cognito: {
      userPoolId: envConfig.userPoolId,
      userPoolClientId: envConfig.userPoolClientId,
      region: envConfig.region,
      signUpVerificationMethod: 'code' as const,
      loginWith: {
        email: true,
        username: false,
      },
      userAttributes: {
        email: {
          required: true,
        },
        name: {
          required: true,
        },
      },
    },
  },
  API: {
    REST: {
      BearAPI: {
        endpoint: envConfig.apiEndpoint,
        region: envConfig.region,
      },
    },
  },
};

export const configureAmplify = () => {
  try {
    console.log('🔧 Configuring Amplify with:', {
      userPoolId: envConfig.userPoolId,
      userPoolClientId: envConfig.userPoolClientId,
      region: envConfig.region,
      apiEndpoint: envConfig.apiEndpoint,
    });
    
    Amplify.configure(amplifyConfig);
    console.log('✅ AWS Amplify configured successfully');
    logEnvironmentInfo();
  } catch (error) {
    console.error('❌ Failed to configure AWS Amplify:', error);
  }
};

// Export environment config for use in other parts of the app
export { envConfig as AWS_CONFIG };
export default amplifyConfig;
