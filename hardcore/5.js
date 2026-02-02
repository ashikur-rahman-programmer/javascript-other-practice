/**
 * const emails = [
  "a@gmail.com",
  "b@gmail.com",
  "a@gmail.com",
  "c@gmail.com",
  "b@gmail.com"
];
🎯 Task
👉 Loop + condition দিয়ে:

duplicate emails বের করো

unique emails আলাদা array তে রাখো

🧠 Real project: Signup duplicate email detection
 */

const emails = [
  "a@gmail.com",
  "b@gmail.com",
  "a@gmail.com",
  "c@gmail.com",
  "b@gmail.com",
];

let uniqueMail = [];
let duplicate = [];

for (let email of emails) {
  if (uniqueMail.includes(email)) {
    duplicate.push(email);
  } else {
    uniqueMail.push(email);
  }
}
console.log("uniqueMail:", uniqueMail);
console.log("duplicate:", duplicate);
