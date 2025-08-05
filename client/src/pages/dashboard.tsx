import { useQuery } from "@tanstack/react-query";
import StatsCards from "@/components/dashboard/stats-cards";
import ContentCalendar from "@/components/dashboard/content-calendar";
import RecentComments from "@/components/dashboard/recent-comments";
import QuickActions from "@/components/dashboard/quick-actions";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
  });

  return (
    <div>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900 font-kanit" data-testid="page-title">แดชบอร์ด</h2>
            <span className="px-3 py-1 bg-line-green text-white text-sm rounded-full" data-testid="online-status">ออนไลน์</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="relative" data-testid="notifications-button">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-thai-orange text-white text-xs rounded-full h-5 w-5 flex items-center justify-center" data-testid="notification-count">
                3
              </span>
            </Button>
            
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
              <span data-testid="current-date">วันที่ {new Date().toLocaleDateString('th-TH')}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        <StatsCards stats={stats} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ContentCalendar />
          </div>
          
          <div className="space-y-6">
            <RecentComments />
            <QuickActions />
            
            {/* LINE Status */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4" data-testid="line-status">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">สถานะ LINE</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-success-green rounded-full" data-testid="line-status-indicator"></div>
                  <span className="text-sm font-medium text-gray-700">เชื่อมต่อแล้ว</span>
                </div>
                <span className="text-line-green text-xl">📱</span>
              </div>
              <p className="text-xs text-gray-500 mt-2" data-testid="line-members-count">แจ้งเตือนถึง 15 สมาชิก</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
