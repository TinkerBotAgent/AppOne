// Android Platform Configuration
// For future React Native development

module.exports = {
  platform: 'android',
  baseUrl: 'https://tinkerbotagency.com/app/P1',
  apiUrl: 'https://tinkerbotagency.com/app/P1/api',
  
  // Android-specific features
  features: {
    pwa: false,
    serviceWorker: false,
    pushNotifications: true,
    offlineSupport: true,
    realTimeUpdates: true,
    socialSharing: true,
    fileUpload: true,
    cameraAccess: true, // Mobile can use camera for pet photos
    locationAccess: true,
    biometricAuth: true,
    hapticFeedback: true,
    deepLinking: true
  },
  
  // Android-specific settings
  android: {
    minSdkVersion: 21,
    targetSdkVersion: 34,
    packageName: 'com.tinkerbot.selfcare',
    appName: 'SelfCare Creatures',
    versionCode: 1,
    versionName: '1.0.0'
  },
  
  // Performance settings
  performance: {
    imageOptimization: true,
    lazyLoading: true,
    codeSplitting: true,
    compression: true,
    caching: true,
    nativeOptimizations: true
  }
};
