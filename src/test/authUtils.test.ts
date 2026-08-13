import { describe, it, expect } from "vitest";
import { getLocalAdminUser, LOCAL_ADMIN_EMAIL } from "@/utils/authUtils";

describe("authUtils", () => {
  describe("getLocalAdminUser", () => {
    it("should return a correctly formatted User object", () => {
      const user = getLocalAdminUser();

      // Check specific fields
      expect(user.id).toBe("local-admin-user");
      expect(user.email).toBe(LOCAL_ADMIN_EMAIL);
      expect(user.app_metadata).toEqual({});
      expect(user.user_metadata).toEqual({ role: "admin", local: true });
      expect(user.aud).toBe("authenticated");

      // Check created_at is a valid ISO string
      expect(user.created_at).toBeDefined();
      const createdAtDate = new Date(user.created_at);
      expect(createdAtDate.toISOString()).toBe(user.created_at);
      expect(isNaN(createdAtDate.getTime())).toBe(false); // Ensure it's a valid date
    });
  });
});
