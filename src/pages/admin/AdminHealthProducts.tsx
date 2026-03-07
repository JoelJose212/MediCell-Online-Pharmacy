import { useState } from "react";
import { useHealthProducts, HealthProduct } from "@/hooks/useHealthProducts";
import { useAdminHealthProducts } from "@/hooks/useAdminHealthProducts";
import { HealthProductForm } from "@/components/admin/HealthProductForm";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, Search, MoreHorizontal, Pencil, Trash2, Loader2 } from "lucide-react";

export const AdminHealthProducts = () => {
  const { data: products = [], isLoading } = useHealthProducts();
  const { createProduct, updateProduct, deleteProduct } = useAdminHealthProducts();

  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<HealthProduct | null>(null);

  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreate = () => { setSelected(null); setFormOpen(true); };
  const handleEdit = (p: HealthProduct) => { setSelected(p); setFormOpen(true); };
  const handleDelete = (p: HealthProduct) => { setSelected(p); setDeleteOpen(true); };

  const handleFormSubmit = async (data: any) => {
    if (selected) await updateProduct.mutateAsync({ id: selected.id, data });
    else await createProduct.mutateAsync(data);
    setFormOpen(false);
    setSelected(null);
  };

  const handleDeleteConfirm = async () => {
    if (selected) {
      await deleteProduct.mutateAsync(selected.id);
      setDeleteOpen(false);
      setSelected(null);
    }
  };

  const isImage = (str: string) => str.startsWith("http") || str.startsWith("/");

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Health Products</h1>
          <p className="text-muted-foreground mt-1">Manage your health product inventory</p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4 mr-2" /> Add Product
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search health products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-center">Stock</TableHead>
              <TableHead className="text-center">Rating</TableHead>
              <TableHead className="w-16"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={7} className="text-center py-8"><Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" /></TableCell></TableRow>
            ) : filtered.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">{searchQuery ? "No products found matching your search" : "No health products yet. Add your first one!"}</TableCell></TableRow>
            ) : (
              filtered.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
                      {isImage(product.image) ? <img src={product.image} alt={product.name} className="w-full h-full object-cover" /> : <span className="text-lg">{product.image}</span>}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell><Badge variant="secondary">{product.category}</Badge></TableCell>
                  <TableCell className="text-right">
                    <span className="font-medium">₹{product.price}</span>
                    {product.original_price && <span className="text-xs text-muted-foreground line-through ml-2">₹{product.original_price}</span>}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={product.in_stock ? "default" : "destructive"}>{product.in_stock ? "In Stock" : "Out"}</Badge>
                  </TableCell>
                  <TableCell className="text-center"><span className="text-sm">{product.rating} ⭐</span></TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(product)}><Pencil className="h-4 w-4 mr-2" /> Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(product)} className="text-destructive focus:text-destructive"><Trash2 className="h-4 w-4 mr-2" /> Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <HealthProductForm open={formOpen} onOpenChange={setFormOpen} product={selected} onSubmit={handleFormSubmit} isLoading={createProduct.isPending || updateProduct.isPending} />
      <DeleteConfirmDialog open={deleteOpen} onOpenChange={setDeleteOpen} onConfirm={handleDeleteConfirm} title="Delete Health Product" description={`Are you sure you want to delete "${selected?.name}"? This action cannot be undone.`} isLoading={deleteProduct.isPending} />
    </div>
  );
};
