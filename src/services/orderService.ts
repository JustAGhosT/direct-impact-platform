import { supabase } from "@/integrations/supabase/client";
import { Order, OrderItem, Shipment, TrackingEvent } from "@/types";

export const orderService = {
  async create(orderData: Omit<Order, 'id' | 'created_at' | 'updated_at'>, items: Omit<OrderItem, 'id' | 'order_id' | 'created_at'>[]) {
    // Create order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert(orderData)
      .select()
      .single();

    if (orderError) throw orderError;

    // Create order items
    const orderItems = items.map(item => ({
      ...item,
      order_id: order.id,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItems);

    if (itemsError) throw itemsError;

    return order;
  },

  async getById(orderId: string) {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (error) throw error;
    return data;
  },

  async getByOrganization(organizationId: string) {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("organization_id", organizationId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async updateStatus(orderId: string, status: string) {
    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", orderId);

    if (error) throw error;
  },
};

export const shipmentService = {
  async create(shipmentData: Omit<Shipment, 'id' | 'created_at' | 'updated_at' | 'events'>) {
    const { data, error } = await supabase
      .from("shipments")
      .insert(shipmentData)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getByOrderId(orderId: string) {
    const { data, error } = await supabase
      .from("shipments")
      .select("*")
      .eq("order_id", orderId)
      .single();

    if (error) throw error;
    return data;
  },

  async addTrackingEvent(eventData: Omit<TrackingEvent, 'id'>) {
    const { data, error } = await supabase
      .from("tracking_events")
      .insert(eventData)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getTrackingEvents(shipmentId: string) {
    const { data, error } = await supabase
      .from("tracking_events")
      .select("*")
      .eq("shipment_id", shipmentId)
      .order("timestamp", { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async updateStatus(shipmentId: string, status: string) {
    const { error } = await supabase
      .from("shipments")
      .update({ status })
      .eq("id", shipmentId);

    if (error) throw error;
  },
};
