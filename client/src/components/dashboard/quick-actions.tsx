import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Tags, BarChart3 } from "lucide-react";

export default function QuickActions() {
  const [, setLocation] = useLocation();

  return (
    <Card className="border border-gray-100" data-testid="quick-actions">
      <CardContent className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">การดำเนินการด่วน</h3>
        <div className="space-y-3">
          <Button
            className="w-full bg-line-green text-white hover:bg-green-600 justify-start"
            onClick={() => setLocation("/calendar")}
            data-testid="quick-create-post"
          >
            <Plus className="mr-3 h-4 w-4" />
            สร้างโพสต์ใหม่
          </Button>
          
          <Button
            className="w-full bg-thai-orange text-white hover:bg-orange-600 justify-start"
            onClick={() => setLocation("/pricing")}
            data-testid="quick-create-pricing"
          >
            <Tags className="mr-3 h-4 w-4" />
            สร้างหน้าราคา
          </Button>
          
          <Button
            className="w-full bg-trust-blue text-white hover:bg-blue-600 justify-start"
            data-testid="quick-view-analytics"
          >
            <BarChart3 className="mr-3 h-4 w-4" />
            ดูสถิติ
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
