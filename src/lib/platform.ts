// Platform Detection and Configuration
// Cross-platform support for web, Android, and iOS

export type Platform = 'web' | 'android' | 'ios';

export interface PlatformConfig {
  platform: Platform;
  baseUrl: string;
  apiUrl: string;
  features: {
    pwa: boolean;
    serviceWorker: boolean;
    pushNotifications: boolean;
    offlineSupport: boolean;
    realTimeUpdates: boolean;
    socialSharing: boolean;
    fileUpload: boolean;
    cameraAccess: boolean;
    locationAccess: boolean;
    biometricAuth: boolean;
    hapticFeedback: boolean;
    deepLinking: boolean;
  };
  performance: {
    imageOptimization: boolean;
    lazyLoading: boolean;
    codeSplitting: boolean;
    compression: boolean;
    caching: boolean;
    nativeOptimizations?: boolean;
  };
}

// Platform detection
export function detectPlatform(): Platform {
  if (typeof window === 'undefined') return 'web';
  
  const userAgent = navigator.userAgent.toLowerCase();
  
  if (/android/.test(userAgent)) return 'android';
  if (/iphone|ipad|ipod/.test(userAgent)) return 'ios';
  
  return 'web';
}

// Get platform configuration
export function getPlatformConfig(): PlatformConfig {
  const platform = detectPlatform();
  
  const baseConfig: PlatformConfig = {
    platform,
    baseUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://tinkerbotagency.com/app/P1',
    apiUrl: process.env.NEXT_PUBLIC_API_URL || 'https://tinkerbotagency.com/app/P1/api',
    features: {
      pwa: platform === 'web',
      serviceWorker: platform === 'web',
      pushNotifications: true,
      offlineSupport: true,
      realTimeUpdates: true,
      socialSharing: true,
      fileUpload: true,
      cameraAccess: platform !== 'web',
      locationAccess: platform !== 'web',
      biometricAuth: platform !== 'web',
      hapticFeedback: platform !== 'web',
      deepLinking: platform !== 'web',
    },
    performance: {
      imageOptimization: true,
      lazyLoading: true,
      codeSplitting: true,
      compression: true,
      caching: true,
      nativeOptimizations: platform !== 'web',
    },
  };
  
  return baseConfig;
}

// Platform-specific API calls
export function getApiUrl(endpoint: string): string {
  const config = getPlatformConfig();
  return `${config.apiUrl}${endpoint}`;
}

// Platform-specific feature checks
export function hasFeature(feature: keyof PlatformConfig['features']): boolean {
  const config = getPlatformConfig();
  return config.features[feature];
}

// Platform-specific optimizations
export function shouldOptimizeForPlatform(): boolean {
  const config = getPlatformConfig();
  return config.performance.nativeOptimizations || false;
}

// Cross-platform storage
export class PlatformStorage {
  static async setItem(key: string, value: any): Promise<void> {
    if (typeof window === 'undefined') return;
    
    try {
      if (hasFeature('pwa')) {
        // Use IndexedDB for PWA
        const db = await this.openDB();
        const transaction = db.transaction(['storage'], 'readwrite');
        const store = transaction.objectStore('storage');
        await store.put({ key, value, timestamp: Date.now() });
      } else {
        // Use localStorage for mobile
        localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (error) {
      console.error('Storage error:', error);
      // Fallback to localStorage
      localStorage.setItem(key, JSON.stringify(value));
    }
  }
  
  static async getItem(key: string): Promise<any> {
    if (typeof window === 'undefined') return null;
    
    try {
      if (hasFeature('pwa')) {
        // Use IndexedDB for PWA
        const db = await this.openDB();
        const transaction = db.transaction(['storage'], 'readonly');
        const store = transaction.objectStore('storage');
        const result = await store.get(key);
        return result ? result.value : null;
      } else {
        // Use localStorage for mobile
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      }
    } catch (error) {
      console.error('Storage error:', error);
      // Fallback to localStorage
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    }
  }
  
  private static async openDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('SelfCareStorage', 1);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
      
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('storage')) {
          db.createObjectStore('storage', { keyPath: 'key' });
        }
      };
    });
  }
}

// Platform-specific notifications
export class PlatformNotifications {
  static async requestPermission(): Promise<boolean> {
    if (!hasFeature('pushNotifications')) return false;
    
    if (detectPlatform() === 'web') {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        return permission === 'granted';
      }
    }
    
    return false;
  }
  
  static async showNotification(title: string, options?: NotificationOptions): Promise<void> {
    if (!hasFeature('pushNotifications')) return;
    
    if (detectPlatform() === 'web' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification(title, options);
      }
    }
  }
}

// Platform-specific haptic feedback
export class PlatformHaptics {
  static async vibrate(pattern?: number | number[]): Promise<void> {
    if (!hasFeature('hapticFeedback')) return;
    
    if (detectPlatform() === 'web' && 'vibrate' in navigator) {
      navigator.vibrate(pattern || 100);
    }
  }
  
  static async impact(style: 'light' | 'medium' | 'heavy' = 'medium'): Promise<void> {
    if (!hasFeature('hapticFeedback')) return;
    
    const patterns = {
      light: [10],
      medium: [20],
      heavy: [30]
    };
    
    await this.vibrate(patterns[style]);
  }
}
