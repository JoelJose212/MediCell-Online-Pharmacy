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

export const useHealthProductCategories = (products: HealthProduct[]) => {
  const uniqueCategories = products.reduce((acc, p) => {
    acc.add(p.category);
    return acc;
  }, new Set<string>());
  return ["All", ...Array.from(uniqueCategories)];
};

export const fetchHealthProducts = async (supabase: any): Promise<HealthProduct[]> => {
  const { data, error } = await supabase
    .from("health_products")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
};
