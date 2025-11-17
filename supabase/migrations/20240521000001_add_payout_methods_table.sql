-- Create payout_methods table
CREATE TABLE payout_methods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id),
  method_type TEXT NOT NULL, -- 'crypto' or 'bank'
  details JSONB NOT NULL, -- For crypto: { "address": "...", "network": "..." }, For bank: { "token": "..." }
  is_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
