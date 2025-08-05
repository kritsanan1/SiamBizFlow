import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import ScheduleModal from "@/components/calendar/schedule-modal";

const weekDays = ["จ", "อ", "พ", "พฤ", "ศ", "ส", "อา"];

export default function ContentCalendar() {
  const [showModal, setShowModal] = useState(false);
  
  // Generate calendar days for current month
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const daysInMonth = lastDay.getDate();
  
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <>
      <Card className="border border-gray-100" data-testid="content-calendar">
        <CardHeader className="border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">ปฏิทินเนื้อหา 3 เดือนข้างหน้า</h3>
            <Button
              onClick={() => setShowModal(true)}
              className="bg-line-green text-white hover:bg-green-600"
              data-testid="add-post-button"
            >
              <Plus className="mr-2 h-4 w-4" />
              เพิ่มโพสต์
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="grid grid-cols-7 gap-1 mb-4">
            {weekDays.map((day) => (
              <div key={day} className="text-center py-3 text-sm font-medium text-gray-600">
                <span>{day}</span>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1" data-testid="calendar-grid">
            {calendarDays.slice(0, 21).map((day) => (
              <div
                key={day}
                className="min-h-24 border border-gray-100 rounded-lg p-2 hover:bg-gray-50 transition-colors"
                data-testid={`calendar-day-${day}`}
              >
                <div className="text-sm font-medium text-gray-600 mb-1">{day}</div>
                <div className="space-y-1">
                  {day === 15 && (
                    <>
                      <div className="bg-line-green text-white text-xs px-2 py-1 rounded truncate" data-testid="event-facebook">
                        📘 โปรโมชั่น
                      </div>
                      <div className="bg-thai-orange text-white text-xs px-2 py-1 rounded truncate" data-testid="event-instagram">
                        📷 รีวิว
                      </div>
                    </>
                  )}
                  {day === 17 && (
                    <div className="bg-trust-blue text-white text-xs px-2 py-1 rounded truncate" data-testid="event-tiktok">
                      🎵 ทิปส์
                    </div>
                  )}
                  {day === 19 && (
                    <div className="bg-line-green text-white text-xs px-2 py-1 rounded truncate" data-testid="event-content">
                      📘 เนื้อหา
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <ScheduleModal open={showModal} onOpenChange={setShowModal} />
    </>
  );
}
