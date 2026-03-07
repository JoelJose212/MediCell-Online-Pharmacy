import { useState } from "react";
import { z } from "zod";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Mail, Lock, Eye, EyeOff, KeyRound } from "lucide-react";
import { OTPVerificationModal } from "./OTPVerificationModal";

const authSchema = z.object({
  email: z.string().trim().email({ message: "Invalid email address" }).max(255),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }).max(100),
});

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AuthModal = ({ open, onOpenChange }: AuthModalProps) => {
  const [mode, setMode] = useState<"signin" | "signup" | "otp">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [otpEmail, setOtpEmail] = useState("");
  
  const { signIn, signUp } = useAuth();
  const { toast } = useToast();

  const getReadableSignInError = (message: string) => {
    const normalized = message.toLowerCase();
    if (normalized.includes("invalid login credentials")) {
      return "Email or password is incorrect. Check your credentials and try again.";
    }
    if (normalized.includes("email not confirmed")) {
      return "Email is not confirmed yet. Please verify your email and try again.";
    }
    if (normalized.includes("too many requests")) {
      return "Too many login attempts. Please wait a moment and try again.";
    }
    return message;
  };

  const validateForm = () => {
    const result = authSchema.safeParse({ email, password });
    if (!result.success) {
      const fieldErrors: { email?: string; password?: string } = {};
      result.error.errors.forEach((err) => {
        if (err.path[0] === "email") fieldErrors.email = err.message;
        if (err.path[0] === "password") fieldErrors.password = err.message;
      });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === "otp") {
      await handleOTPSignIn();
      return;
    }
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      if (mode === "signin") {
        const { error } = await signIn(email.trim(), password);
        if (error) {
          toast({
            title: "Sign in failed",
            description: getReadableSignInError(error.message),
            variant: "destructive",
          });
        } else {
          // If user is currently attempting to access /admin, explain role mismatch clearly.
          if (window.location.pathname.startsWith("/admin")) {
            const { data: userData } = await supabase.auth.getUser();
            const userId = userData.user?.id;

            if (userId) {
              const { data: adminRole } = await supabase
                .from("user_roles")
                .select("role")
                .eq("user_id", userId)
                .eq("role", "admin")
                .maybeSingle();

              if (!adminRole) {
                toast({
                  title: "Signed in, but no admin access",
                  description: "This account is valid but is not assigned the admin role.",
                  variant: "destructive",
                });
                onOpenChange(false);
                resetForm();
                return;
              }
            }
          }

          toast({
            title: "Welcome back!",
            description: "You have successfully signed in.",
          });
          onOpenChange(false);
          resetForm();
        }
      } else {
        const { error } = await signUp(email.trim(), password);
        if (error) {
          toast({
            title: "Sign up failed",
            description: error.message,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Account created!",
            description: "You're all set! You can now sign in to your account.",
          });
          onOpenChange(false);
          resetForm();
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPSignIn = async () => {
    const emailSchema = z.string().trim().email({ message: "Invalid email address" });
    const result = emailSchema.safeParse(email);
    
    if (!result.success) {
      setErrors({ email: result.error.errors[0].message });
      return;
    }
    
    setErrors({});
    setIsLoading(true);
    
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          shouldCreateUser: true,
        },
      });

      if (error) {
        toast({
          title: "Failed to send code",
          description: error.message,
          variant: "destructive",
        });
      } else {
        setOtpEmail(email.trim());
        setShowOTPModal(true);
        onOpenChange(false);
        resetForm();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setErrors({});
  };

  const toggleMode = (newMode: "signin" | "signup" | "otp") => {
    setMode(newMode);
    setErrors({});
    setPassword("");
  };

  const handleOTPSuccess = () => {
    setShowOTPModal(false);
    setOtpEmail("");
  };

  const getTitle = () => {
    switch (mode) {
      case "signin": return "Welcome Back";
      case "signup": return "Create Account";
      case "otp": return "Sign In with Email";
    }
  };

  const getDescription = () => {
    switch (mode) {
      case "signin": return "Sign in to access your account";
      case "signup": return "Sign up to get started with MediCare";
      case "otp": return "We'll send a verification code to your email";
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">
              {getTitle()}
            </DialogTitle>
            <DialogDescription className="text-center">
              {getDescription()}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`pl-10 ${errors.email ? "border-destructive" : ""}`}
                  disabled={isLoading}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            {mode !== "otp" && (
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`pl-10 pr-10 ${errors.password ? "border-destructive" : ""}`}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-destructive">{errors.password}</p>
                )}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {mode === "signin" ? "Sign In" : mode === "signup" ? "Create Account" : "Send Code"}
            </Button>

            {mode !== "otp" && (
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or</span>
                </div>
              </div>
            )}

            {mode !== "otp" && (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => toggleMode("otp")}
                disabled={isLoading}
              >
                <KeyRound className="mr-2 h-4 w-4" />
                Sign in with Email Code
              </Button>
            )}
          </form>

          <div className="mt-4 text-center text-sm">
            {mode === "otp" ? (
              <>
                <button
                  type="button"
                  onClick={() => toggleMode("signin")}
                  className="text-primary hover:underline font-medium"
                >
                  Back to sign in with password
                </button>
              </>
            ) : (
              <>
                <span className="text-muted-foreground">
                  {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
                </span>
                <button
                  type="button"
                  onClick={() => toggleMode(mode === "signin" ? "signup" : "signin")}
                  className="text-primary hover:underline font-medium"
                >
                  {mode === "signin" ? "Sign up" : "Sign in"}
                </button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <OTPVerificationModal
        open={showOTPModal}
        onOpenChange={setShowOTPModal}
        email={otpEmail}
        onSuccess={handleOTPSuccess}
      />
    </>
  );
};
