import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import ScheduleModal from "@/components/calendar/schedule-modal";
import type { Post } from "@shared/schema";

export default function Calendar() {
  const [showModal, setShowModal] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  const { data: posts } = useQuery<Post[]>({
    queryKey: ["/api/posts"],
  });

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1));
    setCurrentDate(newDate);
  };

  // Generate calendar grid
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const calendarDays = [];
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const weekDays = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];
  const monthNames = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
                     "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];

  // Filter posts for current month
  const monthPosts = posts?.filter(post => {
    const postDate = new Date(post.scheduledDate || post.createdAt);
    return postDate.getMonth() === month && postDate.getFullYear() === year;
  }) || [];

  const getPostsForDay = (day: number) => {
    return monthPosts.filter(post => {
      const postDate = new Date(post.scheduledDate || post.createdAt);
      return postDate.getDate() === day;
    });
  };

  return (
    <div>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="flex items-center justify-between px-6 py-4">
          <h2 className="text-2xl font-bold text-gray-900 font-kanit" data-testid="page-title">ปฏิทินเนื้อหา</h2>
          
          <Button
            onClick={() => setShowModal(true)}
            className="bg-line-green text-white hover:bg-green-600"
            data-testid="add-post-button"
          >
            <Plus className="mr-2 h-4 w-4" />
            เพิ่มโพสต์
          </Button>
        </div>
      </header>

      <div className="p-6">
        <Card className="border border-gray-100" data-testid="calendar-view">
          <CardHeader className="border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-gray-900" data-testid="current-month">
                {monthNames[month]} {year + 543}
              </h3>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigateMonth('prev')}
                  data-testid="prev-month"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigateMonth('next')}
                  data-testid="next-month"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-6">
            {/* Week headers */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {weekDays.map((day) => (
                <div key={day} className="text-center py-3 text-sm font-medium text-gray-600">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1" data-testid="calendar-grid">
              {calendarDays.map((day, index) => (
                <div
                  key={index}
                  className="min-h-32 border border-gray-100 rounded-lg p-2 hover:bg-gray-50 transition-colors"
                  data-testid={day ? `calendar-day-${day}` : `calendar-empty-${index}`}
                >
                  {day && (
                    <>
                      <div className="text-sm font-medium text-gray-600 mb-2">{day}</div>
                      <div className="space-y-1">
                        {getPostsForDay(day).map((post) => (
                          <div
                            key={post.id}
                            className="bg-line-green text-white text-xs px-2 py-1 rounded truncate"
                            data-testid={`post-${post.id}`}
                            title={post.content}
                          >
                            {(post.platforms as string[])?.map(platform => {
                              if (platform === 'facebook') return '📘';
                              if (platform === 'instagram') return '📷';
                              if (platform === 'tiktok') return '🎵';
                              if (platform === 'twitter') return '🐦';
                              return '📱';
                            }).join(' ')} {post.content.substring(0, 20)}...
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <ScheduleModal open={showModal} onOpenChange={setShowModal} />
    </div>
  );
}
