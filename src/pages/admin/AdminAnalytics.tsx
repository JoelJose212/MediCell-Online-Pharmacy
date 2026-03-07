import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMedicines } from "@/hooks/useMedicines";
import { useHealthProducts } from "@/hooks/useHealthProducts";
import { BarChart3, Pill, HeartPulse, Package, IndianRupee, TrendingUp, Star } from "lucide-react";

export const AdminAnalytics = () => {
  const { data: medicines = [] } = useMedicines();
  const { data: healthProducts = [] } = useHealthProducts();
  const { data: orders = [] } = useQuery({
    queryKey: ["analytics-orders"],
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("total, status, created_at");
      if (error) throw error;
      return data || [];
    },
  });

  const totalProducts = medicines.length + healthProducts.length;
  const totalRevenue = orders.reduce((s, o) => s + Number(o.total), 0);
  const avgOrderValue = orders.length ? totalRevenue / orders.length : 0;
  const medCategories = [...new Set(medicines.map((m) => m.category))].length;
  const hpCategories = [...new Set(healthProducts.map((p) => p.category))].length;
  const avgMedRating = medicines.length ? (medicines.reduce((s, m) => s + m.rating, 0) / medicines.length).toFixed(1) : "0";
  const avgHpRating = healthProducts.length ? (healthProducts.reduce((s, p) => s + p.rating, 0) / healthProducts.length).toFixed(1) : "0";

  const topMedicines = [...medicines].sort((a, b) => b.reviews - a.reviews).slice(0, 5);
  const topHealthProducts = [...healthProducts].sort((a, b) => b.reviews - a.reviews).slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground mt-1">Overview of store performance and product insights</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle><Package className="h-4 w-4 text-primary" /></CardHeader><CardContent><div className="text-2xl font-bold">{totalProducts}</div><p className="text-xs text-muted-foreground mt-1">{medicines.length} medicines, {healthProducts.length} health products</p></CardContent></Card>
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle><IndianRupee className="h-4 w-4 text-primary" /></CardHeader><CardContent><div className="text-2xl font-bold">₹{totalRevenue.toLocaleString()}</div><p className="text-xs text-muted-foreground mt-1">{orders.length} orders</p></CardContent></Card>
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Avg Order Value</CardTitle><TrendingUp className="h-4 w-4 text-primary" /></CardHeader><CardContent><div className="text-2xl font-bold">₹{avgOrderValue.toFixed(0)}</div></CardContent></Card>
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Categories</CardTitle><BarChart3 className="h-4 w-4 text-primary" /></CardHeader><CardContent><div className="text-2xl font-bold">{medCategories + hpCategories}</div><p className="text-xs text-muted-foreground mt-1">{medCategories} medicine, {hpCategories} health</p></CardContent></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Pill className="h-5 w-5 text-primary" /> Top Medicines by Reviews</CardTitle></CardHeader>
          <CardContent>
            {topMedicines.length === 0 ? <p className="text-muted-foreground text-sm">No medicines yet</p> : (
              <div className="space-y-3">
                {topMedicines.map((m, i) => (
                  <div key={m.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-muted-foreground w-5">{i + 1}.</span>
                      <span className="text-sm font-medium">{m.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm">{m.rating}</span>
                      <span className="text-xs text-muted-foreground">({m.reviews})</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><HeartPulse className="h-5 w-5 text-primary" /> Top Health Products by Reviews</CardTitle></CardHeader>
          <CardContent>
            {topHealthProducts.length === 0 ? <p className="text-muted-foreground text-sm">No health products yet</p> : (
              <div className="space-y-3">
                {topHealthProducts.map((p, i) => (
                  <div key={p.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-muted-foreground w-5">{i + 1}.</span>
                      <span className="text-sm font-medium">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm">{p.rating}</span>
                      <span className="text-xs text-muted-foreground">({p.reviews})</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Medicine Ratings</CardTitle></CardHeader>
          <CardContent><div className="text-center py-4"><div className="text-4xl font-bold">{avgMedRating} ⭐</div><p className="text-muted-foreground mt-1">Average across {medicines.length} medicines</p></div></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Health Product Ratings</CardTitle></CardHeader>
          <CardContent><div className="text-center py-4"><div className="text-4xl font-bold">{avgHpRating} ⭐</div><p className="text-muted-foreground mt-1">Average across {healthProducts.length} health products</p></div></CardContent>
        </Card>
      </div>
    </div>
  );
};
