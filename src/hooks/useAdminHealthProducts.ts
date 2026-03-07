import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface HealthProductData {
  name: string;
  category: string;
  price: number;
  original_price: number | null;
  description: string | null;
  image: string;
  in_stock: boolean;
  rating: number;
  reviews: number;
}

export const useAdminHealthProducts = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const createProduct = useMutation({
    mutationFn: async (data: HealthProductData) => {
      const { data: product, error } = await supabase
        .from("health_products")
        .insert([data])
        .select()
        .single();
      if (error) throw error;
      return product;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["health-products"] });
      toast({ title: "Product added", description: "The health product has been added successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Error adding product", description: error.message, variant: "destructive" });
    },
  });

  const updateProduct = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: HealthProductData }) => {
      const { data: product, error } = await supabase
        .from("health_products")
        .update(data)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return product;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["health-products"] });
      toast({ title: "Product updated", description: "The health product has been updated successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Error updating product", description: error.message, variant: "destructive" });
    },
  });

  const deleteProduct = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("health_products").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["health-products"] });
      toast({ title: "Product deleted", description: "The health product has been deleted successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Error deleting product", description: error.message, variant: "destructive" });
    },
  });

  return { createProduct, updateProduct, deleteProduct };
};
