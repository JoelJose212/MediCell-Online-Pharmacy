import { describe, it, expect, vi } from "vitest";
import { useHealthProductCategories, fetchHealthProducts, type HealthProduct } from "@/utils/healthProductUtils";

describe("healthProductUtils", () => {
  describe("useHealthProductCategories", () => {
    it("should return categories including 'All' and deduplicate", () => {
      const mockProducts = [
        { category: "Vitamins" },
        { category: "Supplements" },
        { category: "Vitamins" },
        { category: "Personal Care" },
      ] as HealthProduct[];

      const categories = useHealthProductCategories(mockProducts);

      expect(categories).toEqual(["All", "Vitamins", "Supplements", "Personal Care"]);
    });

    it("should just return ['All'] for empty product list", () => {
      const categories = useHealthProductCategories([]);
      expect(categories).toEqual(["All"]);
    });
  });

  describe("fetchHealthProducts", () => {
    it("should fetch health products successfully", async () => {
      const mockData = [
        { id: "1", name: "Vitamin C" },
        { id: "2", name: "Omega 3" }
      ];

      const mockSupabase = {
        from: vi.fn().mockReturnThis(),
        select: vi.fn().mockReturnThis(),
        order: vi.fn().mockResolvedValue({
          data: mockData,
          error: null
        })
      };

      const result = await fetchHealthProducts(mockSupabase);

      expect(mockSupabase.from).toHaveBeenCalledWith("health_products");
      expect(mockSupabase.select).toHaveBeenCalledWith("*");
      expect(mockSupabase.order).toHaveBeenCalledWith("created_at", { ascending: true });
      expect(result).toEqual(mockData);
    });

    it("should return empty array when data is null", async () => {
      const mockSupabase = {
        from: vi.fn().mockReturnThis(),
        select: vi.fn().mockReturnThis(),
        order: vi.fn().mockResolvedValue({
          data: null,
          error: null
        })
      };

      const result = await fetchHealthProducts(mockSupabase);
      expect(result).toEqual([]);
    });

    it("should throw an error when fetch fails", async () => {
      const mockSupabase = {
        from: vi.fn().mockReturnThis(),
        select: vi.fn().mockReturnThis(),
        order: vi.fn().mockResolvedValue({
          data: null,
          error: { message: "Database connection failed" }
        })
      };

      await expect(fetchHealthProducts(mockSupabase)).rejects.toThrow("Database connection failed");
    });
  });
});
