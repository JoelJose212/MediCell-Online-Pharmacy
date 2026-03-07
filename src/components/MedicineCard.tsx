import { Star, ShoppingCart, Heart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import type { Medicine } from "@/hooks/useMedicines";
import { useState } from "react";
import QuickViewModal from "./QuickViewModal";
import { useCart } from "@/contexts/CartContext";

interface MedicineCardProps {
  medicine: Medicine;
}

const MedicineCard = ({ medicine }: MedicineCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const { addItem, isInCart } = useCart();

  const inCart = isInCart(medicine.id, "medicine");

  const handleAddToCart = () => {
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
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist",
      description: isWishlisted
        ? `${medicine.name} removed from your wishlist.`
        : `${medicine.name} added to your wishlist.`,
    });
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${
              i < Math.floor(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-muted text-muted"
            }`}
          />
        ))}
      </div>
    );
  };

  const discountPercent = medicine.original_price
    ? Math.round((1 - medicine.price / medicine.original_price) * 100)
    : null;

  return (
    <>
      <Card 
        className="group relative overflow-hidden rounded-2xl border border-border hover:border-primary/40 bg-card shadow-md hover:shadow-2xl hover:shadow-primary/15 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] cursor-pointer"
        onClick={() => setQuickViewOpen(true)}
      >
        <CardContent className="p-0">
          {/* Image Area */}
          <div className="relative aspect-square bg-gradient-to-br from-secondary/80 via-secondary/40 to-background overflow-hidden">
          {/* Decorative background pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>

          {/* Medicine Image */}
          <div className="relative h-full w-full p-6 flex items-center justify-center">
            {medicine.image.startsWith("http") ? (
              <>
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                  </div>
                )}
                <img
                  src={medicine.image}
                  alt={medicine.name}
                  onLoad={() => setImageLoaded(true)}
                  className={`w-full h-full object-contain drop-shadow-lg transition-all duration-500 group-hover:scale-110 ${
                    imageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                />
              </>
            ) : (
              <span className="text-7xl drop-shadow-md transition-transform duration-500 group-hover:scale-110">
                {medicine.image}
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleWishlist();
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-background/90 backdrop-blur-sm shadow-md hover:bg-background transition-all duration-300 hover:scale-110 z-10"
          >
            <Heart
              className={`h-5 w-5 transition-colors ${
                isWishlisted
                  ? "fill-red-500 text-red-500"
                  : "text-muted-foreground hover:text-red-500"
              }`}
            />
          </button>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {discountPercent && (
              <Badge className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground text-xs font-bold px-3 py-1 shadow-lg">
                {discountPercent}% OFF
              </Badge>
            )}
            {medicine.prescription && (
              <Badge
                variant="outline"
                className="bg-background/95 backdrop-blur-sm text-xs font-medium border-primary/30 text-primary"
              >
                Rx Required
              </Badge>
            )}
          </div>

          {/* Out of Stock Overlay */}
          {!medicine.in_stock && (
            <div className="absolute inset-0 bg-background/85 backdrop-blur-sm flex items-center justify-center">
              <Badge
                variant="destructive"
                className="text-sm font-semibold px-4 py-2 shadow-lg"
              >
                Out of Stock
              </Badge>
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="p-5 space-y-3">
          {/* Category */}
          <p className="text-xs text-primary font-semibold uppercase tracking-wide">
            {medicine.category}
          </p>

          {/* Name */}
          <h3 className="font-bold text-foreground text-lg leading-tight line-clamp-2 min-h-[3.5rem]">
            {medicine.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2">
            {renderStars(medicine.rating)}
            <span className="text-sm font-medium text-foreground">
              {medicine.rating}
            </span>
            <span className="text-xs text-muted-foreground">
              ({medicine.reviews} reviews)
            </span>
          </div>

          {/* Price Section */}
          <div className="flex items-baseline gap-3 pt-1">
            <span className="text-2xl font-extrabold text-foreground">
              ₹{medicine.price}
            </span>
            {medicine.original_price && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{medicine.original_price}
              </span>
            )}
            {discountPercent && (
              <span className="text-xs font-semibold text-accent">
                Save ₹{medicine.original_price! - medicine.price}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
            disabled={!medicine.in_stock || medicine.prescription}
            className={`w-full gap-2 mt-2 font-semibold text-sm h-11 rounded-xl transition-all duration-300 ${
              medicine.in_stock && !medicine.prescription
                ? inCart
                  ? "bg-primary/10 text-primary border border-primary hover:bg-primary/20"
                  : "bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-primary/25"
                : ""
            }`}
            variant={medicine.in_stock && !medicine.prescription ? (inCart ? "outline" : "default") : "secondary"}
          >
            {inCart ? (
              <>
                <Check className="h-4 w-4" />
                In Cart
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                {!medicine.in_stock ? "Out of Stock" : medicine.prescription ? "Rx Required" : "Add to Cart"}
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>

    <QuickViewModal
      medicine={medicine}
      open={quickViewOpen}
      onOpenChange={setQuickViewOpen}
    />
  </>
  );
};

export default MedicineCard;
