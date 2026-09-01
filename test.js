let a = 5;
let b = 10;
[a, b] = [b, a];
console.log(`a: ${a}, b: ${b}`); // a: 10, b: 5

let numbers = [4, 9, 2, 7, 5];
let max = Math.max(...numbers);
console.log(max); // 9

let str = "JavaScript is awesome";
let vowelCount = str.match(/[aeiou]/gi)?.length || 0;
console.log(vowelCount); // 8

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(isPrime(17)); // true

function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("hello"))

let nums = [1, 2, 3, 4, 5, 6];
let sumEven = nums.filter(n => n % 2 === 0).reduce((sum, n) => sum + n, 0);
console.log(sumEven); // 12

let arr = [1, 2, 3, 2, 4, 1, 5];
let uniqueArr = [...new Set(arr)];                           //IDK
console.log(uniqueArr); // [1, 2, 3, 4, 5]

for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5)); // 120

let car = { brand: "Toyota", model: "Corolla", year: 2020, color: "blue" };
for (let key in car) {
  console.log(`${key}: ${car[key]}`);
}