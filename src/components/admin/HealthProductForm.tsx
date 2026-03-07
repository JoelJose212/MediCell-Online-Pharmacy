import { useState, useEffect } from "react";
import { z } from "zod";
import { HealthProduct } from "@/hooks/useHealthProducts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  category: z.string().trim().min(1, "Category is required").max(100),
  price: z.number().positive("Price must be positive"),
  original_price: z.number().positive().nullable(),
  description: z.string().trim().max(1000).nullable(),
  image: z.string().trim().max(500),
  in_stock: z.boolean(),
  rating: z.number().min(0).max(5),
  reviews: z.number().min(0),
});

type FormData = z.infer<typeof schema>;

interface HealthProductFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: HealthProduct | null;
  onSubmit: (data: FormData) => Promise<void>;
  isLoading?: boolean;
}

const defaultData: FormData = {
  name: "", category: "", price: 0, original_price: null,
  description: "", image: "🏥", in_stock: true, rating: 4.0, reviews: 0,
};

export const HealthProductForm = ({ open, onOpenChange, product, onSubmit, isLoading = false }: HealthProductFormProps) => {
  const [formData, setFormData] = useState<FormData>(defaultData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name, category: product.category, price: product.price,
        original_price: product.original_price, description: product.description,
        image: product.image, in_stock: product.in_stock, rating: product.rating, reviews: product.reviews,
      });
    } else {
      setFormData(defaultData);
    }
    setErrors({});
  }, [product, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => { if (err.path[0]) fieldErrors[err.path[0] as string] = err.message; });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    await onSubmit(result.data);
  };

  const handlePriceChange = (field: "price" | "original_price", value: string) => {
    const num = parseFloat(value);
    if (field === "original_price" && value === "") setFormData({ ...formData, original_price: null });
    else if (!isNaN(num)) setFormData({ ...formData, [field]: num });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Health Product" : "Add New Health Product"}</DialogTitle>
          <DialogDescription>{product ? "Update the product details below" : "Fill in the details to add a new health product"}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <Label htmlFor="hp-name">Name *</Label>
              <Input id="hp-name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={errors.name ? "border-destructive" : ""} disabled={isLoading} />
              {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="hp-category">Category *</Label>
              <Input id="hp-category" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className={errors.category ? "border-destructive" : ""} disabled={isLoading} />
              {errors.category && <p className="text-sm text-destructive">{errors.category}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="hp-image">Image URL or Emoji</Label>
              <Input id="hp-image" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="🏥 or https://..." disabled={isLoading} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hp-price">Price (₹) *</Label>
              <Input id="hp-price" type="number" step="0.01" min="0" value={formData.price} onChange={(e) => handlePriceChange("price", e.target.value)} className={errors.price ? "border-destructive" : ""} disabled={isLoading} />
              {errors.price && <p className="text-sm text-destructive">{errors.price}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="hp-original-price">Original Price (₹)</Label>
              <Input id="hp-original-price" type="number" step="0.01" min="0" value={formData.original_price ?? ""} onChange={(e) => handlePriceChange("original_price", e.target.value)} placeholder="Leave empty if no discount" disabled={isLoading} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hp-rating">Rating (0-5)</Label>
              <Input id="hp-rating" type="number" step="0.1" min="0" max="5" value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) || 0 })} disabled={isLoading} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hp-reviews">Review Count</Label>
              <Input id="hp-reviews" type="number" min="0" value={formData.reviews} onChange={(e) => setFormData({ ...formData, reviews: parseInt(e.target.value) || 0 })} disabled={isLoading} />
            </div>
            <div className="col-span-2 space-y-2">
              <Label htmlFor="hp-description">Description</Label>
              <Textarea id="hp-description" value={formData.description ?? ""} onChange={(e) => setFormData({ ...formData, description: e.target.value || null })} rows={3} disabled={isLoading} />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="hp-in-stock">In Stock</Label>
              <Switch id="hp-in-stock" checked={formData.in_stock} onCheckedChange={(checked) => setFormData({ ...formData, in_stock: checked })} disabled={isLoading} />
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1" disabled={isLoading}>Cancel</Button>
            <Button type="submit" className="flex-1" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {product ? "Update" : "Add"} Product
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
