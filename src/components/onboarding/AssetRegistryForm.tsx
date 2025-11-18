import { useState, useCallback, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDropzone } from "react-dropzone";
import { UploadCloud, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AssetRegistryFormProps {
  organizationId: string;
  onComplete: () => void;
}

interface AssetFile extends File {
  preview: string;
  assetName: string;
  licenseType: string;
}

export default function AssetRegistryForm({ organizationId, onComplete }: AssetRegistryFormProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<AssetFile[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file),
      assetName: file.name.split('.').slice(0, -1).join('.'), // Default name from filename
      licenseType: "exclusive"
    }));
    setFiles(prev => [...prev, ...newFiles]);
  }, []);

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      files.forEach(file => URL.revokeObjectURL(file.preview));
    };
  }, [files]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'image/*': [] } });

  const updateFile = (index: number, field: string, value: string) => {
    setFiles(files.map((file, i) => i === index ? { ...file, [field]: value } : file));
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      for (const file of files) {
        const filePath = `${organizationId}/${file.assetName.replace(/\s+/g, '_')}_${Date.now()}`;

        const { error: uploadError } = await supabase.storage
          .from("assets")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { error: dbError } = await supabase.from("assets").insert({
          organization_id: organizationId,
          name: file.assetName,
          file_path: filePath,
          file_type: file.type,
          license_type: file.licenseType,
        });

        if (dbError) throw dbError;
      }

      toast({
        title: "Success!",
        description: "Assets uploaded successfully.",
      });
      onComplete();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      toast({
        title: "Upload Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-4xl border-border/50 shadow-elegant">
      <CardHeader>
        <CardTitle>Asset Registry</CardTitle>
        <CardDescription>Upload your brand assets and designs for use in your merch store.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div {...getRootProps()} className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:bg-muted/50">
            <input {...getInputProps()} />
            <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">
              {isDragActive ? "Drop the files here..." : "Drag 'n' drop some files here, or click to select files"}
            </p>
          </div>

          <div className="space-y-4">
            {files.map((file, index) => (
              <div key={index} className="flex items-center gap-4 border p-2 rounded-lg">
                <img src={file.preview} alt="Preview" className="w-16 h-16 object-cover rounded-md" />
                <div className="flex-1 space-y-2">
                  <Input placeholder="Asset Name" value={file.assetName} onChange={(e) => updateFile(index, 'assetName', e.target.value)} />
                  <Select value={file.licenseType} onValueChange={(value) => updateFile(index, 'licenseType', value)}>
                    <SelectTrigger><SelectValue placeholder="License Type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="exclusive">Exclusive License</SelectItem>
                      <SelectItem value="non-exclusive">Non-Exclusive License</SelectItem>
                      <SelectItem value="public-domain">Public Domain</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button variant="ghost" size="icon" onClick={() => removeFile(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
              </div>
            ))}
          </div>

          <Button type="submit" className="w-full" disabled={loading || files.length === 0}>
            {loading ? "Uploading..." : "Save Assets & Complete Onboarding"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
