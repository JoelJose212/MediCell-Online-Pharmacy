import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMedicines } from "@/hooks/useMedicines";
import { useHealthProducts } from "@/hooks/useHealthProducts";
import { Badge } from "@/components/ui/badge";
import { FileText, AlertTriangle, CheckCircle, XCircle, TrendingDown } from "lucide-react";

export const AdminReports = () => {
  const { data: medicines = [] } = useMedicines();
  const { data: healthProducts = [] } = useHealthProducts();
  const { data: contacts = [] } = useQuery({
    queryKey: ["report-contacts"],
    queryFn: async () => {
      const { data, error } = await supabase.from("contact_submissions").select("id, is_read, created_at");
      if (error) throw error;
      return data || [];
    },
  });

  const outOfStockMeds = medicines.filter((m) => !m.in_stock);
  const outOfStockHp = healthProducts.filter((p) => !p.in_stock);
  const lowRatedMeds = medicines.filter((m) => m.rating < 3);
  const lowRatedHp = healthProducts.filter((p) => p.rating < 3);
  const unreadContacts = contacts.filter((c) => !c.is_read);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Reports</h1>
        <p className="text-muted-foreground mt-1">Inventory and operational reports</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-destructive/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Out of Stock Items</CardTitle><XCircle className="h-4 w-4 text-destructive" /></CardHeader>
          <CardContent><div className="text-2xl font-bold text-destructive">{outOfStockMeds.length + outOfStockHp.length}</div><p className="text-xs text-muted-foreground mt-1">{outOfStockMeds.length} medicines, {outOfStockHp.length} health products</p></CardContent>
        </Card>
        <Card className="border-yellow-300/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Low Rated Products</CardTitle><TrendingDown className="h-4 w-4 text-yellow-500" /></CardHeader>
          <CardContent><div className="text-2xl font-bold text-yellow-600">{lowRatedMeds.length + lowRatedHp.length}</div><p className="text-xs text-muted-foreground mt-1">Products rated below 3.0</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Unread Messages</CardTitle><FileText className="h-4 w-4 text-primary" /></CardHeader>
          <CardContent><div className="text-2xl font-bold">{unreadContacts.length}</div><p className="text-xs text-muted-foreground mt-1">of {contacts.length} total messages</p></CardContent>
        </Card>
      </div>

      {/* Out of Stock Report */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-destructive" /> Out of Stock Report</CardTitle></CardHeader>
        <CardContent>
          {outOfStockMeds.length + outOfStockHp.length === 0 ? (
            <div className="text-center py-6"><CheckCircle className="h-10 w-10 text-green-500 mx-auto mb-2" /><p className="text-muted-foreground">All products are in stock!</p></div>
          ) : (
            <div className="space-y-2">
              {outOfStockMeds.map((m) => (
                <div key={m.id} className="flex items-center justify-between p-3 rounded-lg bg-destructive/5 border border-destructive/20">
                  <span className="font-medium text-sm">{m.name}</span>
                  <div className="flex items-center gap-2"><Badge variant="secondary">Medicine</Badge><Badge variant="destructive">Out of Stock</Badge></div>
                </div>
              ))}
              {outOfStockHp.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-destructive/5 border border-destructive/20">
                  <span className="font-medium text-sm">{p.name}</span>
                  <div className="flex items-center gap-2"><Badge variant="secondary">Health Product</Badge><Badge variant="destructive">Out of Stock</Badge></div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Low Rated Report */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><TrendingDown className="h-5 w-5 text-yellow-500" /> Low Rated Products (Below 3.0)</CardTitle></CardHeader>
        <CardContent>
          {lowRatedMeds.length + lowRatedHp.length === 0 ? (
            <div className="text-center py-6"><CheckCircle className="h-10 w-10 text-green-500 mx-auto mb-2" /><p className="text-muted-foreground">All products have good ratings!</p></div>
          ) : (
            <div className="space-y-2">
              {[...lowRatedMeds.map((m) => ({ ...m, type: "Medicine" })), ...lowRatedHp.map((p) => ({ ...p, type: "Health Product" }))].map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 border border-yellow-200 dark:bg-yellow-900/10 dark:border-yellow-800/30">
                  <span className="font-medium text-sm">{item.name}</span>
                  <div className="flex items-center gap-2"><Badge variant="secondary">{item.type}</Badge><span className="text-sm">{item.rating} ⭐</span></div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
