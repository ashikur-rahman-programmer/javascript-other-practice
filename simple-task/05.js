/**
 * ✅ Task 5

একটি string palindrome কিনা check করো
(উল্টালে একই থাকে কিনা)

"madam" → true
"hello" → false

 */

let str = "madam";
let reversed = str.split("").reverse().join("");
if (str === reversed) {
  console.log("palindrome");
} else {
  console.log("❌");
}

let str2 = "hello";
let reversed2 = str2.split("").reverse().join("");
if (str2 === reversed2) {
  console.log("palindrome");
} else {
  console.log("not a palindrome❌");
}
