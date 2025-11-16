import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Heart,
  TrendingUp,
  DollarSign,
  Package,
  Truck,
  Clock,
  CheckCircle2,
  AlertCircle,
  Download,
  ExternalLink,
  RefreshCw,
} from "lucide-react";

const Dashboard = () => {
  // Mock data - would come from API
  const stats = {
    totalRaised: 48750,
    ordersToday: 23,
    activeShipments: 47,
    avgDeliveryTime: "3.2 days",
  };

  const recentOrders = [
    {
      id: "ORD-1234",
      amount: 45.00,
      net: 28.50,
      status: "delivered",
      timestamp: "2 hours ago",
      tracking: "1Z999AA10123456784",
    },
    {
      id: "ORD-1235",
      amount: 32.00,
      net: 19.00,
      status: "in_transit",
      timestamp: "5 hours ago",
      tracking: "1Z999AA10123456785",
    },
    {
      id: "ORD-1236",
      amount: 58.00,
      net: 38.00,
      status: "print",
      timestamp: "8 hours ago",
      tracking: "pending",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-success/10 text-success border-success/20";
      case "in_transit":
        return "bg-primary/10 text-primary border-primary/20";
      case "print":
        return "bg-secondary/10 text-secondary-foreground border-secondary/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle2 className="h-4 w-4" />;
      case "in_transit":
        return <Truck className="h-4 w-4" />;
      case "print":
        return <Package className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="h-8 w-8 text-primary fill-primary" />
              <div>
                <h1 className="text-xl font-bold">Ukraine Relief Fund</h1>
                <p className="text-sm text-muted-foreground">Organization Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button variant="hero" size="sm" className="gap-2">
                <ExternalLink className="h-4 w-4" />
                View Store
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Raised</p>
                <h3 className="text-3xl font-bold text-primary">
                  ${stats.totalRaised.toLocaleString()}
                </h3>
              </div>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="text-success">+12% from last month</span>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Orders Today</p>
                <h3 className="text-3xl font-bold">{stats.ordersToday}</h3>
              </div>
              <div className="h-12 w-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                <Package className="h-6 w-6 text-secondary-foreground" />
              </div>
            </div>
            <Progress value={68} className="h-2" />
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Shipments</p>
                <h3 className="text-3xl font-bold">{stats.activeShipments}</h3>
              </div>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Truck className="h-6 w-6 text-primary" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">99.8% on-time rate</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Delivery</p>
                <h3 className="text-3xl font-bold">{stats.avgDeliveryTime}</h3>
              </div>
              <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-success" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">14% faster than target</p>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList>
            <TabsTrigger value="orders">Recent Orders</TabsTrigger>
            <TabsTrigger value="payouts">Payouts</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">Recent Orders</h2>
                <p className="text-muted-foreground">Real-time order and fulfillment tracking</p>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>

            <div className="space-y-3">
              {recentOrders.map((order) => (
                <Card key={order.id} className="p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="font-mono font-semibold">{order.id}</h3>
                        <Badge className={getStatusColor(order.status)}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(order.status)}
                            {order.status.replace("_", " ")}
                          </span>
                        </Badge>
                        <span className="text-sm text-muted-foreground">{order.timestamp}</span>
                      </div>

                      <div className="grid md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
                          <p className="font-semibold">${order.amount.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Net Proceeds</p>
                          <p className="font-semibold text-success">${order.net.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Tracking</p>
                          <p className="font-mono text-sm">
                            {order.tracking === "pending" ? (
                              <span className="text-muted-foreground">Pending</span>
                            ) : (
                              <Button variant="link" className="h-auto p-0 text-primary">
                                {order.tracking.substring(0, 16)}...
                              </Button>
                            )}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">View Details</Button>
                          {order.tracking !== "pending" && (
                            <Button variant="outline" size="sm" className="gap-1">
                              <ExternalLink className="h-3 w-3" />
                              Track
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="p-6 bg-muted/30 border-dashed">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-semibold">All transactions are auditable</p>
                  <p className="text-sm text-muted-foreground">
                    Every order includes a complete audit trail from payment to delivery
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="payouts">
            <Card className="p-8 text-center">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Payout History</h3>
              <p className="text-muted-foreground mb-4">
                View all instant payouts with complete transaction details
              </p>
              <Button variant="hero">View Payout Details</Button>
            </Card>
          </TabsContent>

          <TabsContent value="products">
            <Card className="p-8 text-center">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Product Catalog</h3>
              <p className="text-muted-foreground mb-4">
                Manage your products, designs, and pricing
              </p>
              <Button variant="hero">Manage Products</Button>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card className="p-8 text-center">
              <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Analytics & Insights</h3>
              <p className="text-muted-foreground mb-4">
                Deep dive into performance metrics and trends
              </p>
              <Button variant="hero">View Analytics</Button>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
