/**
 * Task 1

একটি variable আছে let price = "500"
➡️ এটাকে number এ convert করে 15% discount কেটে final price বের করো।
 */

let price = "500";
price = parseInt(price);
let discount = (price * 15) / 100;
finalPrice = price - discount;
console.log("total price :", finalPrice);
