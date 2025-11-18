import { supabase } from "@/integrations/supabase/client";
import { Organization } from "@/types";

export const organizationService = {
  async create(data: Omit<Organization, 'id' | 'created_at' | 'updated_at' | 'kyc_status'>) {
    const { data: organization, error } = await supabase
      .from("organizations")
      .insert(data)
      .select()
      .single();

    if (error) throw error;
    return organization;
  },

  async getByUserId(userId: string) {
    const { data, error } = await supabase
      .from("organizations")
      .select("*, stores(*, products(*, assets(*)))")
      .eq("created_by", userId)
      .single();

    if (error) throw error;
    return data;
  },

  async updateKycStatus(organizationId: string, status: string) {
    const { error } = await supabase
      .from("organizations")
      .update({ kyc_status: status })
      .eq("id", organizationId);

    if (error) throw error;
  },

  async update(organizationId: string, data: Partial<Organization>) {
    const { data: updated, error } = await supabase
      .from("organizations")
      .update(data)
      .eq("id", organizationId)
      .select()
      .single();

    if (error) throw error;
    return updated;
  },
};
