import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { 
  Heart, 
  DollarSign, 
  Package, 
  TrendingUp, 
  LogOut,
  Plus,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Truck
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const { toast } = useToast();
  const [organization, setOrganization] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    } else if (user) {
      loadDashboardData();
    }
  }, [user, authLoading, navigate]);

  const loadDashboardData = async () => {
    if (!user) return;

    const { data: org } = await supabase
      .from("organizations")
      .select("*")
      .eq("created_by", user.id)
      .single();

    if (!org) {
      navigate("/onboarding");
      return;
    }

    setOrganization(org);

    const { data: orderData } = await supabase
      .from("orders")
      .select(`
        *,
        shipments (*)
      `)
      .eq("organization_id", org.id)
      .order("created_at", { ascending: false })
      .limit(10);

    setOrders(orderData || []);
    setLoading(false);
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any, icon: any }> = {
      pending: { variant: "secondary", icon: Clock },
      processing: { variant: "default", icon: Package },
      shipped: { variant: "default", icon: Truck },
      delivered: { variant: "default", icon: CheckCircle2 },
      cancelled: { variant: "destructive", icon: Clock },
    };

    const config = variants[status] || variants.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant as any} className="gap-1">
        <Icon className="w-3 h-3" />
        {status}
      </Badge>
    );
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const stats = [
    {
      title: "Total Raised",
      value: orders.reduce((sum, order) => sum + parseFloat(order.total || 0), 0).toFixed(2),
      icon: DollarSign,
      trend: "+12.3%",
      prefix: "$"
    },
    {
      title: "Orders",
      value: orders.length.toString(),
      icon: Package,
      trend: "+8.1%"
    },
    {
      title: "Products",
      value: "0",
      icon: Heart,
      trend: "0"
    },
    {
      title: "Impact Score",
      value: "98.5",
      icon: TrendingUp,
      trend: "+2.1%",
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
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <ArrowUpRight className="w-3 h-3 text-success" />
                    {stat.trend} from last month
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-border/50 hover:shadow-elegant transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add Product
              </CardTitle>
              <CardDescription>
                Create a new product for your store
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-border/50 hover:shadow-elegant transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Setup Payouts
              </CardTitle>
              <CardDescription>
                Configure your payout methods
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-border/50 hover:shadow-elegant transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                View Analytics
              </CardTitle>
              <CardDescription>
                Track your impact and performance
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Recent Orders */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>
              {orders.length > 0 
                ? `${orders.length} orders received`
                : "No orders yet. Start promoting your store!"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div 
                    key={order.id} 
                    className="flex items-center justify-between p-4 border border-border/50 rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Package className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Order #{order.id.slice(0, 8)}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-semibold">${order.total}</p>
                        <p className="text-sm text-muted-foreground">
                          {order.items?.length || 0} items
                        </p>
                      </div>
                      {getStatusBadge(order.status)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No orders yet</h3>
                <p className="text-muted-foreground mb-4">
                  Add products and start promoting your store to receive orders
                </p>
                <Button variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Product
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
