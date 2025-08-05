import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface ScheduleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const platforms = [
  { id: "facebook", label: "Facebook", emoji: "📘" },
  { id: "instagram", label: "Instagram", emoji: "📷" },
  { id: "tiktok", label: "TikTok", emoji: "🎵" },
  { id: "twitter", label: "Twitter", emoji: "🐦" },
];

export default function ScheduleModal({ open, onOpenChange }: ScheduleModalProps) {
  const [content, setContent] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["facebook", "instagram"]);
  const [scheduledDate, setScheduledDate] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const createPostMutation = useMutation({
    mutationFn: async (postData: any) => {
      const response = await apiRequest("POST", "/api/posts", postData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "สำเร็จ",
        description: "สร้างโพสต์เรียบร้อยแล้ว",
      });
      onOpenChange(false);
      setContent("");
      setSelectedPlatforms(["facebook", "instagram"]);
      setScheduledDate("");
    },
    onError: () => {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถสร้างโพสต์ได้",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "กรุณาใส่เนื้อหาโพสต์",
        variant: "destructive",
      });
      return;
    }

    if (selectedPlatforms.length === 0) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "กรุณาเลือกแพลตฟอร์มอย่างน้อย 1 แพลตฟอร์ม",
        variant: "destructive",
      });
      return;
    }

    createPostMutation.mutate({
      content,
      platforms: selectedPlatforms,
      scheduledDate: scheduledDate ? new Date(scheduledDate) : null,
      status: scheduledDate ? "scheduled" : "published",
      authorId: "current-user-id", // In production, get from auth context
    });
  };

  const handlePlatformChange = (platformId: string, checked: boolean) => {
    if (checked) {
      setSelectedPlatforms([...selectedPlatforms, platformId]);
    } else {
      setSelectedPlatforms(selectedPlatforms.filter(id => id !== platformId));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg" data-testid="schedule-modal">
        <DialogHeader>
          <DialogTitle>สร้างโพสต์ใหม่</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="content">เนื้อหาโพสต์</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="เขียนเนื้อหาโพสต์ของคุณ..."
              rows={4}
              data-testid="post-content"
            />
          </div>
          
          <div>
            <Label>แพลตฟอร์ม</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {platforms.map((platform) => (
                <div key={platform.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={platform.id}
                    checked={selectedPlatforms.includes(platform.id)}
                    onCheckedChange={(checked) => handlePlatformChange(platform.id, checked as boolean)}
                    data-testid={`platform-${platform.id}`}
                  />
                  <Label htmlFor={platform.id} className="text-sm">
                    {platform.emoji} {platform.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <Label htmlFor="scheduledDate">เวลาที่ต้องการโพสต์ (ไม่บังคับ)</Label>
            <Input
              id="scheduledDate"
              type="datetime-local"
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              data-testid="scheduled-date"
            />
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              data-testid="cancel-post"
            >
              ยกเลิก
            </Button>
            <Button
              type="submit"
              className="bg-line-green text-white hover:bg-green-600"
              disabled={createPostMutation.isPending}
              data-testid="submit-post"
            >
              {createPostMutation.isPending ? "กำลังสร้าง..." : "สร้างโพสต์"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
