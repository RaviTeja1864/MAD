function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function squareOfPrime(n) {
  if (isPrime(n)) {
    return n * n;
  } else {
    return "Not a prime number";
  }
}

console.log(squareOfPrime(7)); // 49
console.log(squareOfPrime(10)); // Not a prime number
