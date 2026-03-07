import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, ShoppingBag, IndianRupee, Loader2 } from "lucide-react";
import { format } from "date-fns";

export const AdminCustomers = () => {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["admin-customers"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("user_id, shipping_name, shipping_phone, shipping_city, total, created_at")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
  });

  // Aggregate customers from orders
  const customerMap = new Map<string, { name: string; phone: string; city: string; orderCount: number; totalSpent: number; lastOrder: string }>();
  orders.forEach((o) => {
    const existing = customerMap.get(o.user_id);
    if (existing) {
      existing.orderCount++;
      existing.totalSpent += Number(o.total);
    } else {
      customerMap.set(o.user_id, {
        name: o.shipping_name, phone: o.shipping_phone, city: o.shipping_city,
        orderCount: 1, totalSpent: Number(o.total), lastOrder: o.created_at,
      });
    }
  });
  const customers = Array.from(customerMap.entries()).map(([id, data]) => ({ id, ...data }));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Customers</h1>
        <p className="text-muted-foreground mt-1">View customer information from orders</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Customers</CardTitle><Users className="h-4 w-4 text-primary" /></CardHeader><CardContent><div className="text-2xl font-bold">{customers.length}</div></CardContent></Card>
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle><ShoppingBag className="h-4 w-4 text-primary" /></CardHeader><CardContent><div className="text-2xl font-bold">{orders.length}</div></CardContent></Card>
        <Card><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle><IndianRupee className="h-4 w-4 text-primary" /></CardHeader><CardContent><div className="text-2xl font-bold">₹{customers.reduce((s, c) => s + c.totalSpent, 0).toLocaleString()}</div></CardContent></Card>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>City</TableHead>
              <TableHead className="text-center">Orders</TableHead>
              <TableHead className="text-right">Total Spent</TableHead>
              <TableHead>Last Order</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8"><Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" /></TableCell></TableRow>
            ) : customers.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No customers yet</TableCell></TableRow>
            ) : (
              customers.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell className="text-sm">{c.phone}</TableCell>
                  <TableCell>{c.city}</TableCell>
                  <TableCell className="text-center"><Badge variant="secondary">{c.orderCount}</Badge></TableCell>
                  <TableCell className="text-right font-medium">₹{c.totalSpent.toLocaleString()}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{format(new Date(c.lastOrder), "dd MMM yyyy")}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
