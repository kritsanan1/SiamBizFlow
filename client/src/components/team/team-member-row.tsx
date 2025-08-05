import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, User, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { TeamMember } from "@shared/schema";

interface TeamMemberWithUser extends TeamMember {
  user?: {
    id: string;
    name: string;
    email: string;
    username: string;
  };
}

interface TeamMemberRowProps {
  member: TeamMemberWithUser;
  onRemove: (memberId: string) => void;
  roleInfo: {
    value: string;
    label: string;
    color: string;
  };
}

export default function TeamMemberRow({ member, onRemove, roleInfo }: TeamMemberRowProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getPermissionsBadge = () => {
    const permissions = member.permissions as Record<string, boolean>;
    const enabledCount = Object.values(permissions).filter(Boolean).length;
    const totalCount = Object.keys(permissions).length;

    if (enabledCount === totalCount) {
      return { text: "ทั้งหมด", color: "bg-red-100 text-red-800" };
    } else if (enabledCount > totalCount / 2) {
      return { text: "ส่วนใหญ่", color: "bg-blue-100 text-blue-800" };
    } else if (enabledCount > 0) {
      return { text: "บางส่วน", color: "bg-yellow-100 text-yellow-800" };
    } else {
      return { text: "ดูอย่างเดียว", color: "bg-gray-100 text-gray-800" };
    }
  };

  const permissionsBadge = getPermissionsBadge();

  // Mock user data for demo - in production this would come from the API
  const mockUser = {
    name: member.user?.name || "สมาชิกทีม",
    email: member.user?.email || "member@company.com",
    avatar: null
  };

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50" data-testid={`team-member-${member.id}`}>
      <td className="py-4 px-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
            {mockUser.avatar ? (
              <img 
                src={mockUser.avatar} 
                alt="Avatar" 
                className="w-10 h-10 rounded-full" 
                data-testid={`member-avatar-${member.id}`}
              />
            ) : (
              <User className="h-5 w-5 text-gray-600" />
            )}
          </div>
          <div>
            <p className="font-medium text-gray-900" data-testid={`member-name-${member.id}`}>
              {mockUser.name}
            </p>
            <p className="text-sm text-gray-500" data-testid={`member-email-${member.id}`}>
              {mockUser.email}
            </p>
          </div>
        </div>
      </td>
      
      <td className="py-4 px-6">
        <Badge className={roleInfo.color} data-testid={`member-role-${member.id}`}>
          {roleInfo.label}
        </Badge>
      </td>
      
      <td className="py-4 px-6">
        <Badge className={permissionsBadge.color} data-testid={`member-permissions-${member.id}`}>
          {permissionsBadge.text}
        </Badge>
      </td>
      
      <td className="py-4 px-6">
        <Badge 
          className={member.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}
          data-testid={`member-status-${member.id}`}
        >
          <div className={`w-2 h-2 rounded-full mr-1 ${member.isActive ? 'bg-green-400' : 'bg-gray-400'}`}></div>
          {member.isActive ? "ออนไลน์" : "ออฟไลน์"}
        </Badge>
      </td>
      
      <td className="py-4 px-6">
        <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="sm"
              data-testid={`member-actions-${member.id}`}
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem 
              onClick={() => {
                // TODO: Implement edit functionality
                console.log("Edit member:", member.id);
              }}
              data-testid={`edit-member-${member.id}`}
            >
              <Edit className="h-4 w-4 mr-2" />
              แก้ไข
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => onRemove(member.id)}
              className="text-red-600 focus:text-red-600"
              data-testid={`remove-member-${member.id}`}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              ลบ
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </tr>
  );
}
