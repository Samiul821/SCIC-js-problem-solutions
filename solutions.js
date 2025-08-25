// Problem 1: Reverse String
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

const result1 = reverseString("hello");
// console.log(result1);

// Problem 2: Count Vowels
function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;
  for (const ch of str.toLowerCase()) {
    if (vowels.indexOf(ch) !== -1) count++;
  }
  return count;
}

const result2 = countVowels("Programming");
// console.log(result2);

// Problem 3: Check Palindrome
function isPalindrome(str) {
  const normalized = str.toLowerCase();
  const reversed = reverseString(normalized);
  return normalized === reversed;
}

const result3 = isPalindrome("madam");
// console.log(result3);

// Problem 4: Find Maximum Number
function findMax(arr) {
  if (arr.length === 0) return undefined;
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

const result4 = findMax([5, 1, 9, 3, 20]);
// console.log(result4);

// Problem 5: Remove Duplicates
function removeDuplicates(arr) {
  const unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (unique.indexOf(arr[i]) === -1) unique.push(arr[i]);
  }
  return unique;
}

const result5 = removeDuplicates([1, 1, 2, 4, 4, 5, 6, 6]);
// console.log(result5);

// Problem 6: Sum of All Numbers
function sumArray(arr) {
  let sum = 0;
  for (const num of arr) sum += num;
  return sum;
}

const result6 = sumArray([1, 2, 3, 4]);
// console.log(result6);

// Problem 7: Find Even Numbers
function findEvenNumbers(arr) {
  const evens = [];
  for (const num of arr) {
    if (num % 2 === 0) evens.push(num);
  }
  return evens;
}

const result7 = findEvenNumbers([1, 2, 3, 4, 5, 6]);
// console.log(result7);

// Problem 8: Capitalize First Letter of Each Word
function capitalizWords(sentence) {
  const words = sentence.split(" ");
  const capitalized = words.map((word) => {
    if (word.length === 0) return "";
    return word[0].toUpperCase() + word.slice(1);
  });
  return capitalized.join(" ");
}

const result8 = capitalizWords("hello world");
// console.log(result8);

// Problem 9: Factorial of a Number
function factorial(n) {
  if (n < 0) {
    return undefined;
  }
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

const result9 = factorial(5);
// console.log(result9);

// Problem 10: PingPong Chanllege
function pingPong() {
  const output = [];
  for (let i = 1; i <= 20; i++) {
    let word = "";
    if (i % 3 === 0) word += "Ping";
    if (i % 5 === 0) word += "Pong";
    output.push(word || i);
  }
  return output;
}

const result10 = pingPong().join(", ");
console.log(result10);
