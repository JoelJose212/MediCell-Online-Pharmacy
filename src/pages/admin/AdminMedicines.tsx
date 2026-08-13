import { useState } from "react";
import { useMedicines, Medicine } from "@/hooks/useMedicines";
import { useAdminMedicines } from "@/hooks/useAdminMedicines";
import { MedicineForm, MedicineFormData } from "@/components/admin/MedicineForm";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, Search, MoreHorizontal, Pencil, Trash2, Loader2 } from "lucide-react";

export const AdminMedicines = () => {
  const { data: medicines = [], isLoading } = useMedicines();
  const { createMedicine, updateMedicine, deleteMedicine } = useAdminMedicines();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);

  const filteredMedicines = medicines.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreate = () => {
    setSelectedMedicine(null);
    setFormOpen(true);
  };

  const handleEdit = (medicine: Medicine) => {
    setSelectedMedicine(medicine);
    setFormOpen(true);
  };

  const handleDelete = (medicine: Medicine) => {
    setSelectedMedicine(medicine);
    setDeleteOpen(true);
  };

  const handleFormSubmit = async (data: MedicineFormData) => {
    if (selectedMedicine) {
      await updateMedicine.mutateAsync({ id: selectedMedicine.id, data });
    } else {
      await createMedicine.mutateAsync(data);
    }
    setFormOpen(false);
    setSelectedMedicine(null);
  };

  const handleDeleteConfirm = async () => {
    if (selectedMedicine) {
      await deleteMedicine.mutateAsync(selectedMedicine.id);
      setDeleteOpen(false);
      setSelectedMedicine(null);
    }
  };

  const isImage = (str: string) => str.startsWith("http") || str.startsWith("/");

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Medicines</h1>
          <p className="text-muted-foreground mt-1">
            Manage your medicine inventory
          </p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4 mr-2" />
          Add Medicine
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search medicines..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-center">Stock</TableHead>
              <TableHead className="text-center">Rx</TableHead>
              <TableHead className="text-center">Rating</TableHead>
              <TableHead className="w-16"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                </TableCell>
              </TableRow>
            ) : filteredMedicines.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  {searchQuery ? "No medicines found matching your search" : "No medicines yet. Add your first one!"}
                </TableCell>
              </TableRow>
            ) : (
              filteredMedicines.map((medicine) => (
                <TableRow key={medicine.id}>
                  <TableCell>
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
                      {isImage(medicine.image) ? (
                        <img
                          src={medicine.image}
                          alt={medicine.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-lg">{medicine.image}</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{medicine.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{medicine.category}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div>
                      <span className="font-medium">₹{medicine.price}</span>
                      {medicine.original_price && (
                        <span className="text-xs text-muted-foreground line-through ml-2">
                          ₹{medicine.original_price}
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={medicine.in_stock ? "default" : "destructive"}>
                      {medicine.in_stock ? "In Stock" : "Out"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    {medicine.prescription && (
                      <Badge variant="outline" className="text-orange-600 border-orange-300">
                        Rx
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-sm">{medicine.rating} ⭐</span>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(medicine)}>
                          <Pencil className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDelete(medicine)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Medicine Form Modal */}
      <MedicineForm
        open={formOpen}
        onOpenChange={setFormOpen}
        medicine={selectedMedicine}
        onSubmit={handleFormSubmit}
        isLoading={createMedicine.isPending || updateMedicine.isPending}
      />

      {/* Delete Confirmation */}
      <DeleteConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={handleDeleteConfirm}
        title="Delete Medicine"
        description={`Are you sure you want to delete "${selectedMedicine?.name}"? This action cannot be undone.`}
        isLoading={deleteMedicine.isPending}
      />
    </div>
  );
};
