import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import PricingCard from "@/components/pricing/pricing-card";
import type { PricingPage } from "@shared/schema";

export default function Pricing() {
  const [showForm, setShowForm] = useState(false);
  const [editingPage, setEditingPage] = useState<PricingPage | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [plans, setPlans] = useState([
    { name: "", price: 0, features: [""] }
  ]);

  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: pricingPages } = useQuery<PricingPage[]>({
    queryKey: ["/api/pricing-pages"],
  });

  const createPageMutation = useMutation({
    mutationFn: async (pageData: any) => {
      const response = await apiRequest("POST", "/api/pricing-pages", pageData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pricing-pages"] });
      toast({
        title: "สำเร็จ",
        description: "สร้างหน้าราคาเรียบร้อยแล้ว",
      });
      resetForm();
    },
    onError: () => {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถสร้างหน้าราคาได้",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setShowForm(false);
    setEditingPage(null);
    setTitle("");
    setDescription("");
    setPlans([{ name: "", price: 0, features: [""] }]);
  };

  const addPlan = () => {
    setPlans([...plans, { name: "", price: 0, features: [""] }]);
  };

  const updatePlan = (index: number, field: string, value: any) => {
    const updatedPlans = [...plans];
    updatedPlans[index] = { ...updatedPlans[index], [field]: value };
    setPlans(updatedPlans);
  };

  const addFeature = (planIndex: number) => {
    const updatedPlans = [...plans];
    updatedPlans[planIndex].features.push("");
    setPlans(updatedPlans);
  };

  const updateFeature = (planIndex: number, featureIndex: number, value: string) => {
    const updatedPlans = [...plans];
    updatedPlans[planIndex].features[featureIndex] = value;
    setPlans(updatedPlans);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "กรุณาใส่ชื่อหน้าราคา",
        variant: "destructive",
      });
      return;
    }

    createPageMutation.mutate({
      title,
      description,
      plans: plans.filter(plan => plan.name.trim()),
      template: "standard",
      isPublished: true,
      authorId: "current-user-id", // In production, get from auth context
    });
  };

  return (
    <div>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="flex items-center justify-between px-6 py-4">
          <h2 className="text-2xl font-bold text-gray-900 font-kanit" data-testid="page-title">หน้าราคา</h2>
          
          <Button
            onClick={() => setShowForm(true)}
            className="bg-line-green text-white hover:bg-green-600"
            data-testid="create-pricing-page-button"
          >
            <Plus className="mr-2 h-4 w-4" />
            สร้างหน้าราคาใหม่
          </Button>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Pricing Pages List */}
        {!showForm && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-testid="pricing-pages-list">
            {pricingPages?.map((page) => (
              <Card key={page.id} className="border border-gray-100">
                <CardHeader className="border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900" data-testid={`page-title-${page.id}`}>
                      {page.title}
                    </h3>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline" data-testid={`view-page-${page.id}`}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" data-testid={`edit-page-${page.id}`}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" data-testid={`delete-page-${page.id}`}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600 mb-4" data-testid={`page-description-${page.id}`}>
                    {page.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(page.plans as any[])?.slice(0, 2).map((plan, index) => (
                      <PricingCard key={index} plan={plan} compact />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            {(!pricingPages || pricingPages.length === 0) && (
              <div className="col-span-2 text-center py-12" data-testid="no-pricing-pages">
                <h3 className="text-lg font-medium text-gray-900 mb-2">ยังไม่มีหน้าราคา</h3>
                <p className="text-gray-500 mb-4">เริ่มต้นสร้างหน้าราคาแรกของคุณ</p>
                <Button
                  onClick={() => setShowForm(true)}
                  className="bg-line-green text-white hover:bg-green-600"
                >
                  สร้างหน้าราคาใหม่
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Create/Edit Form */}
        {showForm && (
          <Card className="border border-gray-100" data-testid="pricing-form">
            <CardHeader className="border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingPage ? "แก้ไขหน้าราคา" : "สร้างหน้าราคาใหม่"}
              </h3>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="title">ชื่อหน้าราคา</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="ราคาบริการของเรา"
                    data-testid="pricing-title"
                  />
                </div>

                <div>
                  <Label htmlFor="description">คำอธิบาย</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="อธิบายเกี่ยวกับแพ็คเกจราคาของคุณ"
                    data-testid="pricing-description"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Label>แพ็คเกจราคา</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addPlan}
                      data-testid="add-plan-button"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      เพิ่มแพ็คเกจ
                    </Button>
                  </div>

                  <div className="space-y-6">
                    {plans.map((plan, planIndex) => (
                      <div key={planIndex} className="border border-gray-200 rounded-lg p-4" data-testid={`plan-${planIndex}`}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <Label htmlFor={`plan-name-${planIndex}`}>ชื่อแพ็คเกจ</Label>
                            <Input
                              id={`plan-name-${planIndex}`}
                              value={plan.name}
                              onChange={(e) => updatePlan(planIndex, "name", e.target.value)}
                              placeholder="แพ็คเกจพื้นฐาน"
                              data-testid={`plan-name-${planIndex}`}
                            />
                          </div>
                          <div>
                            <Label htmlFor={`plan-price-${planIndex}`}>ราคา (บาท)</Label>
                            <Input
                              id={`plan-price-${planIndex}`}
                              type="number"
                              value={plan.price}
                              onChange={(e) => updatePlan(planIndex, "price", parseInt(e.target.value) || 0)}
                              placeholder="1999"
                              data-testid={`plan-price-${planIndex}`}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label>คุณสมบัติ</Label>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => addFeature(planIndex)}
                              data-testid={`add-feature-${planIndex}`}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="space-y-2">
                            {plan.features.map((feature, featureIndex) => (
                              <Input
                                key={featureIndex}
                                value={feature}
                                onChange={(e) => updateFeature(planIndex, featureIndex, e.target.value)}
                                placeholder="คุณสมบัติของแพ็คเกจ"
                                data-testid={`feature-${planIndex}-${featureIndex}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetForm}
                    data-testid="cancel-pricing-form"
                  >
                    ยกเลิก
                  </Button>
                  <Button
                    type="submit"
                    className="bg-line-green text-white hover:bg-green-600"
                    disabled={createPageMutation.isPending}
                    data-testid="submit-pricing-form"
                  >
                    {createPageMutation.isPending ? "กำลังสร้าง..." : "สร้างหน้าราคา"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
