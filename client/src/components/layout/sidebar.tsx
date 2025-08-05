import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Calendar, 
  Tags, 
  MessageCircle, 
  Bell, 
  Users,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { path: "/", label: "แดชบอร์ด", icon: LayoutDashboard },
  { path: "/calendar", label: "ปฏิทินเนื้อหา", icon: Calendar },
  { path: "/pricing", label: "หน้าราคา", icon: Tags },
  { path: "/comments", label: "จัดการคอมเมนต์", icon: MessageCircle },
  { path: "/notifications", label: "แจ้งเตือน LINE", icon: Bell },
  { path: "/team", label: "จัดการทีม", icon: Users },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform -translate-x-full lg:translate-x-0 transition-transform duration-300 ease-in-out" data-testid="sidebar">
      <div className="flex items-center justify-center h-16 bg-line-green">
        <h1 className="text-white text-xl font-bold font-kanit" data-testid="app-title">ThaiSocial Pro</h1>
      </div>
      
      <nav className="mt-8">
        <div className="px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            
            return (
              <Link key={item.path} href={item.path}>
                <a
                  className={cn(
                    "flex items-center px-4 py-3 rounded-lg transition-colors font-medium",
                    isActive
                      ? "bg-line-green text-white"
                      : "text-gray-700 hover:bg-line-green hover:text-white"
                  )}
                  data-testid={`nav-${item.path.slice(1) || 'dashboard'}`}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  <span>{item.label}</span>
                </a>
              </Link>
            );
          })}
        </div>
        
        <div className="mt-8 px-4">
          <div className="border-t pt-4">
            <div className="flex items-center px-4 py-3">
              <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                <User className="h-6 w-6 text-gray-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700" data-testid="user-name">สมชาย ธุรกิจดี</p>
                <p className="text-xs text-gray-500" data-testid="user-role">ผู้ดูแลระบบ</p>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </aside>
  );
}
