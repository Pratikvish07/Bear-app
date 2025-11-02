// app.config.js - Dynamic Expo configuration with environment support
const IS_DEV = process.env.APP_VARIANT === 'development';
const IS_STAGING = process.env.APP_VARIANT === 'staging';
const IS_PROD = process.env.APP_VARIANT === 'production';

// Determine environment
const ENV = IS_PROD ? 'prod' : IS_STAGING ? 'staging' : 'dev';

// Environment-specific configurations
const environments = {
  dev: {
    name: 'Bear App (Dev)',
    bundleIdentifier: 'com.bear.app.dev',
    package: 'com.bear.app.dev',
    apiEndpoint: 'https://1fjuucdu76.execute-api.us-west-2.amazonaws.com',
    region: 'us-west-2',
    userPoolId: 'us-west-2_ilWAep9Ry',
    userPoolClientId: '7aohtbb0vde7lif99etssj8014',
  },
  staging: {
    name: 'Bear App (Staging)',
    bundleIdentifier: 'com.bear.app.staging',
    package: 'com.bear.app.staging',
    apiEndpoint: 'https://staging-api.bear-app.com',
    region: 'us-west-2',
    userPoolId: 'us-west-2_STAGING_POOL',
    userPoolClientId: 'staging-client-id',
  },
  prod: {
    name: 'Bear App',
    bundleIdentifier: 'com.bear.app',
    package: 'com.bear.app',
    apiEndpoint: 'https://api.bear-app.com',
    region: 'us-west-2',
    userPoolId: 'us-west-2_PROD_POOL',
    userPoolClientId: 'prod-client-id',
  },
};

const currentEnv = environments[ENV];

export default {
  expo: {
    name: currentEnv.name,
    slug: 'bear-app',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'automatic',
    newArchEnabled: true,
    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#ffffff',
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTablet: true,
      bundleIdentifier: currentEnv.bundleIdentifier,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#ffffff',
      },
      package: currentEnv.package,
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: {
      favicon: './assets/favicon.png',
      bundler: 'metro',
    },
    plugins: ['expo-secure-store'],
    scheme: 'bearapp',
    extra: {
      router: {
        origin: false,
      },
      eas: {
        projectId: '8113da9a-d09f-4c52-885b-6d9a2b0bf656',
      },
      // Environment configuration accessible via Constants.expoConfig.extra
      env: ENV,
      apiEndpoint: currentEnv.apiEndpoint,
      region: currentEnv.region,
      userPoolId: currentEnv.userPoolId,
      userPoolClientId: currentEnv.userPoolClientId,
    },
    owner: 'ved1590',
  },
};
