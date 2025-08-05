import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import type { PricingPlan } from "@/types";

interface PricingCardProps {
  plan: PricingPlan;
  compact?: boolean;
}

export default function PricingCard({ plan, compact = false }: PricingCardProps) {
  return (
    <Card 
      className={`border border-gray-200 hover:border-line-green transition-colors ${
        plan.isRecommended ? "border-2 border-line-green relative" : ""
      }`}
      data-testid={`pricing-card-${plan.id}`}
    >
      {plan.isRecommended && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-line-green text-white px-4 py-1 rounded-full text-sm font-medium">
            แนะนำ
          </span>
        </div>
      )}
      
      <CardContent className={`text-center ${compact ? "p-4" : "p-6"}`}>
        <h4 className={`font-bold text-gray-900 mb-2 ${compact ? "text-lg" : "text-xl"}`}>
          {plan.name}
        </h4>
        
        <div className={`font-bold text-line-green mb-4 ${compact ? "text-2xl" : "text-3xl"}`}>
          ฿<span>{plan.price.toLocaleString()}</span>
          <span className="text-sm font-normal text-gray-500">/เดือน</span>
        </div>
        
        <ul className={`text-gray-600 space-y-2 mb-6 text-left ${compact ? "text-sm" : ""}`}>
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <Check className="text-line-green mr-2 h-4 w-4 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        
        {!compact && (
          <Button className="w-full bg-line-green text-white hover:bg-green-600">
            เลือกแพ็คเกจ
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
