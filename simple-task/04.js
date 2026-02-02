/**
 * STRING TASKS
✅ Task 4

একটি string থেকে:

মোট character

শুধু letter count

শুধু number count
বের করো।

let str = "JavaScript2026!";
*/
let str = "JavaScript2026!";
console.log(`total character : ${str.length}`);

// letterCount
let letterCount = 0;
for (let char of str) {
  if ((char >= "A" && char >= "Z") || (char >= "a" && char >= "z")) {
    letterCount++;
  }
}
console.log(`letter  ${letterCount}`);

// number count
let numCount = 0;
for (let char of str) {
  if (char >= "0" && char >= "9") {
    numCount++;
  }
}
console.log(`number : ${numCount}`);
