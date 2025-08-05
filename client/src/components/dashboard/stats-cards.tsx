import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Clock, DollarSign, Heart } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { DashboardStats } from "@/types";

interface StatsCardsProps {
  stats?: DashboardStats;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="border border-gray-100">
            <CardContent className="p-6">
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: "โพสต์วันนี้",
      value: stats.todayPosts,
      change: "+25% จากเมื่อวาน",
      icon: TrendingUp,
      color: "bg-line-green",
      testId: "stat-today-posts"
    },
    {
      title: "คอมเมนต์ใหม่",
      value: stats.newComments,
      change: `รอตอบกลับ ${Math.floor(stats.newComments / 4)} ข้อความ`,
      icon: Clock,
      color: "bg-thai-orange",
      testId: "stat-new-comments"
    },
    {
      title: "ยอดขายวันนี้",
      value: `฿${stats.todaySales.toLocaleString()}`,
      change: "+15% จากเป้าหมาย",
      icon: DollarSign,
      color: "bg-success-green",
      testId: "stat-today-sales"
    },
    {
      title: "ผู้ติดตาม",
      value: stats.followers.toLocaleString(),
      change: "+23 คนใหม่สัปดาห์นี้",
      icon: Heart,
      color: "bg-trust-blue",
      testId: "stat-followers"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="stats-cards">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title} className="border border-gray-100 hover:shadow-md transition-shadow" data-testid={card.testId}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2" data-testid={`${card.testId}-value`}>
                    {card.value}
                  </p>
                  <p className="text-sm text-success-green mt-1" data-testid={`${card.testId}-change`}>
                    {card.change}
                  </p>
                </div>
                <div className={`${card.color} bg-opacity-10 p-3 rounded-lg`}>
                  <Icon className={`text-xl ${card.color.replace('bg-', 'text-')}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
