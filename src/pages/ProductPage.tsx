import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Image as ImageIcon } from "lucide-react";

export default function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (productId) {
      loadProduct();
    }
  }, [productId]);

  const loadProduct = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("products")
      .select("*, assets(*)")
      .eq("id", productId)
      .single();

    if (data) {
      setProduct(data);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <div>
          <h1 className="text-2xl font-bold">Product Not Found</h1>
          <p className="text-muted-foreground">This product may have been removed or is unavailable.</p>
        </div>
      </div>
    );
  }

  const imageUrl = product.assets?.file_path ? supabase.storage.from('assets').getPublicUrl(product.assets.file_path).data.publicUrl : null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-border/50">
          <CardContent className="p-0">
            <div className="aspect-square bg-muted flex items-center justify-center">
              {imageUrl ? (
                <img src={imageUrl} alt={product.name} className="object-cover w-full h-full rounded-lg" />
              ) : (
                <ImageIcon className="w-24 h-24 text-muted-foreground" />
              )}
            </div>
          </CardContent>
        </Card>
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl font-semibold text-primary mb-4">
            ${(product.price / 100).toFixed(2)}
          </p>
          <p className="text-muted-foreground mb-6">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <Badge variant="secondary">{product.product_type}</Badge>
          </div>

          <Button size="lg" className="w-full">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
