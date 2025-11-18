import { supabase } from "@/integrations/supabase/client";
import { STORAGE_BUCKETS, VALIDATION } from "@/lib/constants";

export const storageService = {
  async uploadAsset(organizationId: string, file: File, fileName: string) {
    // Validate file type
    if (!VALIDATION.ALLOWED_IMAGE_TYPES.includes(file.type)) {
      throw new Error(`Invalid file type. Allowed types: ${VALIDATION.ALLOWED_IMAGE_TYPES.join(', ')}`);
    }

    // Validate file size
    if (file.size > VALIDATION.MAX_FILE_SIZE) {
      throw new Error(`File size too large. Maximum size: ${VALIDATION.MAX_FILE_SIZE / 1024 / 1024}MB`);
    }

    const filePath = `${organizationId}/${fileName}`;
    
    const { error } = await supabase.storage
      .from(STORAGE_BUCKETS.ASSETS)
      .upload(filePath, file);

    if (error) throw error;
    
    return filePath;
  },

  async uploadKycDocument(organizationId: string, file: File, documentType: string) {
    const filePath = `${organizationId}/${documentType}_${file.name}`;
    
    const { error } = await supabase.storage
      .from(STORAGE_BUCKETS.KYC_DOCUMENTS)
      .upload(filePath, file);

    if (error) throw error;
    
    return filePath;
  },

  getPublicUrl(bucket: string, filePath: string) {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);
    
    return data.publicUrl;
  },

  async deleteFile(bucket: string, filePath: string) {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) throw error;
  },

  async listFiles(bucket: string, path: string) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(path);

    if (error) throw error;
    return data || [];
  },
};
