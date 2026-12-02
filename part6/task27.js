const productName = "Shirt";
const productPrice = 1500;
const quantity = 3;
const discount = 10;   

const subtotal = productPrice * quantity;
const finalTotal = subtotal - (subtotal * discount / 100);

console.log("Product:", productName);
console.log("Final Total: Rs.", finalTotal);  