import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Medicine {
  id: string;
  name: string;
  category: string;
  price: number;
  original_price: number | null;
  rating: number;
  reviews: number;
  image: string;
  in_stock: boolean;
  prescription: boolean;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export const useMedicines = () => {
  return useQuery({
    queryKey: ["medicines"],
    queryFn: async (): Promise<Medicine[]> => {
      const { data, error } = await supabase
        .from("medicines")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) {
        throw new Error(error.message);
      }

      return data || [];
    },
  });
};

export const useCategories = (medicines: Medicine[]) => {
  const categories = ["All", ...new Set(medicines.map((m) => m.category))];
  return categories;
};
