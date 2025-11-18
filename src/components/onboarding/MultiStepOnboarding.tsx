import { useState } from "react";
import { useNavigate } from "react-router-dom";
import OrganizationForm from "./OrganizationForm";
import KycForm from "./KycForm";
import PayoutMethodForm from "./PayoutMethodForm";
import ShippingProfileForm from "./ShippingProfileForm";
import AssetRegistryForm from "./AssetRegistryForm";

import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function MultiStepOnboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [organizationId, setOrganizationId] = useState<string | null>(null);
  
  const totalSteps = 5;

  const handleOrgFormComplete = (orgId: string) => {
    setOrganizationId(orgId);
    setCurrentStep(2);
  };

  const handleKycFormComplete = () => {
    setCurrentStep(3);
  };

  const handlePayoutMethodComplete = () => {
    setCurrentStep(4);
  };

  const handleShippingProfileComplete = () => {
    setCurrentStep(5);
  };

  const handleAssetRegistryComplete = () => {
    // Onboarding is now complete
    navigate("/dashboard");
  };

  const steps = [
    {
      step: 1,
      component: <OrganizationForm onComplete={handleOrgFormComplete} />,
    },
    {
      step: 2,
      component: <KycForm organizationId={organizationId!} onComplete={handleKycFormComplete} />,
    },
    {
      step: 3,
      component: <PayoutMethodForm organizationId={organizationId!} onComplete={handlePayoutMethodComplete} />,
    },
    {
      step: 4,
      component: <ShippingProfileForm organizationId={organizationId!} onComplete={handleShippingProfileComplete} />,
    },
    {
      step: 5,
      component: <AssetRegistryForm organizationId={organizationId!} onComplete={handleAssetRegistryComplete} />,
    },
  ];

  const stepLabels = [
    "Organization",
    "KYC Verification",
    "Payout Method",
    "Shipping Setup",
    "Asset Registry"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-6">
        {/* Progress Header */}
        <Card className="p-6 border-border/50">
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium">Step {currentStep} of {totalSteps}</span>
              <span className="text-muted-foreground">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
            </div>
            <Progress value={(currentStep / totalSteps) * 100} className="h-2" />
            
            {/* Step Labels */}
            <div className="flex justify-between items-center pt-2">
              {stepLabels.map((label, index) => {
                const stepNumber = index + 1;
                const isCompleted = stepNumber < currentStep;
                const isCurrent = stepNumber === currentStep;
                
                return (
                  <div key={index} className="flex flex-col items-center gap-2 flex-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                      isCompleted ? 'bg-success text-success-foreground' : 
                      isCurrent ? 'bg-primary text-primary-foreground' : 
                      'bg-muted text-muted-foreground'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : stepNumber}
                    </div>
                    <span className={`text-xs text-center hidden md:block ${
                      isCurrent ? 'text-foreground font-medium' : 'text-muted-foreground'
                    }`}>
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
        
        {/* Current Step Component */}
        {steps.find((s) => s.step === currentStep)?.component}
      </div>
    </div>
  );
}
