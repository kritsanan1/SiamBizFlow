import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reply, User } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { CommentItem } from "@/types";

export default function RecentComments() {
  const { data: comments, isLoading } = useQuery<CommentItem[]>({
    queryKey: ["/api/comments"],
  });

  if (isLoading) {
    return (
      <Card className="border border-gray-100" data-testid="recent-comments">
        <CardHeader className="border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">คอมเมนต์ล่าสุด</h3>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </CardContent>
      </Card>
    );
  }

  const recentComments = comments?.filter(comment => !comment.isReplied).slice(0, 3) || [];

  return (
    <Card className="border border-gray-100" data-testid="recent-comments">
      <CardHeader className="border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">คอมเมนต์ล่าสุด</h3>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        {recentComments.length === 0 ? (
          <div className="text-center py-8 text-gray-500" data-testid="no-comments">
            ไม่มีคอมเมนต์ใหม่
          </div>
        ) : (
          recentComments.map((comment) => (
            <div key={comment.id} className="flex items-start space-x-3" data-testid={`comment-${comment.id}`}>
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                {comment.authorAvatar ? (
                  <img src={comment.authorAvatar} alt="Avatar" className="w-8 h-8 rounded-full" />
                ) : (
                  <User className="h-4 w-4 text-gray-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-medium text-gray-900" data-testid={`comment-author-${comment.id}`}>
                    {comment.authorName}
                  </p>
                  <span className="text-xs text-gray-500" data-testid={`comment-platform-${comment.id}`}>
                    {comment.platform === 'facebook' && '📘'}
                    {comment.platform === 'instagram' && '📷'}
                    {comment.platform === 'tiktok' && '🎵'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1" data-testid={`comment-content-${comment.id}`}>
                  {comment.content}
                </p>
                <p className="text-xs text-gray-500 mt-1" data-testid={`comment-time-${comment.id}`}>
                  {new Date(comment.createdAt).toLocaleString('th-TH')}
                </p>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="text-line-green hover:bg-line-green hover:text-white"
                data-testid={`reply-comment-${comment.id}`}
              >
                <Reply className="h-4 w-4" />
              </Button>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
