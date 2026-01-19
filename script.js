// problem 1
function reverseString(str) {
  if (typeof str !== "string") {
    console.log("Please provide a string");
    return;
  }
  return str.split("").reverse().join("");
}

// problem 2
function countVowels(str) {
  if (typeof str !== "string") {
    console.log("Please provide a string");
    return;
  }

  let vowelCount = 0;
  const vowels = "aeiou";

  for (const chr of str.toLowerCase()) {
    if (vowels.includes(chr)) vowelCount++;
  }

  return vowelCount;
}

//problem 3
function checkPalindrome(str) {
  if (typeof str !== "string") {
    console.log("Please provide a string");
    return;
  }

  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

//problem 4
function findMaxNum(arr) {
  if (!Array.isArray(arr)) {
    console.log("Please provide an array");
    return;
  }
  if (arr.length === 0) {
    console.log("Please provide a non-empty array");
    return;
  }

  for (const item of arr) {
    if (typeof item !== "number") {
      console.log("Please provide an array of numbers only");
      return;
    }
  }

  let maxNum = arr[0];
  for (const num of arr) {
    if (num > maxNum) maxNum = num;
  }
  return maxNum;
}

//problem 5
function removeDuplicate(arr) {
  if (!Array.isArray(arr)) {
    console.log("Please provide an array");
    return;
  }
  return [...new Set(arr)];
}

//problem 6
function sumAllNum(arr) {
  if (!Array.isArray(arr)) {
    console.log("Please provide an array");
    return;
  }

  for (const item of arr) {
    if (typeof item !== "number") {
      console.log("Please provide an array of numbers only");
      return;
    }
  }

  return arr.reduce((accm, curr) => accm + curr, 0);
}

//problem 7
function findEvenNum(arr) {
  if (!Array.isArray(arr)) {
    console.log("Please provide an array");
    return;
  }

  const evenArr = [];
  for (const num of arr) {
    if (typeof num !== "number") {
      console.log("Please provide an array of numbers only");
      return;
    }
    if (num % 2 === 0) evenArr.push(num);
  }
  return evenArr;
}

//problem 8
function makeCapFirst(str) {
  if (typeof str !== "string") {
    console.log("Please provide a string");
    return;
  }

  const wordsArr = str.split(" ");

  const capitalizedArr = [];
  for (const word of wordsArr) {
    if (!word) {
      capitalizedArr.push(word);
      continue;
    }
    const caped = word.charAt(0).toUpperCase() + word.slice(1);
    capitalizedArr.push(caped);
  }

  return capitalizedArr.join(" ");
}

//problem 9
function factorialOfNum(num) {
  if (typeof num !== "number") {
    console.log("Please provide a number");
    return;
  }

  if (num < 0) {
    console.log("Please provide a non-negative number");
    return;
  }

  let result = 1;
  for (let i = 2; i <= num; i++) {
    result *= i;
  }

  return result;
}

//problem 10
function pingPong(num = 20) {
  if (typeof num !== "number") {
    console.log("Please provide a number");
    return;
  }

  const pingPongArr = [];

  for (let i = 1; i <= num; i++) {
    if (i % 15 === 0) {
      pingPongArr.push("PingPong");
    } else if (i % 3 === 0) {
      pingPongArr.push("Ping");
    } else if (i % 5 === 0) {
      pingPongArr.push("Pong");
    } else {
      pingPongArr.push(i);
    }
  }

  return pingPongArr.join(", ");
}

// console.log(reverseString("hello")); 
// console.log(countVowels("programming")); 
// console.log(checkPalindrome("madam")); 
// console.log(findMaxNum([1, 23,355, 4, 53, 0, 2, 6, 87, ])); 
// console.log(removeDuplicate([1, 1, 2, 4, 33, 23, 355, 4, 53, 0, 2, 6, 87])); 
// console.log(sumAllNum([1, 3, 43, 23, 42, 65, 43, 37, 87, 656,])); 
// console.log(findEvenNum([1, 3, 43, 23, 42, 65, 43, 37, 87, 656,])); 
// console.log(makeCapFirst("hello world")); 
// console.log(factorialOfNum(5)); 
// console.log(pingPong());