import { performance } from "perf_hooks";

const M = 1000;
const N = 1000;

const dbItems = Array.from({ length: M }, (_, i) => ({
  product_id: `prod_${i}`,
  product_type: i % 2 === 0 ? "medicine" : "health_product",
  quantity: 1,
}));

const products = Array.from({ length: N }, (_, i) => ({
  id: `prod_${i}`,
  name: `Product ${i}`,
  price: 10,
  original_price: 12,
  image: "img",
  in_stock: true,
}));

// Baseline implementation
function baseline() {
  const enrichedItems = [];
  products.forEach((prod) => {
    const cartItem = dbItems.find(i => i.product_id === prod.id);
    if (cartItem) {
      enrichedItems.push({
        id: "random",
        productId: prod.id,
        quantity: cartItem.quantity,
      });
    }
  });
  return enrichedItems;
}

// Optimized implementation
function optimized() {
  const enrichedItems = [];
  const dbItemsMap = new Map(dbItems.map(i => [i.product_id, i]));
  products.forEach((prod) => {
    const cartItem = dbItemsMap.get(prod.id);
    if (cartItem) {
      enrichedItems.push({
        id: "random",
        productId: prod.id,
        quantity: cartItem.quantity,
      });
    }
  });
  return enrichedItems;
}

// Warm up
baseline();
optimized();

// Run benchmark
const iterations = 1000;

const startBaseline = performance.now();
for (let i = 0; i < iterations; i++) {
  baseline();
}
const endBaseline = performance.now();
const timeBaseline = endBaseline - startBaseline;

const startOptimized = performance.now();
for (let i = 0; i < iterations; i++) {
  optimized();
}
const endOptimized = performance.now();
const timeOptimized = endOptimized - startOptimized;

console.log(`Baseline: ${timeBaseline.toFixed(2)} ms`);
console.log(`Optimized: ${timeOptimized.toFixed(2)} ms`);
console.log(`Improvement: ${((timeBaseline - timeOptimized) / timeBaseline * 100).toFixed(2)}%`);
