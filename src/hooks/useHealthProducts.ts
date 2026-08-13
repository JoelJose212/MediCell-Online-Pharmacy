import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { fetchHealthProducts, type HealthProduct, useHealthProductCategories } from "@/utils/healthProductUtils";

export type { HealthProduct };
export { useHealthProductCategories };

export const useHealthProducts = () => {
  return useQuery({
    queryKey: ["health-products"],
    queryFn: () => fetchHealthProducts(supabase),
  });
};
