// Normal Function
function add(a, b) {
  return a + b;
}

// Anonymous Function
let multiply = function (a, b) {
  return a * b;
};

// Arrow Function
let subtract = (a, b) => a - b;

console.log(add(5, 3));       // 8
console.log(multiply(5, 3));  // 15
console.log(subtract(5, 3));  // 2
