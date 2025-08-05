export interface DashboardStats {
  todayPosts: number;
  newComments: number;
  todaySales: number;
  followers: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  platform: string;
  date: Date;
  color: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  features: string[];
  isRecommended?: boolean;
}

export interface CommentItem {
  id: string;
  platform: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  isReplied: boolean;
  createdAt: string;
}

export interface TeamMemberData {
  id: string;
  userId: string;
  name: string;
  email: string;
  teamRole: string;
  permissions: Record<string, boolean>;
  isActive: boolean;
  avatar?: string;
}

export interface LineNotificationData {
  id: string;
  type: string;
  message: string;
  recipients: string[];
  status: string;
  createdAt: string;
}
