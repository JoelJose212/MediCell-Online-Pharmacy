import { useMedicines } from "@/hooks/useMedicines";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Pill, 
  Package, 
  DollarSign, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

export const AdminDashboard = () => {
  const { data: medicines = [], isLoading } = useMedicines();

  const stats = {
    totalMedicines: medicines.length,
    inStock: medicines.filter((m) => m.in_stock).length,
    outOfStock: medicines.filter((m) => !m.in_stock).length,
    prescriptionRequired: medicines.filter((m) => m.prescription).length,
    totalValue: medicines.reduce((sum, m) => sum + m.price, 0),
    avgRating: medicines.length > 0 
      ? (medicines.reduce((sum, m) => sum + m.rating, 0) / medicines.length).toFixed(1)
      : "0",
  };

  const categories = [...new Set(medicines.map((m) => m.category))];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of your medicine inventory
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Medicines
            </CardTitle>
            <Pill className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? "..." : stats.totalMedicines}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Across {categories.length} categories
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              In Stock
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {isLoading ? "..." : stats.inStock}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {stats.outOfStock} out of stock
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Rx Required
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {isLoading ? "..." : stats.prescriptionRequired}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Prescription medicines
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg. Rating
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgRating} ⭐</div>
            <p className="text-xs text-muted-foreground mt-1">
              Customer satisfaction
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity / Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Categories Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {categories.slice(0, 6).map((category) => {
                const count = medicines.filter((m) => m.category === category).length;
                const percentage = ((count / medicines.length) * 100).toFixed(0);
                return (
                  <div key={category} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm font-medium">{category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{count}</span>
                      <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Low Stock Alert</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.outOfStock > 0 ? (
              <div className="space-y-3">
                {medicines
                  .filter((m) => !m.in_stock)
                  .slice(0, 5)
                  .map((medicine) => (
                    <div
                      key={medicine.id}
                      className="flex items-center justify-between p-2 rounded-lg bg-destructive/5 border border-destructive/20"
                    >
                      <span className="text-sm font-medium">{medicine.name}</span>
                      <span className="text-xs text-destructive font-medium px-2 py-1 rounded bg-destructive/10">
                        Out of Stock
                      </span>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
                <p className="text-muted-foreground">All medicines are in stock!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
