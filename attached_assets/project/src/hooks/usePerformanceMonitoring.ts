import { useEffect, useState } from 'react';
import { monitorPerformance, scorePerformance, PerformanceData, LighthouseMetrics } from '../utils/lighthouse';
import { supabase } from '../lib/supabase';

interface PerformanceScore {
  individual: Record<string, number>;
  overall: number;
  grade: string;
}

export const usePerformanceMonitoring = () => {
  const [performanceData, setPerformanceData] = useState<PerformanceData | null>(null);
  const [performanceScore, setPerformanceScore] = useState<PerformanceScore | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const trackPerformance = async () => {
      try {
        setIsLoading(true);
        
        // Wait for page to fully load
        if (document.readyState !== 'complete') {
          await new Promise(resolve => {
            window.addEventListener('load', resolve, { once: true });
          });
        }

        // Additional delay to ensure all metrics are captured
        await new Promise(resolve => setTimeout(resolve, 2000));

        const data = await monitorPerformance();
        const score = scorePerformance(data.metrics);

        setPerformanceData(data);
        setPerformanceScore(score);

        // Track performance data to Supabase
        await trackPerformanceToSupabase(data, score);

      } catch (error) {
        console.error('Performance monitoring error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    trackPerformance();

    // Monitor performance on visibility change
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        trackPerformance();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const trackPerformanceToSupabase = async (data: PerformanceData, score: PerformanceScore) => {
    try {
      const { error } = await supabase
        .from('performance_metrics')
        .insert([
          {
            url: data.url,
            timestamp: data.timestamp,
            device_type: data.deviceType,
            connection_type: data.connectionType,
            user_agent: data.userAgent,
            fcp: data.metrics.fcp || null,
            lcp: data.metrics.lcp || null,
            fid: data.metrics.fid || null,
            cls: data.metrics.cls || null,
            ttfb: data.metrics.ttfb || null,
            overall_score: score.overall,
            performance_grade: score.grade,
            viewport_width: window.innerWidth,
            viewport_height: window.innerHeight
          }
        ]);

      if (error) {
        console.error('Failed to track performance metrics:', error);
      }
    } catch (err) {
      console.error('Performance tracking error:', err);
    }
  };

  return {
    performanceData,
    performanceScore,
    isLoading,
    isGoodPerformance: performanceScore ? performanceScore.overall >= 75 : false,
    needsImprovement: performanceScore ? performanceScore.overall < 50 : false
  };
};