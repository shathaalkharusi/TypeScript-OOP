// Task 4: checkout
// One class uses different objects through one interface.
//
// - Card implements PaymentMethod. Its name is "card". The constructor takes the last digits. pay returns: Paid 30 by card *1234
// - Cash implements PaymentMethod. Its name is "cash". pay returns: Paid 5 in cash
// - Checkout receives a PaymentMethod in the constructor (private).
// - buy(prices) adds the prices and calls pay with the sum.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Paid 30 by card *1234
// Paid 5 in cash

interface PaymentMethod {
  name: string;
  pay(amount: number): string;
}

// Write the classes Card, Cash and Checkout here.

const card = new Checkout(new Card("1234"));
const cash = new Checkout(new Cash());

console.log(card.buy([10, 20]));
console.log(cash.buy([5]));
