let data = [
  { value: 12 },
  { value: -5 },
  { value: 7 },
  { value: 3 },
  { value: 0 }
];

let smallestPositive = Infinity;

for (let obj of data) {
  if (obj.value > 0 && obj.value < smallestPositive) {
    smallestPositive = obj.value;
  }
}

console.log(smallestPositive); // 3
