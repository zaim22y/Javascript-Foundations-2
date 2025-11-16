//  Mathematical Functions:
// Factorial: Write a function to calculate the factorial of a given number.
    function factorial(n) {
    if (n < 0) return undefined; // Factorial is not defined for negative numbers
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// example:
console.log(factorial(0)); // 1
console.log(factorial(5)); // 120
console.log(factorial(7)); // 5040
console.log(factorial(-3)); // undefined


// Prime Number Check: Create a function to check if a number is prime or not.
function isPrime(n) {
    if (n <= 1) return false; // 0 and 1 are not prime
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false; // divisible by a number other than 1 and itself
        }
    }
    return true;
}

// exapmle:
console.log(isPrime(2));  // true
console.log(isPrime(3));  // true
console.log(isPrime(4));  // false
console.log(isPrime(17)); // true
console.log(isPrime(1));  // false


// Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms.
function fibonacciSequence(n) {
  const seq = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) {
      seq.push(0);
    } else if (i === 1) {
      seq.push(1);
    } else {
      // each new term is the sum of the two preceding terms
      seq.push(seq[i - 1] + seq[i - 2]);
    }
  }
  return seq;
}

//  example:
console.log(fibonacciSequence(1));  // [0]
console.log(fibonacciSequence(2));  // [0, 1]
console.log(fibonacciSequence(6));  // [0, 1, 1, 2, 3, 5]
console.log(fibonacciSequence(10)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]






