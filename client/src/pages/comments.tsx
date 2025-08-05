import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Reply, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import CommentItem from "@/components/comments/comment-item";
import type { Comment } from "@shared/schema";

export default function Comments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: comments, isLoading } = useQuery<Comment[]>({
    queryKey: ["/api/comments"],
  });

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
    onError: () => {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถตอบกลับคอมเมนต์ได้",
        variant: "destructive",
      });
    },
  });

  const filteredComments = comments?.filter(comment => {
    const matchesSearch = comment.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comment.authorName.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    if (activeTab === "unread") return matchesSearch && !comment.isReplied;
    if (activeTab === "replied") return matchesSearch && comment.isReplied;
    return matchesSearch && comment.platform === activeTab;
  }) || [];

  const getUnreadCount = () => comments?.filter(c => !c.isReplied).length || 0;
  const getPlatformCount = (platform: string) => 
    comments?.filter(c => c.platform === platform).length || 0;

  return (
    <div>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900 font-kanit" data-testid="page-title">
              จัดการคอมเมนต์
            </h2>
            <Badge variant="secondary" data-testid="unread-count">
              {getUnreadCount()} รอตอบกลับ
            </Badge>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="ค้นหาคอมเมนต์..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 w-64"
                data-testid="search-comments"
              />
            </div>
            <Button variant="outline" size="sm" data-testid="filter-button">
              <Filter className="h-4 w-4 mr-2" />
              ตัวกรอง
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6" data-testid="comments-tabs">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all" data-testid="tab-all">
              ทั้งหมด ({comments?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="unread" data-testid="tab-unread">
              รอตอบกลับ ({getUnreadCount()})
            </TabsTrigger>
            <TabsTrigger value="replied" data-testid="tab-replied">
              ตอบกลับแล้ว ({comments?.filter(c => c.isReplied).length || 0})
            </TabsTrigger>
            <TabsTrigger value="facebook" data-testid="tab-facebook">
              📘 Facebook ({getPlatformCount('facebook')})
            </TabsTrigger>
            <TabsTrigger value="instagram" data-testid="tab-instagram">
              📷 Instagram ({getPlatformCount('instagram')})
            </TabsTrigger>
            <TabsTrigger value="tiktok" data-testid="tab-tiktok">
              🎵 TikTok ({getPlatformCount('tiktok')})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4" data-testid="comments-content">
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <Card key={i} className="border border-gray-100">
                    <CardContent className="p-4">
                      <div className="animate-pulse space-y-3">
                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredComments.length === 0 ? (
              <Card className="border border-gray-100" data-testid="no-comments">
                <CardContent className="text-center py-12">
                  <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">ไม่มีคอมเมนต์</h3>
                  <p className="text-gray-500">
                    {searchTerm ? "ไม่พบคอมเมนต์ที่ตรงกับการค้นหา" : "ยังไม่มีคอมเมนต์ในหมวดหมู่นี้"}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4" data-testid="comments-list">
                {filteredComments.map((comment) => (
                  <CommentItem
                    key={comment.id}
                    comment={comment}
                    onReply={(reply) => replyMutation.mutate({ commentId: comment.id, reply })}
                    isReplying={replyMutation.isPending}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
