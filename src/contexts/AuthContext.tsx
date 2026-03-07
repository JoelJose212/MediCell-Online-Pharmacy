import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

interface AuthContextType {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const LOCAL_ADMIN_STORAGE_KEY = "local_admin_auth";
const LOCAL_ADMIN_EMAIL = "adminlocal@test.com";
const LOCAL_ADMIN_PASSWORD = "Admin@12345";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const isLocalAdminRef = useRef(false);

  const getLocalAdminUser = () =>
    ({
      id: "local-admin-user",
      email: LOCAL_ADMIN_EMAIL,
      app_metadata: {},
      user_metadata: { role: "admin", local: true },
      aud: "authenticated",
      created_at: new Date().toISOString(),
    } as User);

  const enableLocalAdmin = () => {
    isLocalAdminRef.current = true;
    localStorage.setItem(LOCAL_ADMIN_STORAGE_KEY, "true");
    setSession(null);
    setUser(getLocalAdminUser());
    setIsAdmin(true);
    setIsLoading(false);
  };

  const disableLocalAdmin = () => {
    isLocalAdminRef.current = false;
    localStorage.removeItem(LOCAL_ADMIN_STORAGE_KEY);
  };

  const checkAdminStatus = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();

      if (error) {
        console.error("Error checking admin status:", error);
        setIsAdmin(false);
        return;
      }

      setIsAdmin(!!data);
    } catch (error) {
      console.error("Error checking admin status:", error);
      setIsAdmin(false);
    }
  };

  useEffect(() => {
    if (import.meta.env.DEV && localStorage.getItem(LOCAL_ADMIN_STORAGE_KEY) === "true") {
      enableLocalAdmin();
    }

    // Set up auth state listener BEFORE checking session
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (isLocalAdminRef.current) {
          setIsLoading(false);
          return;
        }

        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          // Use setTimeout to avoid potential race conditions
          setTimeout(() => checkAdminStatus(session.user.id), 0);
        } else {
          setIsAdmin(false);
        }
        
        setIsLoading(false);
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (isLocalAdminRef.current) {
        setIsLoading(false);
        return;
      }

      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        checkAdminStatus(session.user.id);
      }
      
      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (
      error &&
      import.meta.env.DEV &&
      email.trim().toLowerCase() === LOCAL_ADMIN_EMAIL &&
      password === LOCAL_ADMIN_PASSWORD
    ) {
      enableLocalAdmin();
      return { error: null };
    }

    return { error: error as Error | null };
  };

  const signUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin,
      },
    });
    return { error: error as Error | null };
  };

  const signOut = async () => {
    if (isLocalAdminRef.current) {
      disableLocalAdmin();
      setSession(null);
      setUser(null);
      setIsAdmin(false);
      return;
    }

    await supabase.auth.signOut();
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        isLoading,
        isAdmin,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
