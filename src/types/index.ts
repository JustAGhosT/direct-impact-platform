// Core domain types for DirectImpact Platform

export interface Organization {
  id: string;
  name: string;
  country: string;
  description: string;
  website?: string;
  kyc_status: 'not_started' | 'pending' | 'approved' | 'rejected';
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface Store {
  id: string;
  organization_id: string;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface Asset {
  id: string;
  organization_id: string;
  name: string;
  file_path: string;
  file_type: string;
  license_type: 'exclusive' | 'non-exclusive' | 'public-domain';
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  store_id: string;
  asset_id: string;
  name: string;
  description?: string;
  product_type: string;
  price: number; // in cents
  availability: boolean;
  created_at: string;
  updated_at: string;
  assets?: Asset;
}

export interface ShippingAddress {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country?: string;
}

export interface Order {
  id: string;
  organization_id: string;
  buyer_email: string;
  shipping_address: ShippingAddress;
  total: number; // in cents
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number; // in cents
  created_at: string;
}

export interface KYCDocument {
  id: string;
  organization_id: string;
  file_path: string;
  document_type: 'identity' | 'address' | 'registration';
  created_at: string;
  updated_at: string;
}

export interface PayoutMethod {
  id: string;
  organization_id: string;
  method_type: 'crypto' | 'bank';
  details: Record<string, any>;
  verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface ShippingProfile {
  id: string;
  organization_id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface ShippingZone {
  id: string;
  shipping_profile_id: string;
  name: string;
  countries: string[];
  created_at: string;
}

export interface ShippingRate {
  id: string;
  shipping_zone_id: string;
  name: string;
  price: number; // in cents
  created_at: string;
}

export interface CartItem extends Product {
  quantity?: number;
}

export interface TrackingEvent {
  id: string;
  shipment_id: string;
  status: 'label_created' | 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'exception' | 'returned';
  description: string;
  location?: string;
  timestamp: string;
  carrier_code?: string;
}

export interface Shipment {
  id: string;
  order_id: string;
  tracking_number?: string;
  carrier: string;
  service_level: string;
  status: string;
  label_url?: string;
  events: TrackingEvent[];
  created_at: string;
  updated_at: string;
}
