import { performance } from "perf_hooks";

interface Medicine {
  id: string;
  name: string;
  price: number;
  original_price: number;
  image: string;
  in_stock: boolean;
  prescription: boolean;
}

const allMedicines: Medicine[] = Array.from({ length: 5000 }, (_, i) => ({
  id: `med-${i}`,
  name: `Medicine${i}`,
  price: 100,
  original_price: 120,
  image: "",
  in_stock: true,
  prescription: false,
}));

const prescriptionNames = Array.from({ length: 50 }, (_, i) => `Medicine${i * 100}`);
prescriptionNames.push("UnknownMed1", "UnknownMed2", "UnknownMed3");

function baseline() {
  const start = performance.now();
  const matchedMedicines = prescriptionNames
    .map((name) => {
      const normalizedName = name.toLowerCase();
      return allMedicines.find(
        (m) => m.name.toLowerCase() === normalizedName
      );
    })
    .filter(Boolean) as Medicine[];

  const unmatchedNames = prescriptionNames.filter(
    (name) =>
      !allMedicines.some(
        (m) => m.name.toLowerCase() === name.toLowerCase()
      )
  );
  const end = performance.now();
  return { time: end - start, matched: matchedMedicines.length, unmatched: unmatchedNames.length };
}

function optimized() {
  const start = performance.now();

  const medicineMap = new Map<string, Medicine>();
  for (let i = 0; i < allMedicines.length; i++) {
    medicineMap.set(allMedicines[i].name.toLowerCase(), allMedicines[i]);
  }

  const matchedMedicines: Medicine[] = [];
  const unmatchedNames: string[] = [];

  for (let i = 0; i < prescriptionNames.length; i++) {
    const name = prescriptionNames[i];
    const med = medicineMap.get(name.toLowerCase());
    if (med) {
      matchedMedicines.push(med);
    } else {
      unmatchedNames.push(name);
    }
  }

  const end = performance.now();
  return { time: end - start, matched: matchedMedicines.length, unmatched: unmatchedNames.length };
}

// Warmup
for (let i = 0; i < 100; i++) {
  baseline();
  optimized();
}

let baselineTime = 0;
let optimizedTime = 0;
const iterations = 1000;

for (let i = 0; i < iterations; i++) {
  baselineTime += baseline().time;
  optimizedTime += optimized().time;
}

console.log(`Baseline Average: ${(baselineTime / iterations).toFixed(4)} ms`);
console.log(`Optimized Average: ${(optimizedTime / iterations).toFixed(4)} ms`);
console.log(`Speedup: ${(baselineTime / optimizedTime).toFixed(2)}x`);
