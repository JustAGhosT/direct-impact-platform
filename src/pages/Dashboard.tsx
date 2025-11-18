import { useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import ProductDialog from "@/components/products/ProductDialog";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { Product } from "@/types";
import { 
  Heart, 
  DollarSign, 
  Package, 
  TrendingUp, 
  LogOut,
  Plus,
  ArrowUpRight,
  ImageIcon
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const { toast } = useToast();
  const [organization, setOrganization] = useState<{ id: string; name: string; kyc_status: string; stores?: any[] } | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data: orgData, error: orgError } = await supabase
      .from("organizations")
      .select("*, stores(*, products(*, assets(*)))")
      .eq("created_by", user.id)
      .single();

    if (orgError || !orgData) {
      navigate("/onboarding");
      return;
    }

    // Create a default store if one doesn't exist
    let store = orgData.stores[0];
    if (!store) {
      const { data: newStore } = await supabase.from("stores").insert({
        organization_id: orgData.id,
        name: `${orgData.name}'s Store`,
        slug: `${orgData.name.toLowerCase().replace(/\s+/g, '-')}-store`
      }).select().single();
      store = newStore;
    }

    setOrganization(orgData);
    const { data: productData } = await supabase.from("products").select("*, assets(*)").eq("store_id", store.id);
    setProducts(productData || []);
    setLoading(false);
  }, [user, navigate]);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    } else if (user) {
      loadDashboardData();
    }
  }, [user, authLoading, navigate, loadDashboardData]);

  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-2">
              <Heart className="h-8 w-8 text-primary fill-primary" />
              <span className="text-xl font-bold">Loading...</span>
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <LoadingSkeleton type="dashboard" />
        </main>
      </div>
    );
  }

  const stats = [
    {
      title: "Total Raised",
      value: "0.00",
      icon: DollarSign,
      trend: "+0.0%",
      prefix: "$"
    },
    {
      title: "Orders",
      value: "0",
      icon: Package,
      trend: "+0.0%"
    },
    {
      title: "Products",
      value: products.length.toString(),
      icon: Heart,
      trend: ""
    },
    {
      title: "Impact Score",
      value: "100",
      icon: TrendingUp,
      trend: "",
      suffix: "%"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="h-8 w-8 text-primary fill-primary" />
              <div>
                <span className="text-xl font-bold block">{organization?.name}</span>
                <span className="text-sm text-muted-foreground">
                  {organization?.kyc_status === 'approved' ? (
                    <Badge variant="default" className="text-xs bg-success/10 text-success border-success/20">Verified</Badge>
                  ) : (
                    <Badge variant="secondary" className="text-xs">Pending Verification</Badge>
                  )}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                Products
              </Button>
              <Button variant="ghost" size="sm">
                Settings
              </Button>
              <Button variant="ghost" size="sm" onClick={signOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-border/50">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {stat.prefix}{stat.value}{stat.suffix}
                  </div>
                  {stat.trend && <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <ArrowUpRight className="w-3 h-3 text-success" />
                    {stat.trend} from last month
                  </p>}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* My Products */}
        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>My Products</CardTitle>
              <CardDescription>
                {products.length > 0
                  ? `You have ${products.length} product(s) in your store.`
                  : "No products yet. Add one to get started!"
                }
              </CardDescription>
            </div>
            <ProductDialog onProductCreated={loadDashboardData}>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create New Product
              </Button>
            </ProductDialog>
          </CardHeader>
          <CardContent>
            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Link to={`/product/${product.id}`} key={product.id}>
                    <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow">
                      <div className="aspect-video bg-muted flex items-center justify-center">
                        {product.assets?.file_path ? (
                          <img
                            src={supabase.storage.from('assets').getPublicUrl(product.assets.file_path).data.publicUrl}
                            alt={product.name}
                            className="object-cover w-full h-full"
                          />
                        ) : (
                          <ImageIcon className="w-12 h-12 text-muted-foreground" />
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-lg">{product.name}</h3>
                        <p className="text-muted-foreground text-sm">${(product.price / 100).toFixed(2)}</p>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Create Your First Product</h3>
                <p className="text-muted-foreground mb-4">
                  Bring your vision to life and start making an impact.
                </p>
                <ProductDialog onProductCreated={loadDashboardData}>
                  <Button variant="default">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                  </Button>
                </ProductDialog>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
