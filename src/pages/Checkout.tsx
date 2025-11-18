import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Heart, Truck, CreditCard, CheckCircle2 } from "lucide-react";
import useCartStore from "@/stores/cartStore";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

export default function Checkout() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { items: cartItems, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [id]: value }));
  };
  
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const shipping = 500; // Mocked shipping
  const tax = Math.round(subtotal * 0.08); // Mocked tax
  const total = subtotal + shipping + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    setLoading(true);

    try {
      // In a real app, you'd get the organization_id from the product, but we'll mock it for now
      // This assumes all items in the cart are from the same organization.
      const { data: productOrg } = await supabase.from("products").select("stores(organization_id)").eq("id", cartItems[0].id).single();
      const organizationId = productOrg?.stores?.organization_id;

      if (!organizationId) throw new Error("Could not determine organization for this order.");

      // 1. Create the order
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          organization_id: organizationId,
          buyer_email: shippingInfo.email,
          shipping_address: shippingInfo,
          total: total,
          status: "paid",
        })
        .select()
        .single();
      if (orderError) throw orderError;

      // 2. Create order items
      const orderItems = cartItems.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: 1, // Assuming quantity of 1 for simplicity
        price: item.price,
      }));
      const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
      if (itemsError) throw itemsError;

      toast({
        title: "Order Placed!",
        description: "Your order has been successfully placed. Redirecting to tracking...",
      });
      clearCart();
      navigate(`/order/${order.id}`); // Redirect to order tracking page
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      toast({
        title: "Order Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <Heart className="h-6 w-6 text-primary fill-primary" />
            <span className="font-bold text-lg">DirectImpact</span>
            <span className="text-muted-foreground">→</span>
            <span className="text-sm text-muted-foreground">Secure Checkout</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column - Forms */}
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><Truck className="h-5 w-5 text-primary" />Shipping Information</h2>
                <div className="space-y-4">
                  <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="john@example.com" value={shippingInfo.email} onChange={handleInputChange} required /></div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2"><Label htmlFor="firstName">First Name</Label><Input id="firstName" placeholder="John" value={shippingInfo.firstName} onChange={handleInputChange} required /></div>
                    <div className="space-y-2"><Label htmlFor="lastName">Last Name</Label><Input id="lastName" placeholder="Doe" value={shippingInfo.lastName} onChange={handleInputChange} required /></div>
                  </div>
                  <div className="space-y-2"><Label htmlFor="address">Address</Label><Input id="address" placeholder="123 Main St" value={shippingInfo.address} onChange={handleInputChange} required /></div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2"><Label htmlFor="city">City</Label><Input id="city" placeholder="New York" value={shippingInfo.city} onChange={handleInputChange} required /></div>
                    <div className="space-y-2"><Label htmlFor="state">State</Label><Input id="state" placeholder="NY" value={shippingInfo.state} onChange={handleInputChange} required /></div>
                    <div className="space-y-2"><Label htmlFor="zip">ZIP Code</Label><Input id="zip" placeholder="10001" value={shippingInfo.zip} onChange={handleInputChange} required /></div>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><CreditCard className="h-5 w-5 text-primary" />Payment Information</h2>
                <div className="text-center p-8 bg-muted/50 rounded-lg">
                  <p className="text-muted-foreground">Payment processing is simulated for this MVP.</p>
                </div>
              </Card>
            </div>

            {/* Right Column - Order Summary */}
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="h-20 w-20 rounded-lg bg-muted flex items-center justify-center">
                        <img src={supabase.storage.from('assets').getPublicUrl(item.assets.file_path).data.publicUrl} alt={item.name} className="object-cover w-full h-full rounded-lg" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.product_type}</p>
                      </div>
                      <p className="font-semibold">${(item.price / 100).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <Separator className="my-6" />
                <div className="space-y-3">
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="font-medium">${(subtotal / 100).toFixed(2)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Shipping</span><span className="font-medium">${(shipping / 100).toFixed(2)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Tax</span><span className="font-medium">${(tax / 100).toFixed(2)}</span></div>
                  <Separator className="my-3" />
                  <div className="flex justify-between text-lg font-bold"><span>Total</span><span>${(total / 100).toFixed(2)}</span></div>
                </div>
              </Card>
              <Button type="submit" size="lg" className="w-full gap-2" disabled={loading || cartItems.length === 0}>
                {loading ? "Placing Order..." : `Place Order - ${(total / 100).toFixed(2)}`}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
