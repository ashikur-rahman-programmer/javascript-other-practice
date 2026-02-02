/**
 * Task 11 (Advance Logic)

একটি array থেকে second largest number বের করো
(sort ছাড়া)
 */

let arr = [11, 24, 48, 11, 76, 98, 45, 47, 15, 31];

let first = -Infinity;
let second = -Infinity;

for (let num of arr) {
  if (num > first) {
    second = first;
    first = num;
  } else if (num > second && num !== first) {
    second = num;
  }
}
console.log(first);
console.log(second);
