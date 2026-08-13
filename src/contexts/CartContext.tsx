import { createContext, useContext, useState, useEffect, useCallback, useMemo, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export interface CartItem {
  id: string;
  productId: string;
  productType: "medicine" | "health_product";
  name: string;
  price: number;
  originalPrice?: number | null;
  image: string;
  quantity: number;
  inStock: boolean;
  prescription?: boolean;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id" | "quantity">, quantity?: number) => void;
  removeItem: (productId: string, productType: "medicine" | "health_product") => void;
  updateQuantity: (productId: string, productType: "medicine" | "health_product", quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string, productType: "medicine" | "health_product") => boolean;
  getItemQuantity: (productId: string, productType: "medicine" | "health_product") => number;
  totalItems: number;
  totalPrice: number;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = "medicare-cart";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  // Load cart from localStorage
  const loadLocalCart = useCallback((): CartItem[] => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }, []);

  // Save cart to localStorage
  const saveLocalCart = useCallback((cartItems: CartItem[]) => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cartItems));
  }, []);

  // Sync cart to database for logged-in users
  const syncToDatabase = useCallback(async (cartItems: CartItem[]) => {
    if (!user) return;

    try {
      // Delete existing cart items
      await supabase.from("cart_items").delete().eq("user_id", user.id);

      // Insert new cart items
      if (cartItems.length > 0) {
        const dbItems = cartItems.map((item) => ({
          user_id: user.id,
          product_id: item.productId,
          product_type: item.productType,
          quantity: item.quantity,
        }));
        await supabase.from("cart_items").insert(dbItems);
      }
    } catch (error) {
      console.error("Failed to sync cart to database:", error);
    }
  }, [user]);

  // Load cart from database for logged-in users
  const loadDatabaseCart = useCallback(async () => {
    if (!user) return [];

    try {
      const { data, error } = await supabase
        .from("cart_items")
        .select("*")
        .eq("user_id", user.id);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error("Failed to load cart from database:", error);
      return [];
    }
  }, [user]);

  // Fetch product details for cart items from database
  const enrichCartItems = useCallback(async (dbItems: { product_id: string; product_type: string; quantity: number }[]) => {
    if (dbItems.length === 0) return [];

    const medicineIds = dbItems.filter(i => i.product_type === "medicine").map(i => i.product_id);
    const healthProductIds = dbItems.filter(i => i.product_type === "health_product").map(i => i.product_id);

    const enrichedItems: CartItem[] = [];

    if (medicineIds.length > 0) {
      const { data: medicines } = await supabase
        .from("medicines")
        .select("*")
        .in("id", medicineIds);

      if (medicines) {
        medicines.forEach((med) => {
          const cartItem = dbItems.find(i => i.product_id === med.id);
          if (cartItem) {
            enrichedItems.push({
              id: crypto.randomUUID(),
              productId: med.id,
              productType: "medicine",
              name: med.name,
              price: med.price,
              originalPrice: med.original_price,
              image: med.image,
              quantity: cartItem.quantity,
              inStock: med.in_stock,
              prescription: med.prescription,
            });
          }
        });
      }
    }

    if (healthProductIds.length > 0) {
      const { data: products } = await supabase
        .from("health_products")
        .select("*")
        .in("id", healthProductIds);

      if (products) {
        products.forEach((prod) => {
          const cartItem = dbItems.find(i => i.product_id === prod.id);
          if (cartItem) {
            enrichedItems.push({
              id: crypto.randomUUID(),
              productId: prod.id,
              productType: "health_product",
              name: prod.name,
              price: prod.price,
              originalPrice: prod.original_price,
              image: prod.image,
              quantity: cartItem.quantity,
              inStock: prod.in_stock,
            });
          }
        });
      }
    }

    return enrichedItems;
  }, []);

  // Initialize cart
  useEffect(() => {
    const initializeCart = async () => {
      setIsLoading(true);
      
      if (user) {
        // Logged in: merge local cart with database cart
        const localCart = loadLocalCart();
        const dbItems = await loadDatabaseCart();
        
        if (dbItems.length > 0) {
          const enrichedDbCart = await enrichCartItems(dbItems);
          
          // Merge: combine local + db, preferring db quantities for duplicates
          const mergedCart = [...enrichedDbCart];
          
          localCart.forEach((localItem) => {
            const existingIndex = mergedCart.findIndex(
              (i) => i.productId === localItem.productId && i.productType === localItem.productType
            );
            if (existingIndex === -1) {
              mergedCart.push(localItem);
            }
          });
          
          setItems(mergedCart);
          saveLocalCart(mergedCart);
          await syncToDatabase(mergedCart);
        } else if (localCart.length > 0) {
          // No db cart, sync local to db
          setItems(localCart);
          await syncToDatabase(localCart);
        } else {
          setItems([]);
        }
      } else {
        // Not logged in: use local cart
        setItems(loadLocalCart());
      }
      
      setIsLoading(false);
    };

    initializeCart();
  }, [user, loadLocalCart, loadDatabaseCart, enrichCartItems, saveLocalCart, syncToDatabase]);

  // Add item to cart
  const addItem = useCallback((item: Omit<CartItem, "id" | "quantity">, quantity = 1) => {
    if (item.prescription) {
      toast({
        title: "Prescription Required",
        description: "This medicine requires a prescription. Please upload your prescription first.",
        variant: "destructive",
      });
      return;
    }

    if (!item.inStock) {
      toast({
        title: "Out of Stock",
        description: "This item is currently out of stock.",
        variant: "destructive",
      });
      return;
    }

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.productId === item.productId && i.productType === item.productType
      );

      let newItems: CartItem[];
      if (existingIndex >= 0) {
        newItems = prev.map((i, idx) =>
          idx === existingIndex ? { ...i, quantity: i.quantity + quantity } : i
        );
      } else {
        newItems = [...prev, { ...item, id: crypto.randomUUID(), quantity }];
      }

      saveLocalCart(newItems);
      if (user) syncToDatabase(newItems);

      return newItems;
    });

    toast({
      title: "Added to Cart",
      description: `${item.name} has been added to your cart.`,
    });
  }, [user, saveLocalCart, syncToDatabase, toast]);

  // Remove item from cart
  const removeItem = useCallback((productId: string, productType: "medicine" | "health_product") => {
    setItems((prev) => {
      const newItems = prev.filter(
        (i) => !(i.productId === productId && i.productType === productType)
      );
      saveLocalCart(newItems);
      if (user) syncToDatabase(newItems);
      return newItems;
    });
  }, [user, saveLocalCart, syncToDatabase]);

  // Update quantity
  const updateQuantity = useCallback((productId: string, productType: "medicine" | "health_product", quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, productType);
      return;
    }

    setItems((prev) => {
      const newItems = prev.map((i) =>
        i.productId === productId && i.productType === productType
          ? { ...i, quantity }
          : i
      );
      saveLocalCart(newItems);
      if (user) syncToDatabase(newItems);
      return newItems;
    });
  }, [user, saveLocalCart, syncToDatabase, removeItem]);

  // Clear cart
  const clearCart = useCallback(() => {
    setItems([]);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    if (user) syncToDatabase([]);
  }, [user, syncToDatabase]);

  // Optimize lookups by creating a map of items indexed by productType and productId
  const itemsMap = useMemo(() => {
    const map = new Map<string, CartItem>();
    items.forEach((item) => {
      map.set(`${item.productType}:${item.productId}`, item);
    });
    return map;
  }, [items]);

  // Check if item is in cart
  const isInCart = useCallback((productId: string, productType: "medicine" | "health_product") => {
    return itemsMap.has(`${productType}:${productId}`);
  }, [itemsMap]);

  // Get item quantity
  const getItemQuantity = useCallback((productId: string, productType: "medicine" | "health_product") => {
    const item = itemsMap.get(`${productType}:${productId}`);
    return item?.quantity || 0;
  }, [itemsMap]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isInCart,
        getItemQuantity,
        totalItems,
        totalPrice,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
