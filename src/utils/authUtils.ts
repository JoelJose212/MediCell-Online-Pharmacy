import { User } from "@supabase/supabase-js";

export const LOCAL_ADMIN_EMAIL = "adminlocal@test.com";

export const getLocalAdminUser = () =>
  ({
    id: "local-admin-user",
    email: LOCAL_ADMIN_EMAIL,
    app_metadata: {},
    user_metadata: { role: "admin", local: true },
    aud: "authenticated",
    created_at: new Date().toISOString(),
  } as User);
