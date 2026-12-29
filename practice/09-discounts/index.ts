// Task 9: discounts
// Give a function different objects with the same interface.
//
// - All three classes implement Discount.
// - NoDiscount returns the same price.
// - Percent takes a number in the constructor and takes away this percent.
// - Fixed takes an amount and takes it away. The price is never less than 0.
// - Do not change finalPrice.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 100
// 80
// 70
// 0

interface Discount {
  apply(price: number): number;
}

// Write the classes NoDiscount, Percent and Fixed here.

function finalPrice(price: number, discount: Discount): number {
  return discount.apply(price);
}

console.log(finalPrice(100, new NoDiscount()));
console.log(finalPrice(100, new Percent(20)));
console.log(finalPrice(100, new Fixed(30)));
console.log(finalPrice(10, new Fixed(30)));
