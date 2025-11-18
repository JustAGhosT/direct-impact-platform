import { supabase } from "@/integrations/supabase/client";
import { Product } from "@/types";

export const productService = {
  async create(data: Omit<Product, 'id' | 'created_at' | 'updated_at' | 'availability'>) {
    const { data: product, error } = await supabase
      .from("products")
      .insert({ ...data, availability: true })
      .select()
      .single();

    if (error) throw error;
    return product;
  },

  async getById(productId: string) {
    const { data, error } = await supabase
      .from("products")
      .select("*, assets(*)")
      .eq("id", productId)
      .single();

    if (error) throw error;
    return data;
  },

  async getByStoreId(storeId: string) {
    const { data, error } = await supabase
      .from("products")
      .select("*, assets(*)")
      .eq("store_id", storeId);

    if (error) throw error;
    return data || [];
  },

  async update(productId: string, data: Partial<Product>) {
    const { data: updated, error } = await supabase
      .from("products")
      .update(data)
      .eq("id", productId)
      .select()
      .single();

    if (error) throw error;
    return updated;
  },

  async delete(productId: string) {
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", productId);

    if (error) throw error;
  },
};
