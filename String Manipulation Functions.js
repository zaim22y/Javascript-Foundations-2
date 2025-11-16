                        // String Manipulation Functions:
// Reverse a String: Write a function that reverses a given string.
function reverseString(str) {
    return str.split('').reverse().join('');
}
// example:
console.log(reverseString("hello")); // "olleh"
console.log(reverseString("world")); // "dlrow"
console.log(reverseString("abc"));   // "cba"


// Count Characters: Create a function that counts the number of characters in a string.
function countCharacters(str) {
    return str.length;
}
// example:
console.log(countCharacters("hello")); // 5
console.log(countCharacters("world!")); // 6
console.log(countCharacters(""));       // 0


// Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
function capitalizeWords(sentence) {
    return sentence
        .split(' ')                     // Split sentence into words
        .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize first letter
        .join(' ');                     // Join words back into a sentence
}

// example:
console.log(capitalizeWords("hello world"));       // "Hello World"
console.log(capitalizeWords("javaScript is fun")); // "JavaScript Is Fun"
console.log(capitalizeWords("capitalize every word")); // "Capitalize Every Word"


                            

                        