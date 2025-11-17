-- Add kyc_status to organizations table
ALTER TABLE organizations
ADD COLUMN kyc_status TEXT DEFAULT 'not_started';

-- Create kyc_documents table
CREATE TABLE kyc_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id),
  file_path TEXT NOT NULL,
  document_type TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create a storage bucket for kyc documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('kyc_documents', 'kyc_documents', FALSE);
