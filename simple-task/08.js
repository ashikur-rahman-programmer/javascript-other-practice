/**
 * ✅ Task 8 (Nested condition)

একজন student এর:

marks

attendance

➡️ Result:

Pass

Fail

Not Allowed (attendance < 75)


////

marks ও attendance দেয়া আছে এবং আমরা 3টি condition চেক করবো:

Attendance যদি 75% এর নিচে হয়, তখন "Not Allowed"

Attendance যদি 75% এর উপরে হয়, তবে marks এর উপর ভিত্তি করে "Pass" বা "Fail" নির্ধারণ হবে।
 */

let attendance = 75;
let marks = 70;

if (attendance < 75) {
  console.log("Not Allowed");
} else {
  if (marks >= 50) {
    console.log("Passed");
  } else {
    console.log("Failed");
  }
}
