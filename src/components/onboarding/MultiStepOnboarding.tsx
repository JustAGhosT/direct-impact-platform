import { useState } from "react";
import { useNavigate } from "react-router-dom";
import OrganizationForm from "./OrganizationForm";
import KycForm from "./KycForm";
import PayoutMethodForm from "./PayoutMethodForm";
import ShippingProfileForm from "./ShippingProfileForm";
import AssetRegistryForm from "./AssetRegistryForm";

export default function MultiStepOnboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [organizationId, setOrganizationId] = useState<string | null>(null);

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      {steps.find((s) => s.step === currentStep)?.component}
    </div>
  );
}
