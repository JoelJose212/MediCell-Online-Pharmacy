const NUM_DB_ITEMS = 1000;
const NUM_PRODUCTS = 1000;

const dbItems = Array.from({ length: NUM_DB_ITEMS }, (_, i) => ({
  product_id: `prod_${i}`,
  product_type: i % 2 === 0 ? "medicine" : "health_product",
  quantity: 1
}));

const medicines = Array.from({ length: NUM_PRODUCTS }, (_, i) => ({
  id: `prod_${i}`,
  name: `Medicine ${i}`,
  price: 10,
  original_price: 15,
  image: "img",
  in_stock: true,
  prescription: false
}));

console.time("Baseline");
for(let k = 0; k < 100; k++) {
  const enrichedItems = [];
  medicines.forEach((med) => {
    const cartItem = dbItems.find(i => i.product_id === med.id);
    if (cartItem) {
      enrichedItems.push({
        id: "random",
        productId: med.id,
        quantity: cartItem.quantity
      });
    }
  });
}
console.timeEnd("Baseline");

console.time("Optimized");
for(let k = 0; k < 100; k++) {
  const enrichedItems = [];
  const dbItemsMap = new Map(dbItems.map(i => [i.product_id, i]));
  medicines.forEach((med) => {
    const cartItem = dbItemsMap.get(med.id);
    if (cartItem) {
      enrichedItems.push({
        id: "random",
        productId: med.id,
        quantity: cartItem.quantity
      });
    }
  });
}
console.timeEnd("Optimized");
