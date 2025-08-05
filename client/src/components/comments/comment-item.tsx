import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Reply, Send, User, Clock } from "lucide-react";
import type { Comment } from "@shared/schema";

interface CommentItemProps {
  comment: Comment;
  onReply: (reply: string) => void;
  isReplying: boolean;
}

export default function CommentItem({ comment, onReply, isReplying }: CommentItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyText, setReplyText] = useState("");

  const handleReply = () => {
    if (replyText.trim()) {
      onReply(replyText);
      setReplyText("");
      setShowReplyForm(false);
    }
  };

  const getPlatformEmoji = (platform: string) => {
    switch (platform) {
      case 'facebook': return '📘';
      case 'instagram': return '📷';
      case 'tiktok': return '🎵';
      case 'twitter': return '🐦';
      default: return '📱';
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'facebook': return 'bg-blue-100 text-blue-800';
      case 'instagram': return 'bg-pink-100 text-pink-800';
      case 'tiktok': return 'bg-gray-100 text-gray-800';
      case 'twitter': return 'bg-sky-100 text-sky-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="border border-gray-100 hover:shadow-md transition-shadow" data-testid={`comment-${comment.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
            {comment.authorAvatar ? (
              <img 
                src={comment.authorAvatar} 
                alt="Avatar" 
                className="w-10 h-10 rounded-full" 
                data-testid={`comment-avatar-${comment.id}`}
              />
            ) : (
              <User className="h-5 w-5 text-gray-600" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <h4 className="text-sm font-medium text-gray-900" data-testid={`comment-author-${comment.id}`}>
                {comment.authorName}
              </h4>
              <Badge 
                variant="secondary" 
                className={getPlatformColor(comment.platform)}
                data-testid={`comment-platform-${comment.id}`}
              >
                {getPlatformEmoji(comment.platform)} {comment.platform}
              </Badge>
              {comment.isReplied && (
                <Badge variant="outline" className="text-success-green border-success-green">
                  ตอบกลับแล้ว
                </Badge>
              )}
            </div>
            
            <p className="text-gray-700 mb-3" data-testid={`comment-content-${comment.id}`}>
              {comment.content}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center text-xs text-gray-500">
                <Clock className="h-3 w-3 mr-1" />
                <span data-testid={`comment-time-${comment.id}`}>
                  {new Date(comment.createdAt).toLocaleString('th-TH')}
                </span>
              </div>
              
              {!comment.isReplied && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowReplyForm(!showReplyForm)}
                  className="text-line-green border-line-green hover:bg-line-green hover:text-white"
                  data-testid={`reply-button-${comment.id}`}
                >
                  <Reply className="h-4 w-4 mr-1" />
                  ตอบกลับ
                </Button>
              )}
            </div>
            
            {showReplyForm && (
              <div className="mt-4 space-y-3" data-testid={`reply-form-${comment.id}`}>
                <Textarea
                  placeholder="เขียนข้อความตอบกลับ..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={3}
                  data-testid={`reply-textarea-${comment.id}`}
                />
                <div className="flex justify-end space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowReplyForm(false)}
                    data-testid={`cancel-reply-${comment.id}`}
                  >
                    ยกเลิก
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleReply}
                    disabled={!replyText.trim() || isReplying}
                    className="bg-line-green text-white hover:bg-green-600"
                    data-testid={`send-reply-${comment.id}`}
                  >
                    <Send className="h-4 w-4 mr-1" />
                    {isReplying ? "กำลังส่ง..." : "ส่งตอบกลับ"}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
