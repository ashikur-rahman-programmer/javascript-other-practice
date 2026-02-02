/**
 * OBJECT TASKS
✅ Task 15

একটি object এর:

key count

value count
বের করো।
 */
let obj = {
  name: "John",
  age: 30,
  city: "New York",
};
let keyCount = Object.keys(obj).length;
let valueCount = Object.values(obj).length;

console.log("key count :", keyCount);
console.log("value count :", valueCount);
