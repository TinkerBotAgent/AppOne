// iOS Platform Configuration
// For future React Native development

module.exports = {
  platform: 'ios',
  baseUrl: 'https://tinkerbotagency.com/app/P1',
  apiUrl: 'https://tinkerbotagency.com/app/P1/api',
  
  // iOS-specific features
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
    deepLinking: true,
    applePay: false, // Can be enabled for premium features
    siriIntegration: false // Can be enabled for voice commands
  },
  
  // iOS-specific settings
  ios: {
    deploymentTarget: '12.0',
    bundleIdentifier: 'com.tinkerbot.selfcare',
    appName: 'SelfCare Creatures',
    version: '1.0.0',
    buildNumber: '1'
  },
  
  // Performance settings
  performance: {
    imageOptimization: true,
    lazyLoading: true,
    codeSplitting: true,
    compression: true,
    caching: true,
    nativeOptimizations: true,
    metalPerformance: true
  }
};
