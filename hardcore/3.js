/**
 * const cart = [
  { name: "Laptop", price: 50000, qty: 1 },
  { name: "Mouse", price: 500, qty: 2 },
  { name: "Keyboard", price: 1500, qty: 1 }
];
🎯 Task
👉 Loop দিয়ে calculate করো:

total price

যদি total > 52000 হয় → 10% discount

final payable amount print করো

🧠 Real project: E-commerce checkout logic
🚨 Calculation ভুল হলে company loss 😬


 */

const cart = [
  { name: "Laptop", price: 50000, qty: 1 },
  { name: "Mouse", price: 500, qty: 2 },
  { name: "Keyboard", price: 1500, qty: 1 },
];

let total = 0;

for (let i in cart) {
  let item = cart[i];

  total += item.price * item.qty;
}

if (total > 52000) {
  let discount = total * 0.1;
  let disAmount = (total - discount).toFixed(2);
  console.log(`10% discount price ${disAmount} and save money ${discount}`);
} else {
  console.log(`Total price ${total}`);
}
