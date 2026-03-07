import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface HealthProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  original_price: number | null;
  rating: number;
  reviews: number;
  image: string;
  in_stock: boolean;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export const useHealthProducts = () => {
  return useQuery({
    queryKey: ["health-products"],
    queryFn: async (): Promise<HealthProduct[]> => {
      const { data, error } = await supabase
        .from("health_products")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) {
        throw new Error(error.message);
      }

      return data || [];
    },
  });
};

export const useHealthProductCategories = (products: HealthProduct[]) => {
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  return categories;
};
