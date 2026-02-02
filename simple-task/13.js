/**
 * Task 13

একটি string loop করে:

vowel count

consonant count
বের করো।
 */
let str = "JavaScript2026!";
let vowel = 0;
let constants = 0;

let lowerCase = str.toLowerCase();
for (let char of lowerCase) {
  if (char >= "a" && char <= "z") {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      vowel++;
    } else {
      constants++;
    }
  }
}

console.log("vowel number :", vowel);
console.log("constants number :", constants);
