/**
 * const apiUsers = [
  { id: 1, name: "Ashik", email: "a@gmail.com" },
  { id: 2, name: "", email: "b@gmail.com" },
  { id: 3, email: "c@gmail.com" }
];
🎯 Task
👉 নতুন array বানাও যেখানে:

name missing বা empty হলে বাদ যাবে

valid user object push হবে

🧠 Real project: API response clean করা
🚨 frontend crash বাঁচাতে লাগে
*/
const apiUsers = [
  { id: 1, name: "Ashik", email: "a@gmail.com" },
  { id: 2, name: "", email: "b@gmail.com" },
  { id: 3, email: "c@gmail.com" },
];

let newArray = [];
for (let user of apiUsers) {
  if (user.name) {
    newArray.push(user);
  }
}
console.log(newArray);
