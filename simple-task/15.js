/**
 * Task 16

object থেকে শুধু:

string value গুলো print করো

number value গুলো যোগ করো
 */

let obj = {
  name: "ashik",
  age: 24,
  city: "pabna",
  salary: 18000,
};

let sum = 0;

for (let key in obj) {
  let value = obj[key];

  if (typeof value === "string") {
    console.log("string value", value);
  } else if (typeof value === "number") {
    sum += value;
  }
}
console.log(sum);
