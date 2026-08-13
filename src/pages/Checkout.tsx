import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ShieldCheck, CreditCard, Banknote, Smartphone, Tag, X } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  phone: z.string().trim().min(10, "Enter a valid 10-digit phone number").max(15),
  email: z.string().trim().email("Enter a valid email address").max(255),
  address: z.string().trim().min(5, "Address must be at least 5 characters").max(500),
  city: z.string().trim().min(2, "City is required").max(100),
  state: z.string().trim().min(2, "State is required").max(100),
  pincode: z.string().trim().min(6, "Enter a valid 6-digit pincode").max(6),
  notes: z.string().max(500).optional(),
  paymentMethod: z.enum(["cod", "upi", "card"], {
    required_error: "Select a payment method",
  }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

const Checkout = () => {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<{
    promoId: string;
    code: string;
    discountType: string;
    discountValue: number;
    calculatedDiscount: number;
  } | null>(null);

  const deliveryFee = totalPrice >= 400 ? 0 : 40;
  const discountAmount = appliedPromo?.calculatedDiscount ?? 0;
  const finalTotal = totalPrice + deliveryFee - discountAmount;

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) return;
    setPromoLoading(true);
    try {
      const { data, error } = await supabase.rpc("validate_promo_code", {
        p_code: promoCode.trim(),
        p_order_amount: totalPrice,
      });
      if (error) throw error;
      const result = data?.[0];
      if (!result?.is_valid) {
        toast({ title: "Invalid Code", description: result?.error_message || "Promo code is not valid.", variant: "destructive" });
        return;
      }
      setAppliedPromo({
        promoId: result.promo_id,
        code: promoCode.trim().toUpperCase(),
        discountType: result.discount_type,
        discountValue: result.discount_value,
        calculatedDiscount: result.calculated_discount,
      });
      toast({ title: "Promo Applied! 🎉", description: `You saved ₹${result.calculated_discount.toFixed(2)}` });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error && err.message ? err.message : "Failed to validate promo code.";
      toast({ title: "Error", description: errorMessage, variant: "destructive" });
    } finally {
      setPromoLoading(false);
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode("");
  };

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      state: "Chhattisgarh",
      pincode: "",
      notes: "",
      paymentMethod: "cod",
    },
  });

  const onSubmit = async (values: CheckoutFormValues) => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please log in to place an order.",
        variant: "destructive",
      });
      return;
    }

    if (items.length === 0) {
      toast({
        title: "Cart is Empty",
        description: "Add items to your cart before checking out.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Generate order number
      const { data: orderNumData, error: orderNumError } = await supabase.rpc("generate_order_number");
      if (orderNumError) throw orderNumError;

      // Create order
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          order_number: orderNumData,
          shipping_name: values.name,
          shipping_phone: values.phone,
          shipping_address: values.address,
          shipping_city: values.city,
          shipping_state: values.state,
          shipping_pincode: values.pincode,
          notes: values.notes || null,
          payment_method: values.paymentMethod,
          subtotal: totalPrice,
          delivery_fee: deliveryFee,
          discount_amount: discountAmount,
          promo_code_id: appliedPromo?.promoId || null,
          total: finalTotal,
          status: "pending",
          payment_status: values.paymentMethod === "cod" ? "pending" : "pending",
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.productId,
        product_type: item.productType,
        product_name: item.name,
        product_image: item.image,
        quantity: item.quantity,
        unit_price: item.price,
        total_price: item.price * item.quantity,
      }));

      const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
      if (itemsError) throw itemsError;

      // Clear cart
      clearCart();

      toast({
        title: "Order Placed Successfully! 🎉",
        description: `Your order #${orderNumData} has been placed.`,
      });

      navigate("/");
    } catch (error: unknown) {
      console.error("Checkout error:", error);
      const errorMessage = error instanceof Error && error.message ? error.message : "Something went wrong. Please try again.";
      toast({
        title: "Order Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Your cart is empty</h1>
          <Button asChild>
            <Link to="/medicines">Browse Products</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/cart">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Cart
          </Link>
        </Button>

        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Shipping Details */}
              <div className="lg:col-span-2 space-y-6">
                {/* Personal Info */}
                <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                  <h2 className="text-lg font-semibold text-foreground">Personal Details</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input placeholder="9876543210" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Shipping Address */}
                <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                  <h2 className="text-lg font-semibold text-foreground">Shipping Address</h2>
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Street Address *</FormLabel>
                        <FormControl>
                          <Textarea placeholder="House no., Street, Landmark" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid sm:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City *</FormLabel>
                          <FormControl>
                            <Input placeholder="Bhilai" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>State *</FormLabel>
                          <FormControl>
                            <Input placeholder="Chhattisgarh" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="pincode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pincode *</FormLabel>
                          <FormControl>
                            <Input placeholder="490026" maxLength={6} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                  <h2 className="text-lg font-semibold text-foreground">Payment Method</h2>
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="space-y-3"
                          >
                            <label
                              htmlFor="cod"
                              className="flex items-center gap-3 p-4 rounded-lg border border-border cursor-pointer hover:bg-secondary/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                            >
                              <RadioGroupItem value="cod" id="cod" />
                              <Banknote className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium text-foreground">Cash on Delivery</p>
                                <p className="text-xs text-muted-foreground">Pay when you receive your order</p>
                              </div>
                            </label>
                            <label
                              htmlFor="upi"
                              className="flex items-center gap-3 p-4 rounded-lg border border-border cursor-pointer hover:bg-secondary/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                            >
                              <RadioGroupItem value="upi" id="upi" />
                              <Smartphone className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium text-foreground">UPI Payment</p>
                                <p className="text-xs text-muted-foreground">Pay using Google Pay, PhonePe, etc.</p>
                              </div>
                            </label>
                            <label
                              htmlFor="card"
                              className="flex items-center gap-3 p-4 rounded-lg border border-border cursor-pointer hover:bg-secondary/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                            >
                              <RadioGroupItem value="card" id="card" />
                              <CreditCard className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium text-foreground">Credit / Debit Card</p>
                                <p className="text-xs text-muted-foreground">Pay securely with your card</p>
                              </div>
                            </label>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Order Notes */}
                <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                  <h2 className="text-lg font-semibold text-foreground">Order Notes (Optional)</h2>
                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea
                            placeholder="Any special instructions for delivery..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-card border border-border rounded-xl p-6 space-y-4">
                  <h2 className="text-lg font-semibold text-foreground">Order Summary</h2>

                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {items.map((item) => (
                      <div
                        key={`${item.productType}-${item.productId}`}
                        className="flex justify-between items-start text-sm gap-2"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground line-clamp-1">{item.name}</p>
                          <p className="text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <span className="font-medium text-foreground whitespace-nowrap">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Promo Code */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">Promo Code</p>
                    {appliedPromo ? (
                      <div className="flex items-center justify-between bg-primary/10 rounded-lg px-3 py-2">
                        <div className="flex items-center gap-2">
                          <Tag className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium text-primary">{appliedPromo.code}</span>
                          <span className="text-xs text-muted-foreground">(-₹{appliedPromo.calculatedDiscount.toFixed(2)})</span>
                        </div>
                        <button type="button" onClick={handleRemovePromo} className="text-muted-foreground hover:text-destructive">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter code"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="flex-1"
                        />
                        <Button type="button" variant="outline" size="sm" onClick={handleApplyPromo} disabled={promoLoading || !promoCode.trim()}>
                          {promoLoading ? "..." : "Apply"}
                        </Button>
                      </div>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                      <span className="font-medium">₹{totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Delivery Fee</span>
                      <span className="font-medium text-primary">
                        {deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}
                      </span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Discount</span>
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">-₹{discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                  </div>

                  <Separator />

                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="font-bold text-xl text-foreground">
                      ₹{finalTotal.toFixed(2)}
                    </span>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Placing Order..." : "Place Order"}
                  </Button>

                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Secure checkout powered by SSL</span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </Form>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
