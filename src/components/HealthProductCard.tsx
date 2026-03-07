import { useState } from "react";
import { Star, ShoppingCart, Heart, Eye, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { HealthProduct } from "@/hooks/useHealthProducts";
import { useCart } from "@/contexts/CartContext";
 import HealthProductQuickViewModal from "./HealthProductQuickViewModal";

interface HealthProductCardProps {
  product: HealthProduct;
}

const HealthProductCard = ({ product }: HealthProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addItem, isInCart } = useCart();

  const inCart = isInCart(product.id, "health_product");

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productType: "health_product",
      name: product.name,
      price: product.price,
      originalPrice: product.original_price,
      image: product.image,
      inStock: product.in_stock,
    });
  };

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div
      className="group relative bg-card rounded-2xl border border-border hover:border-primary/40 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/15 hover:-translate-y-2 hover:scale-[1.02]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setShowQuickView(true)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setShowQuickView(true);
        }
      }}
      style={{ cursor: 'pointer' }}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gradient-to-br from-secondary/50 to-secondary overflow-hidden">
        {/* Product Image */}
        <div className="absolute inset-0 flex items-center justify-center p-6">
          {product.image.trim().startsWith("http") ? (
            <>
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                </div>
              )}
              <img
                src={product.image.trim()}
                alt={product.name}
                onLoad={() => setImageLoaded(true)}
                className={cn(
                  "w-full h-full object-contain drop-shadow-lg transition-all duration-500",
                  isHovered && "scale-110",
                  imageLoaded ? "opacity-100" : "opacity-0"
                )}
              />
            </>
          ) : (
            <span className={cn(
              "text-7xl transition-transform duration-500",
              isHovered && "scale-110"
            )}>
              {product.image}
            </span>
          )}
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {discount > 0 && (
            <Badge className="bg-destructive text-destructive-foreground font-bold">
              -{discount}%
            </Badge>
          )}
          {!product.in_stock && (
            <Badge variant="secondary" className="bg-muted text-muted-foreground">
              Out of Stock
            </Badge>
          )}
        </div>

        {/* Quick Actions */}
        <div
          className={cn(
            "absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300",
            isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
          )}
        >
          <Button
            size="icon"
            variant="secondary"
            className={cn(
              "h-9 w-9 rounded-full backdrop-blur-sm bg-background/80 hover:bg-background",
              isWishlisted && "text-destructive"
            )}
            onClick={(e) => {
              e.stopPropagation();
              setIsWishlisted(!isWishlisted);
            }}
          >
            <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-9 w-9 rounded-full backdrop-blur-sm bg-background/80 hover:bg-background"
            onClick={(e) => {
              e.stopPropagation();
              setShowQuickView(true);
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Category */}
        <span className="text-xs font-medium text-primary uppercase tracking-wider">
          {product.category}
        </span>

        {/* Name */}
        <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="text-sm font-medium text-foreground">{product.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-foreground">₹{product.price}</span>
            {product.original_price && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{product.original_price}
              </span>
            )}
          </div>
          <Button
            size="sm"
            disabled={!product.in_stock}
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
            variant={inCart ? "outline" : "default"}
            className={cn("gap-1.5", inCart && "border-primary text-primary")}
          >
            {inCart ? (
              <>
                <Check className="h-4 w-4" />
                In Cart
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                Add
              </>
            )}
          </Button>
        </div>
      </div>
     
     <HealthProductQuickViewModal
       product={product}
       open={showQuickView}
       onOpenChange={setShowQuickView}
     />
    </div>
  );
};

export default HealthProductCard;
