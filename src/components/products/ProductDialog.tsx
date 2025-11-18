import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Image as ImageIcon } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface ProductDialogProps {
  children: React.ReactNode;
  onProductCreated: () => void;
}

export default function ProductDialog({ children, onProductCreated }: ProductDialogProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [assets, setAssets] = useState<{ id: string; name: string; file_path: string }[]>([]);
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productType, setProductType] = useState("");
  const [price, setPrice] = useState("");

  const loadAssets = useCallback(async () => {
    if (!user) return;
    const { data: org } = await supabase.from("organizations").select("id").eq("created_by", user.id).single();
    if (org) {
      const { data: assetData } = await supabase.from("assets").select("*").eq("organization_id", org.id);
      setAssets(assetData || []);
    }
  }, [user]);

  useEffect(() => {
    if (open && user) {
      loadAssets();
    }
  }, [open, user, loadAssets]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssetId) return;
    setLoading(true);

    try {
      const { data: orgData } = await supabase.from("organizations").select("stores(id)").eq("created_by", user!.id).single();
      const storeId = orgData?.stores[0]?.id;
      if (!storeId) throw new Error("No store found for this organization.");

      const { error } = await supabase.from("products").insert({
        store_id: storeId,
        asset_id: selectedAssetId,
        name: productName,
        description: productDescription,
        product_type: productType,
        price: Math.round(parseFloat(price) * 100),
      });

      if (error) throw error;

      toast({ title: "Success!", description: "Product created successfully." });
      onProductCreated();
      setOpen(false);
      // Reset form
      setProductName("");
      setProductDescription("");
      setProductType("");
      setPrice("");
      setSelectedAssetId(null);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      toast({ title: "Error", description: errorMessage, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const selectedAssetUrl = selectedAssetId ? supabase.storage.from('assets').getPublicUrl(assets.find(a => a.id === selectedAssetId)?.file_path).data.publicUrl : null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Create New Product</DialogTitle>
          <DialogDescription>
            Select an asset and provide details for your new product.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-1">
              <Label>Selected Asset</Label>
              <Card className="aspect-square mt-2 flex items-center justify-center bg-muted">
                {selectedAssetUrl ? (
                  <img src={selectedAssetUrl} alt="Selected Asset" className="object-cover w-full h-full rounded-md" />
                ) : (
                  <ImageIcon className="w-12 h-12 text-muted-foreground" />
                )}
              </Card>
            </div>
            <div className="col-span-2 space-y-2">
              <Label>Choose an Asset</Label>
              <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                {assets.map((asset) => (
                  <Card
                    key={asset.id}
                    onClick={() => setSelectedAssetId(asset.id)}
                    className={`aspect-square cursor-pointer ${selectedAssetId === asset.id ? 'ring-2 ring-primary' : ''}`}
                  >
                    <img
                      src={supabase.storage.from('assets').getPublicUrl(asset.file_path).data.publicUrl}
                      alt={asset.name}
                      className="object-cover w-full h-full rounded-md"
                    />
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="productName">Product Name</Label>
            <Input id="productName" value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="e.g., Official Logo T-Shirt" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="productDescription">Description</Label>
            <Textarea id="productDescription" value={productDescription} onChange={(e) => setProductDescription(e.target.value)} placeholder="A brief description of the product." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="productType">Product Type</Label>
              <Select onValueChange={setProductType} required>
                <SelectTrigger><SelectValue placeholder="Select a type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="t-shirt">T-Shirt</SelectItem>
                  <SelectItem value="hoodie">Hoodie</SelectItem>
                  <SelectItem value="mug">Mug</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price (USD)</Label>
              <Input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g., 25.00" required />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading || !selectedAssetId}>
              {loading ? "Creating..." : "Create Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
