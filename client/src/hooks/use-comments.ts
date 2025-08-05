import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Comment } from "@shared/schema";

export function useComments() {
  return useQuery<Comment[]>({
    queryKey: ["/api/comments"],
    refetchInterval: 15000, // Refetch every 15 seconds for real-time comments
    staleTime: 10000, // Consider data stale after 10 seconds
  });
}

export function useCommentActions() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const replyMutation = useMutation({
    mutationFn: async ({ commentId, reply }: { commentId: string; reply: string }) => {
      const response = await apiRequest("POST", `/api/comments/${commentId}/reply`, { reply });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/comments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "สำเร็จ",
        description: "ตอบกลับคอมเมนต์เรียบร้อยแล้ว",
      });
    },
    onError: (error) => {
      console.error("Reply error:", error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถตอบกลับคอมเมนต์ได้",
        variant: "destructive",
      });
    },
  });

  const markAsReadMutation = useMutation({
    mutationFn: async (commentId: string) => {
      const response = await apiRequest("PATCH", `/api/comments/${commentId}`, { 
        isReplied: true 
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/comments"] });
    },
  });

  return {
    replyToComment: replyMutation.mutate,
    markAsRead: markAsReadMutation.mutate,
    isReplying: replyMutation.isPending,
    isMarkingRead: markAsReadMutation.isPending,
  };
}

export function useCommentFilters() {
  const { data: comments } = useComments();

  const filterComments = (
    searchTerm: string = "",
    platform: string = "all",
    status: string = "all"
  ) => {
    if (!comments) return [];

    return comments.filter(comment => {
      const matchesSearch = comment.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           comment.authorName.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesPlatform = platform === "all" || comment.platform === platform;
      
      const matchesStatus = 
        status === "all" ||
        (status === "unread" && !comment.isReplied) ||
        (status === "replied" && comment.isReplied);

      return matchesSearch && matchesPlatform && matchesStatus;
    });
  };

  const getCommentCounts = () => {
    if (!comments) {
      return {
        total: 0,
        unread: 0,
        replied: 0,
        facebook: 0,
        instagram: 0,
        tiktok: 0,
        twitter: 0,
      };
    }

    return {
      total: comments.length,
      unread: comments.filter(c => !c.isReplied).length,
      replied: comments.filter(c => c.isReplied).length,
      facebook: comments.filter(c => c.platform === "facebook").length,
      instagram: comments.filter(c => c.platform === "instagram").length,
      tiktok: comments.filter(c => c.platform === "tiktok").length,
      twitter: comments.filter(c => c.platform === "twitter").length,
    };
  };

  return {
    filterComments,
    getCommentCounts,
    comments: comments || [],
  };
}

export function useRecentComments(limit: number = 5) {
  const { data: comments, isLoading } = useComments();

  const recentComments = comments
    ?.filter(comment => !comment.isReplied)
    ?.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    ?.slice(0, limit) || [];

  return {
    comments: recentComments,
    isLoading,
    hasUnread: recentComments.length > 0,
  };
}

export function useCommentMetrics() {
  const { data: comments } = useComments();

  if (!comments) {
    return {
      metrics: null,
      isLoading: true,
    };
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

  const todayComments = comments.filter(c => new Date(c.createdAt) >= today);
  const yesterdayComments = comments.filter(c => {
    const date = new Date(c.createdAt);
    return date >= yesterday && date < today;
  });
  const weekComments = comments.filter(c => new Date(c.createdAt) >= weekAgo);

  const avgResponseTime = calculateAverageResponseTime(comments);
  const platformBreakdown = calculatePlatformBreakdown(comments);
  const responseRate = calculateResponseRate(comments);

  return {
    metrics: {
      todayCount: todayComments.length,
      yesterdayCount: yesterdayComments.length,
      weekCount: weekComments.length,
      changeFromYesterday: todayComments.length - yesterdayComments.length,
      avgResponseTime,
      platformBreakdown,
      responseRate,
      totalUnread: comments.filter(c => !c.isReplied).length,
    },
    isLoading: false,
  };
}

function calculateAverageResponseTime(comments: Comment[]): string {
  const repliedComments = comments.filter(c => c.isReplied);
  if (repliedComments.length === 0) return "ไม่มีข้อมูล";

  // Mock calculation - in production, you'd track actual response times
  const avgMinutes = 45; // Average 45 minutes response time
  return `${avgMinutes} นาที`;
}

function calculatePlatformBreakdown(comments: Comment[]) {
  const total = comments.length;
  if (total === 0) return {};

  const breakdown = comments.reduce((acc, comment) => {
    acc[comment.platform] = (acc[comment.platform] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Convert to percentages
  return Object.entries(breakdown).reduce((acc, [platform, count]) => {
    acc[platform] = ((count / total) * 100).toFixed(1);
    return acc;
  }, {} as Record<string, string>);
}

function calculateResponseRate(comments: Comment[]): string {
  const total = comments.length;
  if (total === 0) return "0%";

  const replied = comments.filter(c => c.isReplied).length;
  return `${((replied / total) * 100).toFixed(1)}%`;
}
