import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { 
  Heart, 
  Package, 
  Truck, 
  CheckCircle2, 
  MapPin,
  Clock,
  AlertCircle
} from "lucide-react";
import { format } from "date-fns";

interface TrackingEvent {
  id: string;
  status: string;
  description: string;
  location?: string;
  timestamp: string;
}

interface Shipment {
  id: string;
  tracking_number?: string;
  carrier: string;
  service_level: string;
  status: string;
  label_url?: string;
  estimated_delivery?: string;
}

interface Order {
  id: string;
  buyer_email: string;
  total: number;
  status: string;
  shipping_address: any;
  created_at: string;
}

export default function OrderTracking() {
  const { orderId } = useParams();
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [events, setEvents] = useState<TrackingEvent[]>([]);

  useEffect(() => {
    if (orderId) {
      loadTrackingData();
    }
  }, [orderId]);

  const loadTrackingData = async () => {
    setLoading(true);
    
    // Load order
    const { data: orderData } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();
    
    if (orderData) {
      setOrder(orderData);
      
      // Load shipment
      const { data: shipmentData } = await supabase
        .from("shipments")
        .select("*")
        .eq("order_id", orderId)
        .single();
      
      if (shipmentData) {
        setShipment(shipmentData);
        
        // Load tracking events
        const { data: eventsData } = await supabase
          .from("tracking_events")
          .select("*")
          .eq("shipment_id", shipmentData.id)
          .order("timestamp", { ascending: false });
        
        setEvents(eventsData || []);
      }
    }
    
    setLoading(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'label_created':
      case 'pending':
        return <Package className="h-6 w-6 text-muted-foreground" />;
      case 'picked_up':
      case 'in_transit':
        return <Truck className="h-6 w-6 text-primary" />;
      case 'out_for_delivery':
        return <MapPin className="h-6 w-6 text-secondary" />;
      case 'delivered':
        return <CheckCircle2 className="h-6 w-6 text-success" />;
      case 'exception':
      case 'returned':
        return <AlertCircle className="h-6 w-6 text-destructive" />;
      default:
        return <Clock className="h-6 w-6 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { variant: any; label: string }> = {
      pending: { variant: 'secondary', label: 'Pending' },
      paid: { variant: 'default', label: 'Paid' },
      processing: { variant: 'default', label: 'Processing' },
      label_created: { variant: 'default', label: 'Label Created' },
      picked_up: { variant: 'default', label: 'Picked Up' },
      in_transit: { variant: 'default', label: 'In Transit' },
      out_for_delivery: { variant: 'default', label: 'Out for Delivery' },
      delivered: { variant: 'default', label: 'Delivered' },
      exception: { variant: 'destructive', label: 'Exception' },
      cancelled: { variant: 'secondary', label: 'Cancelled' },
    };
    
    const info = statusMap[status] || { variant: 'secondary', label: status };
    return <Badge variant={info.variant}>{info.label}</Badge>;
  };

  if (loading) {
    return <LoadingSkeleton type="product" />;
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Order Not Found</h1>
          <p className="text-muted-foreground mb-6">The order you're looking for doesn't exist or has been removed.</p>
          <Button asChild>
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary fill-primary" />
            <span className="font-bold text-lg">DirectImpact</span>
            <span className="text-muted-foreground">→</span>
            <span className="text-sm text-muted-foreground">Order Tracking</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Order Summary */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>Order #{order.id.slice(0, 8).toUpperCase()}</CardTitle>
                <CardDescription>
                  Placed on {format(new Date(order.created_at), 'MMMM d, yyyy')}
                </CardDescription>
              </div>
              {getStatusBadge(order.status)}
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Shipping Address</h4>
                <p className="text-sm text-muted-foreground">
                  {order.shipping_address.firstName} {order.shipping_address.lastName}<br />
                  {order.shipping_address.address}<br />
                  {order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zip}
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Order Total</h4>
                <p className="text-2xl font-bold">${(order.total / 100).toFixed(2)}</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Email: {order.buyer_email}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Shipping Information */}
        {shipment ? (
          <>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Shipping Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Carrier</p>
                    <p className="font-medium">{shipment.carrier}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Service Level</p>
                    <p className="font-medium">{shipment.service_level}</p>
                  </div>
                  {shipment.tracking_number && (
                    <div className="md:col-span-2">
                      <p className="text-sm text-muted-foreground">Tracking Number</p>
                      <p className="font-mono font-medium">{shipment.tracking_number}</p>
                    </div>
                  )}
                  {shipment.estimated_delivery && (
                    <div className="md:col-span-2">
                      <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                      <p className="font-medium">
                        {format(new Date(shipment.estimated_delivery), 'EEEE, MMMM d, yyyy')}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Tracking Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Tracking Timeline</CardTitle>
                <CardDescription>
                  {events.length > 0 
                    ? `Last updated: ${format(new Date(events[0].timestamp), 'MMMM d, yyyy h:mm a')}`
                    : 'No tracking events yet'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {events.length > 0 ? (
                  <div className="space-y-6">
                    {events.map((event, index) => (
                      <div key={event.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="flex-shrink-0">
                            {getStatusIcon(event.status)}
                          </div>
                          {index < events.length - 1 && (
                            <div className="w-px h-full bg-border mt-2" />
                          )}
                        </div>
                        <div className="flex-1 pb-6">
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="font-medium">{event.description}</h4>
                            <span className="text-sm text-muted-foreground">
                              {format(new Date(event.timestamp), 'MMM d, h:mm a')}
                            </span>
                          </div>
                          {event.location && (
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {event.location}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>No Tracking Information Yet</AlertTitle>
                    <AlertDescription>
                      Your order is being processed. Tracking information will be available once your shipment is picked up by the carrier.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </>
        ) : (
          <Alert>
            <Package className="h-4 w-4" />
            <AlertTitle>Processing Order</AlertTitle>
            <AlertDescription>
              Your order is being prepared for shipment. Shipping information will be available soon.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
