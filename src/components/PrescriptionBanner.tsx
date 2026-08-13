import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Pill, X, CheckCircle2, Loader2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import type { Medicine } from "@/hooks/useMedicines";
import { useToast } from "@/hooks/use-toast";

interface PrescriptionBannerProps {
  prescriptionNames: string[];
  allMedicines: Medicine[];
  onDismiss: () => void;
}

const PrescriptionBanner = ({
  prescriptionNames,
  allMedicines,
  onDismiss,
}: PrescriptionBannerProps) => {
  const { addItem, isInCart } = useCart();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);

  // Match prescription names to actual medicines in the database
  const { matchedMedicines, unmatchedNames } = useMemo(() => {
    const medicineMap = new Map<string, Medicine>();
    for (let i = 0; i < allMedicines.length; i++) {
      medicineMap.set(allMedicines[i].name.toLowerCase(), allMedicines[i]);
    }

    const matched: Medicine[] = [];
    const unmatched: string[] = [];

    for (let i = 0; i < prescriptionNames.length; i++) {
      const name = prescriptionNames[i];
      const med = medicineMap.get(name.toLowerCase());
      if (med) {
        matched.push(med);
      } else {
        unmatched.push(name);
      }
    }

    return { matchedMedicines: matched, unmatchedNames: unmatched };
  }, [allMedicines, prescriptionNames]);

  const addableMedicines = matchedMedicines.filter(
    (m) => m.in_stock && !m.prescription && !isInCart(m.id, "medicine")
  );

  const allInCart = matchedMedicines.length > 0 && addableMedicines.length === 0 &&
    matchedMedicines.every((m) => !m.in_stock || m.prescription || isInCart(m.id, "medicine"));

  const handleAddAll = async () => {
    setIsAdding(true);
    let addedCount = 0;

    for (const medicine of addableMedicines) {
      addItem({
        productId: medicine.id,
        productType: "medicine",
        name: medicine.name,
        price: medicine.price,
        originalPrice: medicine.original_price,
        image: medicine.image,
        inStock: medicine.in_stock,
        prescription: medicine.prescription,
      });
      addedCount++;
    }

    toast({
      title: `${addedCount} medicine${addedCount !== 1 ? "s" : ""} added to cart`,
      description: "All available medicines from your prescription have been added.",
    });

    setIsAdding(false);
  };

  if (matchedMedicines.length === 0 && unmatchedNames.length === 0) return null;

  return (
    <div className="relative bg-primary/5 border border-primary/20 rounded-2xl p-5 mb-8 animate-fade-in">
      <button
        onClick={onDismiss}
        className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-muted transition-colors"
      >
        <X className="h-4 w-4 text-muted-foreground" />
      </button>

      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Pill className="h-6 w-6 text-primary" />
        </div>

        <div className="flex-1 space-y-3">
          <div>
            <h3 className="font-semibold text-foreground text-lg">
              Prescription Medicines
            </h3>
            <p className="text-sm text-muted-foreground">
              {matchedMedicines.length} of {prescriptionNames.length} medicines
              found in our catalog
            </p>
          </div>

          {/* Matched medicines */}
          <div className="flex flex-wrap gap-2">
            {matchedMedicines.map((med) => {
              const inCart = isInCart(med.id, "medicine");
              return (
                <Badge
                  key={med.id}
                  variant={inCart ? "default" : "secondary"}
                  className="gap-1.5 py-1.5 px-3 text-sm"
                >
                  {inCart && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {med.name} — ₹{med.price}
                  {!med.in_stock && " (Out of stock)"}
                  {med.prescription && " (Rx required)"}
                </Badge>
              );
            })}
            {unmatchedNames.map((name) => (
              <Badge
                key={name}
                variant="outline"
                className="py-1.5 px-3 text-sm text-muted-foreground"
              >
                {name} (Not found)
              </Badge>
            ))}
          </div>

          {/* Add All button */}
          {matchedMedicines.length > 0 && (
            <Button
              onClick={handleAddAll}
              disabled={isAdding || allInCart || addableMedicines.length === 0}
              className="gap-2"
            >
              {isAdding ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : allInCart ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  All Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  Add All to Cart ({addableMedicines.length})
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrescriptionBanner;
