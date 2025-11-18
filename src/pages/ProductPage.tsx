import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Image as ImageIcon, ShoppingCart } from "lucide-react";
import useCartStore from "@/stores/cartStore";
import { useToast } from "@/hooks/use-toast";
import { Product } from "@/types";

export default function ProductPage() {
  const { productId } = useParams();
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, items: cartItems } = useCartStore();

  const loadProduct = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("products")
      .select("*, assets(*)")
      .eq("id", productId)
      .single();

    if (data) {
      setProduct(data);
    }
    setLoading(false);
  }, [productId]);

  useEffect(() => {
    if (productId) {
      loadProduct();
    }
  }, [productId, loadProduct]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      toast({
        title: "Added to Cart!",
        description: `${product.name} is now in your cart.`,
      });
    }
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
  const isProductInCart = cartItems.some(item => item.id === product.id);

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

          <div className="flex gap-4">
            <Button size="lg" className="w-full" onClick={handleAddToCart} disabled={isProductInCart}>
              {isProductInCart ? "Added to Cart" : "Add to Cart"}
            </Button>
            {cartItems.length > 0 && (
              <Button asChild size="lg" variant="outline">
                <Link to="/checkout">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Go to Checkout ({cartItems.length})
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
