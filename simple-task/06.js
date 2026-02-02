/**
 * ✅ Task 6 (Advance)

একটি sentence থেকে:

সবচেয়ে বড় word

সবচেয়ে ছোট word
বের করো।
 */

let sentence = "JavaScript is fun and very powerful";
let words = sentence.split(" ");
let bigWord = words[0];
let smallWord = words[0];

// big words
for (let word of words) {
  if (word.length > bigWord.length) {
    bigWord = word;
  }
}
for (let word of words) {
  if (word.length < smallWord.length) {
    smallWord = word;
  }
}

console.log(bigWord);
console.log(smallWord);
