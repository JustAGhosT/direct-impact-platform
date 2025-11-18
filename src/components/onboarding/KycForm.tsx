import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { UploadCloud, FileCheck2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface KycFormProps {
  organizationId: string;
  onComplete: () => void;
}

export default function KycForm({ organizationId, onComplete }: KycFormProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    // Organization Details
    legalName: "",
    taxId: "",
    address: "",
    // Representative Details
    repName: "",
    repDob: "",
    repEmail: "",
    // Documents
    identityDocument: null as File | null,
    addressDocument: null as File | null,
    registrationDocument: null as File | null,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files.length > 0) {
      setFormData({ ...formData, [name]: files[0] });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const documentsToUpload = [
        { type: "identity", file: formData.identityDocument },
        { type: "address", file: formData.addressDocument },
        { type: "registration", file: formData.registrationDocument },
      ];

      for (const doc of documentsToUpload) {
        if (doc.file) {
          const filePath = `${organizationId}/${doc.type}_${doc.file.name}`;

          const { error: uploadError } = await supabase.storage
            .from("kyc_documents")
            .upload(filePath, doc.file);

          if (uploadError) throw uploadError;

          const { error: dbError } = await supabase.from("kyc_documents").insert({
            organization_id: organizationId,
            file_path: filePath,
            document_type: doc.type,
          });

          if (dbError) throw dbError;
        }
      }

      const { error: updateError } = await supabase
        .from("organizations")
        .update({ kyc_status: "pending" })
        .eq("id", organizationId);

      if (updateError) throw updateError;


      toast({
        title: "Success!",
        description: "KYC documents submitted for verification.",
      });
      onComplete();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      toast({
        title: "Submission Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

    const FileInput = ({ name, label, file }: { name: string, label: string, file: File | null }) => (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <div className="flex items-center gap-4">
        <Input id={name} name={name} type="file" onChange={handleFileChange} className="w-full" />
        {file && <FileCheck2 className="w-6 h-6 text-success" />}
      </div>
    </div>
  );

  return (
    <Card className="w-full max-w-3xl border-border/50 shadow-elegant">
      <CardHeader className="text-center space-y-2">
        <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
          <UploadCloud className="w-6 h-6 text-primary" />
        </div>
        <CardTitle className="text-2xl">KYC Verification</CardTitle>
        <CardDescription>
          Please provide the following information to verify your organization.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Organization Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Organization Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="legalName">Legal Name *</Label>
                <Input 
                  id="legalName" 
                  value={formData.legalName}
                  onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="taxId">Tax ID / Registration Number *</Label>
                <Input 
                  id="taxId" 
                  value={formData.taxId}
                  onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                  required 
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Business Address *</Label>
              <Input 
                id="address" 
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required 
              />
            </div>
          </div>

          <Separator />

          {/* Representative Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Authorized Representative</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="repName">Full Name *</Label>
                <Input 
                  id="repName" 
                  value={formData.repName}
                  onChange={(e) => setFormData({ ...formData, repName: e.target.value })}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="repDob">Date of Birth *</Label>
                <Input 
                  id="repDob" 
                  type="date" 
                  value={formData.repDob}
                  onChange={(e) => setFormData({ ...formData, repDob: e.target.value })}
                  required 
                />
              </div>
               <div className="space-y-2">
                <Label htmlFor="repEmail">Email Address *</Label>
                <Input 
                  id="repEmail" 
                  type="email" 
                  value={formData.repEmail}
                  onChange={(e) => setFormData({ ...formData, repEmail: e.target.value })}
                  required 
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Document Upload */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Document Upload</h3>
            <Alert>
              <AlertTitle>Secure & Confidential</AlertTitle>
              <AlertDescription>
                Your documents are encrypted and stored securely.
              </AlertDescription>
            </Alert>
            <FileInput name="identityDocument" label="Identity Document (e.g., Passport)" file={formData.identityDocument} />
            <FileInput name="addressDocument" label="Address Verification (e.g., Utility Bill)" file={formData.addressDocument} />
            <FileInput name="registrationDocument" label="Organization Registration Document" file={formData.registrationDocument} />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Submitting..." : "Submit for Verification"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
