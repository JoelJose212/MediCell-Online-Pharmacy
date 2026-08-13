import { describe, it, expect } from "vitest";
import { cn } from "../lib/utils";

describe("cn utility", () => {
  it("should merge standard classes", () => {
    expect(cn("class1", "class2")).toBe("class1 class2");
  });

  it("should handle conditional classes", () => {
    expect(cn("class1", true && "class2", false && "class3")).toBe("class1 class2");
    expect(cn("class1", { class2: true, class3: false })).toBe("class1 class2");
  });

  it("should correctly merge and override tailwind classes", () => {
    // twMerge will override px-2 and py-1 with p-3
    expect(cn("px-2 py-1", "p-3")).toBe("p-3");
    // twMerge will override bg-red-500 with bg-blue-500
    expect(cn("bg-red-500 text-white", "bg-blue-500")).toBe("text-white bg-blue-500");
  });

  it("should ignore undefined, null, and false values", () => {
    expect(cn("class1", undefined, "class2", null, false, "class3")).toBe("class1 class2 class3");
  });

  it("should handle arrays of classes", () => {
    expect(cn(["class1", "class2"], "class3")).toBe("class1 class2 class3");
  });
});
