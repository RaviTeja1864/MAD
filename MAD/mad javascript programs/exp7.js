let arr = [10, 20, 30, 40];

arr.push(50);
console.log("After push:", arr);

arr.pop();
console.log("After pop:", arr);

arr.shift();
console.log("After shift:", arr);

arr.unshift(5);
console.log("After unshift:", arr);

let sliced = arr.slice(1, 3);
console.log("Slice (1,3):", sliced);

arr.splice(1, 1, 15);
console.log("After splice:", arr);

let doubled = arr.map(n => n * 2);
console.log("After map:", doubled);

let filtered = arr.filter(n => n > 15);
console.log("After filter:", filtered);

arr.forEach(n => console.log("forEach value:", n));

arr.sort((a, b) => a - b);
console.log("After sort:", arr);

arr.reverse();
console.log("After reverse:", arr);
