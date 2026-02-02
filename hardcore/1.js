/***
 * 🧩 Problem
const formData = {
  username: "ashik_123",
  password: "12345",
  email: "",
  age: 17
};

const rules = {
  username: true,
  password: true,
  email: true,
  age: true
};

🎯 Task

👉 Loop ব্যবহার করে চেক করো:

কোনো value empty string হলে ❌ invalid

age < 18 হলে ❌ invalid

সব valid হলে "Form Submitted"

না হলে "Validation Failed"

🚨 Condition hard ভাবে সাজাতে হবে
🧠 Real project: Signup / Registration system
 */

const formData = {
  username: "ashik_123",
  password: "12345",
  email: "",
  age: 17,
};

const rules = {
  username: true,
  password: true,
  email: true,
  age: true,
};

let isValid = true;
for (let data in formData) {
  let value = formData[data];

  if (value === "" || (data === "age" && value < 18)) {
    isValid = false;
    break;
  }
}

if (isValid) {
  console.log("Form Submitted");
} else {
  console.log("Validation Failed");
}
