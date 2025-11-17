-- Create orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id),
  buyer_email TEXT NOT NULL,
  shipping_address JSONB NOT NULL,
  total INTEGER NOT NULL, -- in cents
  status TEXT NOT NULL DEFAULT 'pending', -- e.g., pending, paid, processing, shipped, delivered, cancelled
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create order_items table
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price INTEGER NOT NULL, -- price per item in cents at time of purchase
  created_at TIMESTAMPTZ DEFAULT NOW()
);
