/**
 * ✅ Task 10

একটি array এর সব even number এর:

square বের করো

total যোগফল বের করো
 */

let arr = [2, 1, 8, 45, 92, 12, 65, 41, 22];
let total = 0;
let squares = [];
for (let num of arr) {
  if (num % 2 === 0) {
    let square = num * num;
    squares.push(square);
    total += square;
  }
}
console.log(`this is square array ${squares}`);
console.log(`this is total  ${total}`);

/**
 * Loop দিয়ে array traverse করছো

Even number চেক করছো: if (num % 2 === 0)

Even number এর square বের করছো: let square = num * num

Squares array তে push করছো: squares.push(square)

Total যোগফল হিসাব করছো: total += square
 */
