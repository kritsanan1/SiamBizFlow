import { useQuery } from "@tanstack/react-query";
import type { DashboardStats } from "@/types";

export function useStats() {
  return useQuery<DashboardStats>({
    queryKey: ["/api/stats"],
    refetchInterval: 30000, // Refetch every 30 seconds for real-time stats
    staleTime: 15000, // Consider data stale after 15 seconds
  });
}

export function useRealtimeStats() {
  const { data, isLoading, error } = useStats();

  // Calculate derived metrics
  const metrics = data ? {
    ...data,
    // Calculate engagement rate
    engagementRate: data.newComments > 0 ? 
      ((data.newComments / (data.followers || 1)) * 100).toFixed(2) : "0.00",
    
    // Calculate posts per day average (assuming 30 days)
    avgPostsPerDay: (data.todayPosts / 1).toFixed(1),
    
    // Calculate revenue per follower
    revenuePerFollower: data.followers > 0 ? 
      (data.todaySales / data.followers).toFixed(2) : "0.00",
    
    // Growth indicators
    isGrowing: {
      posts: data.todayPosts > 0,
      comments: data.newComments > 0,
      sales: data.todaySales > 0,
      followers: true // Assuming always growing
    }
  } : null;

  return {
    stats: data,
    metrics,
    isLoading,
    error
  };
}

// Hook for specific stat tracking
export function useStatTracker(statType: keyof DashboardStats) {
  const { data } = useStats();
  
  return {
    value: data?.[statType] || 0,
    isPositive: (data?.[statType] || 0) > 0,
    formatted: formatStat(statType, data?.[statType] || 0)
  };
}

function formatStat(type: keyof DashboardStats, value: number): string {
  switch (type) {
    case 'todaySales':
      return `฿${value.toLocaleString()}`;
    case 'followers':
      return value.toLocaleString();
    case 'todayPosts':
    case 'newComments':
      return value.toString();
    default:
      return value.toString();
  }
}

// Hook for goal tracking
export function useGoalProgress() {
  const { data } = useStats();
  
  // Define daily goals (these could come from user settings)
  const goals = {
    todayPosts: 10,
    newComments: 20,
    todaySales: 10000,
    followers: 3000
  };

  if (!data) {
    return { goals, progress: null, isLoading: true };
  }

  const progress = {
    todayPosts: {
      current: data.todayPosts,
      target: goals.todayPosts,
      percentage: Math.min((data.todayPosts / goals.todayPosts) * 100, 100),
      achieved: data.todayPosts >= goals.todayPosts
    },
    newComments: {
      current: data.newComments,
      target: goals.newComments,
      percentage: Math.min((data.newComments / goals.newComments) * 100, 100),
      achieved: data.newComments >= goals.newComments
    },
    todaySales: {
      current: data.todaySales,
      target: goals.todaySales,
      percentage: Math.min((data.todaySales / goals.todaySales) * 100, 100),
      achieved: data.todaySales >= goals.todaySales
    },
    followers: {
      current: data.followers,
      target: goals.followers,
      percentage: Math.min((data.followers / goals.followers) * 100, 100),
      achieved: data.followers >= goals.followers
    }
  };

  return {
    goals,
    progress,
    isLoading: false,
    overallProgress: Object.values(progress).reduce((acc, curr) => acc + curr.percentage, 0) / 4
  };
}
