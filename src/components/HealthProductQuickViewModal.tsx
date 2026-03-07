 import { Star, ShoppingCart, Heart, Package, Clock, Shield, Check } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import { Badge } from "@/components/ui/badge";
 import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
 } from "@/components/ui/dialog";
 import type { HealthProduct } from "@/hooks/useHealthProducts";
 import { useState } from "react";
 import { useCart } from "@/contexts/CartContext";
 import { cn } from "@/lib/utils";
 
 interface HealthProductQuickViewModalProps {
   product: HealthProduct;
   open: boolean;
   onOpenChange: (open: boolean) => void;
 }
 
 const HealthProductQuickViewModal = ({ product, open, onOpenChange }: HealthProductQuickViewModalProps) => {
   const [isWishlisted, setIsWishlisted] = useState(false);
   const [quantity, setQuantity] = useState(1);
   const { addItem, isInCart } = useCart();
 
   const inCart = isInCart(product.id, "health_product");
 
   const handleAddToCart = () => {
     for (let i = 0; i < quantity; i++) {
       addItem({
         productId: product.id,
         productType: "health_product",
         name: product.name,
         price: product.price,
         originalPrice: product.original_price,
         image: product.image,
         inStock: product.in_stock,
       });
     }
     onOpenChange(false);
   };
 
   const renderStars = (rating: number) => {
     return (
       <div className="flex items-center gap-0.5">
         {[...Array(5)].map((_, i) => (
           <Star
             key={i}
             className={`h-4 w-4 ${
               i < Math.floor(rating)
                 ? "fill-amber-400 text-amber-400"
                 : "fill-muted text-muted"
             }`}
           />
         ))}
       </div>
     );
   };
 
   const discountPercent = product.original_price
     ? Math.round((1 - product.price / product.original_price) * 100)
     : null;
 
   return (
     <Dialog open={open} onOpenChange={onOpenChange}>
       <DialogContent className="max-w-3xl p-0 overflow-hidden rounded-2xl">
         <div className="grid md:grid-cols-2 gap-0">
           {/* Image Section */}
           <div className="relative bg-gradient-to-br from-secondary/80 via-secondary/40 to-background p-8 flex items-center justify-center min-h-[300px] md:min-h-[400px]">
             {/* Decorative elements */}
             <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2" />
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/10 rounded-full translate-y-1/2 -translate-x-1/2" />
             
            {product.image.trim().startsWith("http") ? (
              <img
                src={product.image.trim()}
                alt={product.name}
                className="max-w-[200px] max-h-[200px] object-contain drop-shadow-lg relative z-10"
              />
            ) : (
              <span className="text-9xl drop-shadow-lg relative z-10">
                {product.image}
              </span>
            )}
 
             {/* Badges */}
             <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
               {discountPercent && (
                 <Badge className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground text-sm font-bold px-4 py-1.5 shadow-lg">
                   {discountPercent}% OFF
                 </Badge>
               )}
             </div>
 
             {/* Out of Stock Overlay */}
             {!product.in_stock && (
               <div className="absolute inset-0 bg-background/85 backdrop-blur-sm flex items-center justify-center z-30">
                 <Badge
                   variant="destructive"
                   className="text-lg font-semibold px-6 py-3 shadow-lg"
                 >
                   Out of Stock
                 </Badge>
               </div>
             )}
           </div>
 
           {/* Details Section */}
           <div className="p-6 md:p-8 flex flex-col">
             <DialogHeader className="text-left mb-4">
               <p className="text-sm text-primary font-semibold uppercase tracking-wide mb-2">
                 {product.category}
               </p>
               <DialogTitle className="text-2xl font-bold text-foreground leading-tight">
                 {product.name}
               </DialogTitle>
             </DialogHeader>
 
             {/* Rating */}
             <div className="flex items-center gap-3 mb-4">
               {renderStars(product.rating)}
               <span className="text-lg font-semibold text-foreground">
                 {product.rating}
               </span>
               <span className="text-sm text-muted-foreground">
                 ({product.reviews} reviews)
               </span>
             </div>
 
             {/* Price */}
             <div className="flex items-baseline gap-3 mb-4">
               <span className="text-3xl font-extrabold text-foreground">
                 ₹{product.price}
               </span>
               {product.original_price && (
                 <span className="text-lg text-muted-foreground line-through">
                   ₹{product.original_price}
                 </span>
               )}
               {discountPercent && (
                 <Badge variant="secondary" className="text-accent font-semibold">
                   Save ₹{product.original_price! - product.price}
                 </Badge>
               )}
             </div>
 
             {/* Description */}
             {product.description && (
               <p className="text-muted-foreground mb-6 leading-relaxed">
                 {product.description}
               </p>
             )}
 
             {/* Features */}
             <div className="grid grid-cols-3 gap-3 mb-6">
               <div className="flex flex-col items-center p-3 rounded-xl bg-secondary/50 text-center">
                 <Package className="h-5 w-5 text-primary mb-1" />
                 <span className="text-xs text-muted-foreground">Fast Delivery</span>
               </div>
               <div className="flex flex-col items-center p-3 rounded-xl bg-secondary/50 text-center">
                 <Shield className="h-5 w-5 text-primary mb-1" />
                 <span className="text-xs text-muted-foreground">100% Genuine</span>
               </div>
               <div className="flex flex-col items-center p-3 rounded-xl bg-secondary/50 text-center">
                 <Clock className="h-5 w-5 text-primary mb-1" />
                 <span className="text-xs text-muted-foreground">Easy Returns</span>
               </div>
             </div>
 
             {/* Quantity Selector */}
             {product.in_stock && (
               <div className="flex items-center gap-3 mb-6">
                 <span className="text-sm font-medium text-foreground">Quantity:</span>
                 <div className="flex items-center border border-border rounded-lg">
                   <button
                     onClick={() => setQuantity(Math.max(1, quantity - 1))}
                     className="px-3 py-2 hover:bg-secondary transition-colors"
                   >
                     -
                   </button>
                   <span className="px-4 py-2 font-medium">{quantity}</span>
                   <button
                     onClick={() => setQuantity(quantity + 1)}
                     className="px-3 py-2 hover:bg-secondary transition-colors"
                   >
                     +
                   </button>
                 </div>
               </div>
             )}
 
             {/* Actions */}
             <div className="flex gap-3 mt-auto">
               <Button
                 onClick={handleAddToCart}
                 disabled={!product.in_stock}
                 variant={inCart ? "outline" : "default"}
                 className={cn(
                   "flex-1 gap-2 font-semibold h-12 rounded-xl shadow-lg",
                   inCart 
                     ? "border-primary text-primary" 
                     : "bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary hover:shadow-primary/25"
                 )}
               >
                 {inCart ? (
                   <>
                     <Check className="h-5 w-5" />
                     Add More
                   </>
                 ) : (
                   <>
                     <ShoppingCart className="h-5 w-5" />
                     {product.in_stock ? "Add to Cart" : "Out of Stock"}
                   </>
                 )}
               </Button>
               <Button
                 onClick={() => setIsWishlisted(!isWishlisted)}
                 variant="outline"
                 size="icon"
                 className="h-12 w-12 rounded-xl border-2"
               >
                 <Heart
                   className={`h-5 w-5 transition-colors ${
                     isWishlisted
                       ? "fill-red-500 text-red-500"
                       : "text-muted-foreground"
                   }`}
                 />
               </Button>
             </div>
           </div>
         </div>
       </DialogContent>
     </Dialog>
   );
 };
 
 export default HealthProductQuickViewModal;