import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Send, CheckCircle, XCircle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { LineNotification } from "@shared/schema";

export default function Notifications() {
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState("general");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: notifications, isLoading } = useQuery<LineNotification[]>({
    queryKey: ["/api/notifications"],
  });

  const sendNotificationMutation = useMutation({
    mutationFn: async (notificationData: any) => {
      const response = await apiRequest("POST", "/api/notifications", notificationData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      toast({
        title: "สำเร็จ",
        description: "ส่งการแจ้งเตือนเรียบร้อยแล้ว",
      });
      setMessage("");
      setShowForm(false);
    },
    onError: () => {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถส่งการแจ้งเตือนได้",
        variant: "destructive",
      });
    },
  });

  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim()) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "กรุณาใส่ข้อความแจ้งเตือน",
        variant: "destructive",
      });
      return;
    }

    sendNotificationMutation.mutate({
      type,
      message,
      recipients: ["all"], // In production, this would be configurable
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <CheckCircle className="h-4 w-4 text-success-green" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'sent':
        return 'ส่งแล้ว';
      case 'failed':
        return 'ส่งไม่สำเร็จ';
      default:
        return 'รอส่ง';
    }
  };

  return (
    <div>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900 font-kanit" data-testid="page-title">
              แจ้งเตือน LINE
            </h2>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success-green rounded-full" data-testid="line-status-indicator"></div>
              <span className="text-sm text-gray-600">เชื่อมต่อแล้ว</span>
            </div>
          </div>
          
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-line-green text-white hover:bg-green-600"
            data-testid="create-notification-button"
          >
            <Plus className="mr-2 h-4 w-4" />
            ส่งการแจ้งเตือนใหม่
          </Button>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Send Notification Form */}
        {showForm && (
          <Card className="border border-gray-100" data-testid="notification-form">
            <CardHeader className="border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">ส่งการแจ้งเตือนใหม่</h3>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSendNotification} className="space-y-4">
                <div>
                  <Label htmlFor="type">ประเภทการแจ้งเตือน</Label>
                  <select
                    id="type"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-line-green focus:border-transparent"
                    data-testid="notification-type"
                  >
                    <option value="general">ทั่วไป</option>
                    <option value="comment_reply">ตอบกลับคอมเมนต์</option>
                    <option value="new_order">ออเดอร์ใหม่</option>
                    <option value="promotion">โปรโมชั่น</option>
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="message">ข้อความ</Label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="เขียนข้อความแจ้งเตือนของคุณ..."
                    rows={4}
                    data-testid="notification-message"
                  />
                </div>
                
                <div className="flex justify-end space-x-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                    data-testid="cancel-notification"
                  >
                    ยกเลิก
                  </Button>
                  <Button
                    type="submit"
                    className="bg-line-green text-white hover:bg-green-600"
                    disabled={sendNotificationMutation.isPending}
                    data-testid="send-notification"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    {sendNotificationMutation.isPending ? "กำลังส่ง..." : "ส่งการแจ้งเตือน"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Notifications History */}
        <Card className="border border-gray-100" data-testid="notifications-history">
          <CardHeader className="border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">ประวัติการแจ้งเตือน</h3>
          </CardHeader>
          <CardContent className="p-6">
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="animate-pulse space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : !notifications || notifications.length === 0 ? (
              <div className="text-center py-12" data-testid="no-notifications">
                <Send className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">ยังไม่มีการแจ้งเตือน</h3>
                <p className="text-gray-500">เริ่มต้นส่งการแจ้งเตือนแรกของคุณ</p>
              </div>
            ) : (
              <div className="space-y-4" data-testid="notifications-list">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                    data-testid={`notification-${notification.id}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline" data-testid={`notification-type-${notification.id}`}>
                            {notification.type}
                          </Badge>
                          <Badge className={getStatusColor(notification.status)}>
                            {getStatusIcon(notification.status)}
                            <span className="ml-1">{getStatusText(notification.status)}</span>
                          </Badge>
                        </div>
                        
                        <p className="text-gray-700 mb-2" data-testid={`notification-content-${notification.id}`}>
                          {notification.message}
                        </p>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span data-testid={`notification-time-${notification.id}`}>
                            {new Date(notification.createdAt).toLocaleString('th-TH')}
                          </span>
                          <span data-testid={`notification-recipients-${notification.id}`}>
                            ส่งถึง {(notification.recipients as string[]).length} คน
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* LINE Integration Status */}
        <Card className="border border-gray-100" data-testid="line-integration-status">
          <CardHeader className="border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">การเชื่อมต่อ LINE</h3>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-success-green bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-success-green" />
                </div>
                <h4 className="font-medium text-gray-900 mb-1">สถานะการเชื่อมต่อ</h4>
                <p className="text-sm text-success-green">เชื่อมต่อแล้ว</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-trust-blue bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">👥</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-1">สมาชิกที่แจ้งเตือน</h4>
                <p className="text-sm text-gray-600">15 คน</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-thai-orange bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Send className="h-6 w-6 text-thai-orange" />
                </div>
                <h4 className="font-medium text-gray-900 mb-1">ข้อความที่ส่งวันนี้</h4>
                <p className="text-sm text-gray-600">{notifications?.filter(n => {
                  const today = new Date();
                  const notificationDate = new Date(n.createdAt);
                  return notificationDate.toDateString() === today.toDateString();
                }).length || 0} ข้อความ</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
