//   Array Functions:
// Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.
// Function to find maximum value
function findMax(arr) {
    return Math.max(...arr);
}

// Function to find minimum value
function findMin(arr) {
    return Math.min(...arr);
}

// example:
const numbers = [3, 7, 1, 9, 4];

console.log(findMax(numbers)); // 9
console.log(findMin(numbers)); // 1


// Sum of Array: Create a function that calculates the sum of all elements in an array.
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}


//  example:
console.log(sumArray([1, 2, 3, 4, 5])); // 15
console.log(sumArray([10, 20, 30]));    // 60
console.log(sumArray([]));              // 0


// Filter Array: Implement a function that filters out elements from an array based on a given condition.
function filterArray(arr, conditionFunc) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (conditionFunc(arr[i])) {
            result.push(arr[i]);
        }
    }
    return result;
}

// example:
// Filter out even numbers
const numbers = [1, 2, 3, 4, 5, 6];
const evens = filterArray(numbers, num => num % 2 === 0);
console.log(evens); // [2, 4, 6]

// Filter numbers greater than 3
const greaterThanThree = filterArray(numbers, num => num > 3);
console.log(greaterThanThree); // [4, 5, 6]
