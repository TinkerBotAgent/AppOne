// Web Platform Configuration
// For deployment to tinkerbotagency.com/app/P1

module.exports = {
  platform: 'web',
  baseUrl: 'https://tinkerbotagency.com/app/P1',
  apiUrl: 'https://tinkerbotagency.com/app/P1/api',
  
  // Web-specific features
  features: {
    pwa: true,
    serviceWorker: true,
    pushNotifications: true,
    offlineSupport: true,
    realTimeUpdates: true,
    socialSharing: true,
    fileUpload: true,
    cameraAccess: false, // Web doesn't need camera for pet images
    locationAccess: false,
    biometricAuth: false
  },
  
  // Performance settings
  performance: {
    imageOptimization: true,
    lazyLoading: true,
    codeSplitting: true,
    compression: true,
    caching: true
  },
  
  // Analytics
  analytics: {
    googleAnalytics: false, // Can be enabled later
    customAnalytics: true,
    errorTracking: true,
    performanceMonitoring: true
  }
};
