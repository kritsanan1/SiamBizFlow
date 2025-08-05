// Lighthouse Performance Monitoring Utilities
export interface LighthouseMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
}

export interface PerformanceData {
  url: string;
  timestamp: string;
  metrics: LighthouseMetrics;
  deviceType: 'mobile' | 'desktop';
  connectionType: string;
  userAgent: string;
}

// Web Vitals measurement functions
export const measureWebVitals = (): Promise<Partial<LighthouseMetrics>> => {
  return new Promise((resolve) => {
    const metrics: Partial<LighthouseMetrics> = {};

    // Measure First Contentful Paint
    const fcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const fcpEntry = entries.find(entry => entry.name === 'first-contentful-paint');
      if (fcpEntry) {
        metrics.fcp = fcpEntry.startTime;
      }
    });
    fcpObserver.observe({ entryTypes: ['paint'] });

    // Measure Largest Contentful Paint
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      metrics.lcp = lastEntry.startTime;
    });
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

    // Measure First Input Delay
    const fidObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry: any) => {
        metrics.fid = entry.processingStart - entry.startTime;
      });
    });
    fidObserver.observe({ entryTypes: ['first-input'] });

    // Measure Cumulative Layout Shift
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry: any) => {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      });
      metrics.cls = clsValue;
    });
    clsObserver.observe({ entryTypes: ['layout-shift'] });

    // Measure Time to First Byte
    const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigationEntry) {
      metrics.ttfb = navigationEntry.responseStart - navigationEntry.requestStart;
    }

    // Resolve after a short delay to collect metrics
    setTimeout(() => {
      resolve(metrics);
    }, 3000);
  });
};

// Device and connection detection
export const getDeviceInfo = () => {
  const userAgent = navigator.userAgent;
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
  
  // @ts-ignore - navigator.connection is experimental
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const connectionType = connection ? connection.effectiveType || 'unknown' : 'unknown';

  return {
    deviceType: isMobile ? 'mobile' as const : 'desktop' as const,
    connectionType,
    userAgent,
    screenWidth: window.screen.width,
    screenHeight: window.screen.height,
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight
  };
};

// Performance monitoring function
export const monitorPerformance = async (): Promise<PerformanceData> => {
  const metrics = await measureWebVitals();
  const deviceInfo = getDeviceInfo();

  return {
    url: window.location.href,
    timestamp: new Date().toISOString(),
    metrics: metrics as LighthouseMetrics,
    deviceType: deviceInfo.deviceType,
    connectionType: deviceInfo.connectionType,
    userAgent: deviceInfo.userAgent
  };
};

// Performance scoring based on Lighthouse thresholds
export const scorePerformance = (metrics: Partial<LighthouseMetrics>) => {
  const scores = {
    fcp: metrics.fcp ? (metrics.fcp <= 1800 ? 100 : metrics.fcp <= 3000 ? 50 : 0) : 0,
    lcp: metrics.lcp ? (metrics.lcp <= 2500 ? 100 : metrics.lcp <= 4000 ? 50 : 0) : 0,
    fid: metrics.fid ? (metrics.fid <= 100 ? 100 : metrics.fid <= 300 ? 50 : 0) : 0,
    cls: metrics.cls ? (metrics.cls <= 0.1 ? 100 : metrics.cls <= 0.25 ? 50 : 0) : 0,
    ttfb: metrics.ttfb ? (metrics.ttfb <= 800 ? 100 : metrics.ttfb <= 1800 ? 50 : 0) : 0
  };

  const overallScore = Object.values(scores).reduce((sum, score) => sum + score, 0) / Object.keys(scores).length;

  return {
    individual: scores,
    overall: Math.round(overallScore),
    grade: overallScore >= 90 ? 'A' : overallScore >= 75 ? 'B' : overallScore >= 50 ? 'C' : 'D'
  };
};

// Automatic performance monitoring
export const startPerformanceMonitoring = (callback?: (data: PerformanceData) => void) => {
  // Monitor on page load
  window.addEventListener('load', async () => {
    const performanceData = await monitorPerformance();
    if (callback) {
      callback(performanceData);
    }
  });

  // Monitor on visibility change (when user returns to tab)
  document.addEventListener('visibilitychange', async () => {
    if (!document.hidden) {
      const performanceData = await monitorPerformance();
      if (callback) {
        callback(performanceData);
      }
    }
  });
};