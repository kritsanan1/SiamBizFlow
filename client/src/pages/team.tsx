import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import TeamMemberRow from "@/components/team/team-member-row";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { TeamMember } from "@shared/schema";

interface TeamMemberWithUser extends TeamMember {
  user?: {
    id: string;
    name: string;
    email: string;
    username: string;
  };
}

export default function Team() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [newMember, setNewMember] = useState({
    email: "",
    teamRole: "",
    permissions: {} as Record<string, boolean>
  });

  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: teamMembers, isLoading } = useQuery<TeamMemberWithUser[]>({
    queryKey: ["/api/team"],
  });

  const addMemberMutation = useMutation({
    mutationFn: async (memberData: any) => {
      const response = await apiRequest("POST", "/api/team", memberData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/team"] });
      toast({
        title: "สำเร็จ",
        description: "เพิ่มสมาชิกทีมเรียบร้อยแล้ว",
      });
      setShowAddForm(false);
      setNewMember({ email: "", teamRole: "", permissions: {} });
    },
    onError: () => {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถเพิ่มสมาชิกทีมได้",
        variant: "destructive",
      });
    },
  });

  const removeMemberMutation = useMutation({
    mutationFn: async (memberId: string) => {
      const response = await apiRequest("DELETE", `/api/team/${memberId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/team"] });
      toast({
        title: "สำเร็จ",
        description: "ลบสมาชิกทีมเรียบร้อยแล้ว",
      });
    },
    onError: () => {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถลบสมาชิกทีมได้",
        variant: "destructive",
      });
    },
  });

  const teamRoles = [
    { value: "admin", label: "ผู้ดูแลระบบ", color: "bg-red-100 text-red-800" },
    { value: "manager", label: "ผู้จัดการ", color: "bg-blue-100 text-blue-800" },
    { value: "editor", label: "นักการตลาด", color: "bg-green-100 text-green-800" },
    { value: "viewer", label: "ผู้ช่วย", color: "bg-yellow-100 text-yellow-800" },
  ];

  const permissions = [
    { key: "posts", label: "จัดการโพสต์" },
    { key: "comments", label: "จัดการคอมเมนต์" },
    { key: "pricing", label: "จัดการราคา" },
    { key: "notifications", label: "ส่งการแจ้งเตือน" },
    { key: "team", label: "จัดการทีม" },
    { key: "analytics", label: "ดูสถิติ" },
  ];

  const filteredMembers = teamMembers?.filter(member => {
    const matchesSearch = member.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.user?.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || member.teamRole === filterRole;
    return matchesSearch && matchesRole;
  }) || [];

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMember.email.trim() || !newMember.teamRole) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "กรุณากรอกข้อมูลให้ครบถ้วน",
        variant: "destructive",
      });
      return;
    }

    // Set default permissions based on role
    const defaultPermissions: Record<string, boolean> = {};
    permissions.forEach(permission => {
      switch (newMember.teamRole) {
        case "admin":
          defaultPermissions[permission.key] = true;
          break;
        case "manager":
          defaultPermissions[permission.key] = permission.key !== "team";
          break;
        case "editor":
          defaultPermissions[permission.key] = ["posts", "comments", "analytics"].includes(permission.key);
          break;
        case "viewer":
          defaultPermissions[permission.key] = permission.key === "analytics";
          break;
        default:
          defaultPermissions[permission.key] = false;
      }
    });

    addMemberMutation.mutate({
      userId: "new-user-id", // In production, this would be handled properly
      teamRole: newMember.teamRole,
      permissions: defaultPermissions,
      invitedBy: "current-user-id", // In production, get from auth context
    });
  };

  const handleRemoveMember = (memberId: string) => {
    if (window.confirm("คุณแน่ใจว่าต้องการลบสมาชิกคนนี้?")) {
      removeMemberMutation.mutate(memberId);
    }
  };

  const getRoleInfo = (role: string) => {
    return teamRoles.find(r => r.value === role) || teamRoles[3];
  };

  const getActiveCount = () => teamMembers?.filter(m => m.isActive).length || 0;
  const getRoleCount = (role: string) => teamMembers?.filter(m => m.teamRole === role).length || 0;

  return (
    <div>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900 font-kanit" data-testid="page-title">
              จัดการทีม
            </h2>
            <Badge variant="secondary" data-testid="active-members-count">
              {getActiveCount()} สมาชิกออนไลน์
            </Badge>
          </div>
          
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-line-green text-white hover:bg-green-600"
            data-testid="add-member-button"
          >
            <Plus className="mr-2 h-4 w-4" />
            เพิ่มสมาชิก
          </Button>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Team Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6" data-testid="team-stats">
          <Card className="border border-gray-100">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">{teamMembers?.length || 0}</div>
              <div className="text-sm text-gray-600">สมาชิกทั้งหมด</div>
            </CardContent>
          </Card>
          <Card className="border border-gray-100">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{getRoleCount("admin")}</div>
              <div className="text-sm text-gray-600">ผู้ดูแลระบบ</div>
            </CardContent>
          </Card>
          <Card className="border border-gray-100">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{getRoleCount("editor")}</div>
              <div className="text-sm text-gray-600">นักการตลาด</div>
            </CardContent>
          </Card>
          <Card className="border border-gray-100">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">{getRoleCount("viewer")}</div>
              <div className="text-sm text-gray-600">ผู้ช่วย</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border border-gray-100" data-testid="team-filters">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="ค้นหาสมาชิก..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                    data-testid="search-members"
                  />
                </div>
              </div>
              <div className="w-full md:w-48">
                <Select value={filterRole} onValueChange={setFilterRole}>
                  <SelectTrigger data-testid="role-filter">
                    <SelectValue placeholder="กรองตำแหน่ง" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">ทุกตำแหน่ง</SelectItem>
                    {teamRoles.map(role => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team Members List */}
        <Card className="border border-gray-100" data-testid="team-members-list">
          <CardHeader className="border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">สมาชิกทีม</h3>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6">
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="animate-pulse space-y-3">
                      <div className="h-16 bg-gray-200 rounded"></div>
                    </div>
                  ))}
                </div>
              </div>
            ) : filteredMembers.length === 0 ? (
              <div className="text-center py-12" data-testid="no-team-members">
                <UserPlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">ไม่มีสมาชิกทีม</h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm ? "ไม่พบสมาชิกที่ตรงกับการค้นหา" : "เริ่มต้นเพิ่มสมาชิกทีมแรกของคุณ"}
                </p>
                <Button
                  onClick={() => setShowAddForm(true)}
                  className="bg-line-green text-white hover:bg-green-600"
                >
                  เพิ่มสมาชิกใหม่
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="text-left py-3 px-6 font-medium text-gray-600">สมาชิก</th>
                      <th className="text-left py-3 px-6 font-medium text-gray-600">ตำแหน่ง</th>
                      <th className="text-left py-3 px-6 font-medium text-gray-600">สิทธิ์</th>
                      <th className="text-left py-3 px-6 font-medium text-gray-600">สถานะ</th>
                      <th className="text-left py-3 px-6 font-medium text-gray-600">การดำเนินการ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMembers.map((member) => (
                      <TeamMemberRow
                        key={member.id}
                        member={member}
                        onRemove={handleRemoveMember}
                        roleInfo={getRoleInfo(member.teamRole)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add Member Modal */}
      <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
        <DialogContent className="max-w-md" data-testid="add-member-modal">
          <DialogHeader>
            <DialogTitle>เพิ่มสมาชิกทีมใหม่</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleAddMember} className="space-y-4">
            <div>
              <Label htmlFor="email">อีเมล</Label>
              <Input
                id="email"
                type="email"
                value={newMember.email}
                onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                placeholder="user@example.com"
                data-testid="member-email"
              />
            </div>
            
            <div>
              <Label htmlFor="role">ตำแหน่ง</Label>
              <Select value={newMember.teamRole} onValueChange={(value) => setNewMember({ ...newMember, teamRole: value })}>
                <SelectTrigger data-testid="member-role">
                  <SelectValue placeholder="เลือกตำแหน่ง" />
                </SelectTrigger>
                <SelectContent>
                  {teamRoles.map(role => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowAddForm(false)}
                data-testid="cancel-add-member"
              >
                ยกเลิก
              </Button>
              <Button
                type="submit"
                className="bg-line-green text-white hover:bg-green-600"
                disabled={addMemberMutation.isPending}
                data-testid="submit-add-member"
              >
                {addMemberMutation.isPending ? "กำลังเพิ่ม..." : "เพิ่มสมาชิก"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
