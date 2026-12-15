
 // Restaurant bill calculator

const billText = "127";
const friends = 5;
const wallet = 30;

const bill = Number(billText);

const remainder = bill % friends;
const share = (bill - remainder) / friends;

const isEven = friends % 2 === 0;
const isOdd = friends % 2 === 1;
const isExact = remainder === 0;

const canPay = wallet >= share && bill > 0;

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Remainder:", remainder);
console.log("Even:", isEven);
console.log("Odd:", isOdd);
console.log("Exact split:", isExact);
console.log("Can pay:", canPay);

// Number("ten") returns NaN because "ten" is not a numeric string.
console.log(Number("ten"));
