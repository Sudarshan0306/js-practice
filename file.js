let num = 123;
// console.log(num);

const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Hello, world!");
  }, 1000);
});
promise.then((message) => {
  // console.log(message);
});

const deepClone = (obj) => {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item));
  }
  const clonedObj = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }
  return clonedObj;
};

const original = {
  name: "John",
  age: 30,
  hobbies: ["reading", "gaming"],
  address: {
    city: "New York",
    zip: 10001,
  },
};

// const cloned = deepClone(original);
// cloned.name = "Jane";
// cloned.hobbies.push("cooking");
// console.log(original); // Original object remains unchanged
// console.log(cloned);

const memoization = (fn) => {
  let cache = {};

  return function (...args) {
    const key = JSON.stringify(args);
    if (cache[key]) {
      return cache[key];
    } else {
      const result = fn(...args);
      cache[key] = result;
      return result;
    }
  };
};
const fibonacci = (n) => {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
};
const memoizedFibonacci = memoization(fibonacci);
// console.log(memoizedFibonacci(10));

const debounce = (fn, delay) => {
  let timeoutId;
  return function (...args) {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
};
const log = () => {
  // console.log("Debounced function executed");
};
const debouncedLog = debounce(log, 2000);
debouncedLog();
debouncedLog();
const throttle = (fn, delay) => {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
};

const curry = (fn) => {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    } else {
      return function (...args2) {
        return curried(...args, ...args2);
      };
    }
  };
};
const add = (a, b, c) => {
  return a + b + c;
};
const curriedAdd = curry(add);
// console.log(curriedAdd(1)(2)(3)); // 6

const customBind = (fn, context, ...args) => {
  return function (...args2) {
    return fn.apply(context, [...args, ...args2]);
  };
};
const person = {
  name: "John",
  greet: function ({ age = 25 } = {}) {
    console.log(`${age}, ${this.name}`);
  },
};

// person.greet({age: 30})
// const greetApply = person.greet.call(person, "Apply");
// greet2()
// const greetCall = person.greet.apply(person, ["Call"]); // Hello, John
const greetBind = person.greet.bind(person, "Bind");
// greetBind()

const boundGreet = customBind(person.greet, person, "Hello");
// boundGreet(); // Hello, John
const customCall = (fn, context, ...args) => {
  return fn.apply(context, args);
};
const customApply = (fn, context, args) => {
  return fn.apply(context, args);
};
const customSetImmediate = (fn) => {
  return setTimeout(fn, 0);
};

const customSetTimeout = (fn, delay) => {
  return setTimeout(fn, delay);
};
const timeout = customSetTimeout(() => {
  // console.log("Timeout executed");
}, 1000);
const customSetInterval = (fn, interval) => {
  return setInterval(fn, interval);
};
const customClearTimeout = (timeoutId) => {
  return clearTimeout(timeoutId);
};

const uniqueWords = (str) => {
  return Array.from(new Set(str.split("")));
};
// console.log(uniqueWords("sudarshan"));

function test() {
  if (true) {
    var x = 10;
    var y = 20;
  }
  console.log(x);
  console.log(y);
}
// test();

// console.log(typeof NaN);
// console.log(NaN === NaN);

// function Person(name) {
//   this.name = name;
// }
// Person.prototype.sayHello = function () {
//   console.log(`Hi, I'm ${this.name}`);
// };

// const p1 = new Person("Tom");
// p1.sayHello();

// delete p1.sayHello;
// p1.sayHello()

const a = {};
const b = { key: "b" };
const c = { key: "c" };

a[b] = 123;
a[c] = 456;

// console.log(a[b]);

const obj = {
  name: "Alice",
  greet: function () {
    console.log(this.name);
  },
};
// obj.greet();

// function outer() {
//   let count = 0;
//   return function inner() {
//     count++;
//     console.log(count);
//   };
// }

// const fn = outer();
// fn();
// fn();
// fn();

var x = 21;
var girl = function () {
  console.log(x);
  var x = 20;
};
// girl()

const arr1 = [1, 2, 3];
const arr2 = [...arr1];

arr2.push(4);

// console.log(arr1);
// console.log(arr2);

// let ax = 'dda';
// console.log(!!ax);
// console.log(!!"Hello");
// console.log(!!0);
// console.log(!!1);

// const user = {id: 101, name: "Max"}
// const {name: username, id: userid} = user;

// console.log(username, userid);

// async function fetchData() {
//   console.log("a");
//   await Promise.resolve();
//   console.log("b");
// }

// console.log("c");
// fetchData();
// console.log("d");

// for (let i = 0; i < 3; i++) {
//   setTimeout(() => console.log(i), i * 100);
// }

// console.log("a");
// const promise2 = new Promise((resolve, reject) => {
//   resolve("Resolved");
//   reject("Rejected");
// });
// promise2
//   .then((message) => console.log(message))
//   .catch((err) => console.log(err));
// console.log("b");

const obj1 = {};
const key = { id: 1 };

obj[key] = "value";
// console.log(obj["[object Object]"]);

function show({ name = "default", age = 25 } = {}) {
  console.log("abcd", 30);
}
// show()

// setTimeout(() => {
//   console.log("Timeout");
// }, 0);

// for (let i = 0; i < 1e8; i++) {} // blocking loop

// console.log("End");

const memoize = (fn) => {
  const cache = {};

  return function (...args) {
    const key = JSON.stringify(args);
    if (cache[key]) {
      return cache[key];
    }

    return (cache[key] = fn.apply(this.args));
  };
};

const findSingle = (arr) => {
  return arr.find((item) => arr.indexOf(item) === arr.lastIndexOf(item));
};
// console.log(findSingle([2, 3, 2, 4, 2]));

const testArray = [2, 3, 2, 4, 2];

const pairSum = (arr, target) => {
  const result = [];

  const seen = new Set();

  for (const num of arr) {
    let complement = target - num;
    if (seen.has(complement)) {
      result.push([num, complement]);
    }
    seen.add(num);
  }
  return result;
};
// console.log(pairSum([1, 3, 2, 2, 4], 4));

const customTranform = (word) => {
  const reversed = word.split("").reverse();
  return reversed
    .map((char, idx) =>
      idx % 2 === 0 ? char.toUpperCase() : char.toLowerCase()
    )
    .join("");
};

function transformName(fullName) {
  return fullName.split(" ").map(transformWord).join(" ");
}

// console.log(customTranform("Sudarshan Shinde"));

function hasVowels(str) {
  const vowels = "aeiouAEIOU";
  for (let char of str) {
    if (vowels.includes(char)) return true;
  }
  return false;
}

// console.log(hasVowels("JS"));    // false
// console.log(hasVowels("React")); //

// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler
// Sudarshan Shinde => NsaUhdSar EsdHni

const reverseOrder = (str) => {
  // let arrayOfStr = str.split(' ')
  // // console.log(arrayOfStr)
  // let newArray = []

  // for (let i = 0; i < arrayOfStr.length; i++ ) {
  //     let splitted = arrayOfStr[i].split('');
  //     for (let j = 0; j < splitted.length; j++) {
  //         let length = (splitted.length - 1) - j;
  //         if (j <= length) {
  //             newArray.push(splitted[length].toUpperCase(), splitted[j].toLowerCase());
  //         }
  //     }

  // }
  // return newArray.join('').split();

  const words = str.split(" ");
  const transformedWords = [];

  for (let word of words) {
    const chars = word.split("");
    let newWord = [];

    let left = 0;
    let right = chars.length - 1;

    while (left <= right) {
      if (right !== left) {
        newWord.push(chars[right].toUpperCase(), chars[left].toLowerCase());
      } else {
        newWord.push(chars[left]);
      }
      left++;
      right--;
    }

    transformedWords.push(newWord.join(""));
  }

  return transformedWords.join(" ");
};
// console.log(reverseOrder("Sudarshan Shinde"));

const twoSum = (nums, target) => {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
};

// console.log(twoSum([3, 2, 4], 6));

// console.log(Math.floor(121 / 10));

const palindrome = (x) => {
  // return x.toString().split("").reverse().join("") === x.toString();\
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;

  let reversed = 0;

  while (x > reversed) {
    reversed = reversed * 10 + (x % 10);
    x = Math.floor(x / 10);
  }
  return x === reversed || x === Math.floor(reversed / 10);
};

// console.log(palindrome(121));

const romanToInt = (s) => {
  const romanMap = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let total = 0;

  for (let i = 0; i < s.length; i++) {
    const current = romanMap[s[i]];
    const next = romanMap[s[i + 1]];

    if (next > current) {
      total += next - current;
      i++;
    } else {
      total += current;
    }
  }
  return total;
};

// console.log(romanToInt("VIII"));

var runningSum = function (nums) {
  let result = [];
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
    result.push(total);
  }
  return result;
};

// console.log(runningSum([1, 2, 3, 4]));

const longestCommonPrefix = (strs) => {
  if (!strs.length) return "";

  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    while (strs[i].indexOf(prefix) !== 0) {
      prefix = prefix.slice(0, -1);
      if (prefix === "") return "";
    }
  }
  return prefix;
};

// console.log(longestCommonPrefix(["flower", "flow", "flight"]));

// console.log("flow".indexOf("flow"));

const processStr = (str) => {
  if (!str.length) return "";

  let result = [];
  for (const char of str) {
    if (/[a-zA-Z0-9]/.test(char)) {
      result.push(char);
    } else if (char === "*") {
      result.pop();
    } else if (char === "#") {
      result.push(...result);
    } else if (char === "%") {
      result.reverse();
    }
  }
  return result.join("");
};

// console.log(processStr("a#b%*"));

const mostCommonWord = (paragraph, banned) => {
  // let words = paragraph
  //   .toLowerCase()
  //   .replace(/[^a-z0-9 ]/g, ' ')
  //   .split(/\s+/);
  // const bannedSet = new Set(banned);
  // const map = new Map();
  // for (const word of words) {
  //   if (!bannedSet.has(word)) {
  //     map.set(word, (map.get(word) || 0) + 1);
  //   }
  // }
  // let maxCount = 0;
  // let result = "";
  // // console.log(map.entries());

  // for (const [word, count] of map.entries()) {
  //   if (count > maxCount) {
  //     maxCount = count;
  //     result = word;
  //   }
  // }
  // return result;

  const bannedSet = new Set(banned.map((word) => word.toLowerCase()));

  const words = paragraph
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ") // replace punctuation with space
    .split(/\s+/); // split on one or more whitespace

  const freqMap = new Map();
  let maxCount = 0;
  let mostCommon = "";

  for (const word of words) {
    if (word && !bannedSet.has(word)) {
      const count = (freqMap.get(word) || 0) + 1;
      freqMap.set(word, count);
      if (count > maxCount) {
        maxCount = count;
        mostCommon = word;
      }
    }
  }

  return mostCommon;
};
let paragraph = "Bob hit a ball, the hit BALL flew far after it was hit.";
let banned = ["hit"];
// console.log(mostCommonWord(paragraph, banned));
// "a, a, a, a, b,b,b,c, c"
// ["a"]
"Bob hit a ball, the hit BALL flew far after it was hit."["hit"];

const findKthDistinct = (array, k) => {
  let map = new Map();
  let result;
  for (const num of array) {
    let count = (map.get(num) || 0) + 1;
    map.set(num, count);
  }
  // console.log(map.entries());

  for (const [num, count] of map.entries()) {
    if (count === 1) k--;
    if (k === 0) {
      result = num;
    }
  }
  return result;
};

// console.log(findKthDistinct([1, 3, 2, 4, 3, 5, 4], 3));

const kAnagrams = (s1, s2, k) => {
  const s1Map = new Map();

  for (const letter of s1) {
    const count = (s1Map.get(letter) || 0) + 1;
    s1Map.set(letter, count);
  }
  for (const letter of s2) {
    if (s1Map.has(letter) && s1Map.get(letter) === 1) {
      s1Map.delete(letter);
    } else if (s1Map.has(letter) && s1Map.get(letter) > 1) {
      s1Map.set(letter, s1Map.get(letter) - 1);
    }
  }

  let count = 0;

  for (const [ch, freq] of s1Map) {
    count += freq;
  }

  return count <= k;
};

// console.log(kAnagrams("anagram", "grammar", 2));

const containerWithMaxWater = (array) => {
  let left = 0;
  let right = array.length - 1;
  let max = 0;

  while (left < right) {
    let sum = 0;
    if (array[left] < array[right]) {
      sum = array[left] * (right - left);
      left++;
    } else {
      sum = array[right] * (right - left);
      right--;
    }

    if (sum > max) {
      max = sum;
    }
  }

  return max;
};

// console.log(containerWithMaxWater([1, 8, 6, 2, 5, 4, 8, 3, 7,9]));

let timer = 1000;
for (let i = 1; i <= 5; i++) {
  setTimeout(() => {
    // console.log(i);
  }, 1000 * i);
}

const validParenthesis = (s) => {
  const stack = [];
  const map = {
    ")": "(",
    "}": "{",
    "]": "[",
  };
  for (const word of s) {
    if (word === "(" || word === "{" || word === "[") {
      stack.push(word);
    } else {
      if (stack.pop() !== map[word]) {
        return false;
      }
    }
  }
  return stack.length === 0;
};

// console.log(validParenthesis("({})]"));

const mergeTwoLists = (l1, l2) => {
  const dummy = { val: -1, next: null };
  let current = dummy;

  while (l1 && l2) {
    if (l1.val < l2.val) {
      current.next = l1;
      l1 = l1.next;
    } else {
      current.next = l2;
      l2 = l2.next;
    }
    current = current.next;
  }
  current.next = l1 || l2;
  return dummy.next;
};

function arrayToList(arr) {
  const dummy = { val: -1, next: null };
  let current = dummy;
  for (let val of arr) {
    current.next = { val: val, next: null };
    current = current.next;
  }
  return dummy.next;
}

function listToArray(head) {
  const result = [];
  while (head) {
    result.push(head.val);
    head = head.next;
  }
  return result;
}
const list1 = arrayToList([1, 2, 4, 7, 9]);
const list2 = arrayToList([1, 2, 3, 4]);
// console.log(list1);

// const merged = mergeTwoLists(list1, list2);
// console.log(listToArray(merged)); // Output: [1, 1, 2, 3, 4, 4]

const lengthOfLongestSubstring = (s) => {
  let left = 0;
  let set = new Set();
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }
    set.add(s[right]);
    maxLength = Math.max(maxLength, right - left + 1);
  }
  return maxLength;
};
// console.log(lengthOfLongestSubstring("abcabcbb"));

const containsNearbyDuplicate = (nums, k) => {
  let set = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (set.has(nums[i])) return true;

    set.add(nums[i]);

    if (set.size > k) {
      set.delete(nums[i - k]);
    }
  }
  return false;
};
// console.log(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2));

const findLHS = (nums) => {
  let map = new Map();
  let maxLength = 0;

  for (const num of nums) {
    map.set(num, (map.get(num) || 0) + 1);
  }
  // console.log(map);

  // console.log(map.get(1+1));

  for (const [num, freq] of map.entries()) {
    console.log(num, freq);
    if (map.has(num + 1)) {
      const total = freq + map.get(num + 1);
      maxLength = Math.max(maxLength, total);
    }
  }
  return maxLength;
};
// console.log(findLHS([1, 3, 2, 2, 5, 2, 3, 7]));

const makeFancyString = (s) => {
  let array = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== s[i - 1] || s[i] !== s[i + 1]) {
      array.push(s[i]);
    }
  }
  return array.join("");
};
// console.log(makeFancyString('aab'));

const searchInsert = (nums, target) => {
  let left = 0,
    right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) return mid;
    else if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return left;
};

// console.log(searchInsert([1, 3, 5, 6], 2));

const missingNumber = (nums) => {
  let n = nums.length;
  let desiredVal = (n * (n + 1)) / 2;
  let actualVal = nums.reduce((acc, val) => acc + val, 0);
  return desiredVal - actualVal;
};
// console.log(missingNumber([9,6,4,2,3,5,7,0,1]));

const mySqrt = (x) => {
  // return Math.floor(Math.sqrt(x))
  let left = 0;
  let right = Math.floor(x / 2);
  let ans = 0;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    let square = mid * mid;

    if (square === x) {
      return mid;
    } else if (square < x) {
      ans = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return ans;
};
// console.log(mySqrt(8));

// console.log(9 / 10);

const checkDivisibility = (n) => {
  let sum = 0;
  let product = 1;
  let num = n;

  while (num > 0) {
    const digit = num % 10;
    sum += digit;
    product *= digit;
    num = Math.floor(num / 10);
  }

  const total = sum + product;
  return n % total === 0;
};

// console.log(checkDivisibility(99));

const user = {
  name: "sudarshan",
  age: 25,
  email: "sudarshan@example.com",
  greet: function () {
    setTimeout(() => {
      console.log(`Hello, my name is ${this.name}`);
    }, 1000);
  },
};

// user.greet(); // Hello, my name is sudarshan
// user.greet(); // Hello, my name is sudarshan

//You are allowed to delete any number of elements from nums without making it empty. After performing the deletions, select a subarray of nums such that:All elements in the subarray are unique.
//The sum of the elements in the subarray is maximized. Return the maximum sum of such a subarray.
const maxSum = (nums) => {
  // let set = new Set();
  //   let left = 0, currSum = 0, maxSum = Number.NEGATIVE_INFINITY;

  //   for (let right = 0; right < nums.length; right++) {
  //       while (set.has(nums[right])) {
  //           set.delete(nums[left]);
  //           currSum -= nums[left];
  //           left++;
  //           // Check maxSum every time window shrinks
  //           maxSum = Math.max(maxSum, currSum);
  //       }
  //       set.add(nums[right]);
  //       currSum += nums[right];
  //       maxSum = Math.max(maxSum, currSum);
  //   }
  //   return maxSum;

  const positiveNumsSet = new Set(nums.filter((num) => num > 0));

  return positiveNumsSet.size === 0
    ? Math.max(...nums)
    : [...positiveNumsSet].reduce((a, b) => a + b, 0);
};
// console.log(maxSum([-100]));

//Return the total number of possible original strings that Alice might have intended to type.
const possibleStringCount = (word) => {
  let count = 1;
  for (let i = 1; i < word.length; i++) {
    word[i - 1] === word[i] && count++;
  }
  return count;
};
// console.log(possibleStringCount("abbcccc")); // Output: 3
// function ListNode(val, next = null) {
//   this.val = val;
//   this.next = next;
// }

// /**
//  * @param {ListNode} l1
//  * @param {ListNode} l2
//  * @return {ListNode}
//  */

const addTwoNumbers = (l1, l2) => {
  let dummy = new ListNode(0);
  let current = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const val1 = l1 ? l1.val : 0;
    const val2 = l2 ? l2.val : 0;

    const sum = val1 + val2 + carry;
    carry = Math.floor(sum / 10);

    current.next = new ListNode(sum % 10);
    current = current.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  return dummy.next;
};

// console.log(addTwoNumbers([9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9])); // Output: [8,9,9,9,0,0,0,1]

const removeDuplicates = (nums) => {
  if (nums.length === 0) return 0;

  let uniqueIndex = 0;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[uniqueIndex]) {
      uniqueIndex++;
      nums[uniqueIndex] = nums[i];
    }
  }

  return uniqueIndex + 1;
};
// console.log(removeDuplicates([1, 1, 2]));

const removeElement = (nums, val) => {
  let k = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== val) {
      nums[k] = nums[i];
      k++;
    }
  }
  return k;
};

// console.log(removeElement([3,2,2,3], 3));

const strStr = (haystack, needle) => {
  return haystack.includes(needle) ? haystack.indexOf(needle) : -1;
};
// console.log(strStr("hello", "ll"));

const lengthOfLastWord = (s) => {
  let splitted = s.trim().split(" ");
  return splitted[splitted.length - 1].length;
};
// console.log(lengthOfLastWord("Hello World"));

const plusOne = (digits) => {
  // return (Number(digits.join("")) + 1)
  //   .toString()
  //   .split("")
  //   .map((num) => Number(num));
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++;
      return digits;
    }
    digits[i] = 0;
  }
  digits.unshift(1);
  return digits;
};
// console.log(plusOne([1, 2, 3]));

const addBinary = (a, b) => {
  // let i = a.length - 1,
  //   j = b.length - 1,
  //   carry = 0,
  //   result = "";

  // while (i >= 0 || j >= 0 || carry) {
  //   let sum = carry;
  //   if (i >= 0) sum += Number(a[i--]);
  //   if (j >= 0) sum += Number(a[j--]);
  //   result = (sum % 2) + result;
  //   carry = Math.floor(sum / 2);
  // }
  // return result;

  let i = a.length - 1,
    j = b.length - 1,
    carry = 0,
    result = "";

  while (i >= 0 || j >= 0 || carry) {
    let sum = carry;
    if (i >= 0) sum += Number(a[i--]);
    if (j >= 0) sum += Number(b[j--]);
    result = (sum % 2) + result;
    carry = Math.floor(sum / 2);
  }

  return result;
};
// console.log(addBinary("1010", "1011"));

const countHillValley = (nums) => {
  // let hill = 0;
  // let valley = 0;

  // for (let i = 1; i < nums.length - 1; i++) {
  //   let prev = i - 1;
  //   let next = i + 1;

  //   while (prev >= 0 && nums[prev] === nums[i]) {
  //     prev--;
  //   }
  //   while (next < nums.length && nums[next] === nums[i]) {
  //     next++;
  //   }

  //   if (prev >= 0 && next < nums.length) {
  //     if (nums[i] > nums[prev] && nums[i] > nums[next]) {
  //       hill++;
  //     } else if (nums[i] < nums[prev] && nums[i] < nums[next]) {
  //       valley++;
  //     }
  //   }
  // }
  // return hill + valley;
  let clean = [nums[0]];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1]) {
      clean.push(nums[i]);
    }
  }
  // console.log(clean);

  let count = 0;
  for (let i = 1; i < clean.length - 1; i++) {
    if (clean[i] > clean[i - 1] && clean[i] > clean[i + 1]) {
      count++; // Hill
    } else if (clean[i] < clean[i - 1] && clean[i] < clean[i + 1]) {
      count++; // Valley
    }
  }
  return count;
};
// console.log(countHillValley([2, 4, 1, 1, 6, 5]));

var finalScore = 1 + score;
var score = 88;
// console.log(finalScore);

// console.log(true + NaN);

const climbStairs = (n) => {
  if (n <= 2) return n;

  let prev = 1;
  let curr = 2;

  for (let i = 3; i <= n; i++) {
    let temp = curr;
    curr = curr + prev;
    prev = temp;
  }

  return curr;
};
// console.log(climbStairs(5));

class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function arrayToLinkedList(arr) {
  if (arr.length === 0) return null;
  let head = new ListNode(arr[0]);
  let current = head;
  for (let i = 1; i < arr.length; i++) {
    current.next = new ListNode(arr[i]);
    current = current.next;
  }
  return head;
}

function linkedListToArray(head) {
  const result = [];
  let current = head;
  while (current) {
    result.push(current.val);
    current = current.next;
  }
  return result;
}

const deleteDuplicates = (head) => {
  let current = head;
  while (current && current.next) {
    if (current.val === current.next.val) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }
  }
  return head;
};
const inputArray = [1, 1, 2, 3, 3];
const head = arrayToLinkedList(inputArray);
const resultHead = deleteDuplicates(head);
const resultArray = linkedListToArray(resultHead);

// console.log("Output:", resultArray);

const merge = (nums1, m, nums2, n) => {
  let p1 = m - 1;
  let p2 = n - 1;
  let p = m + n - 1;

  while (p2 >= 0) {
    if (p1 >= 0 && nums1[p1] > nums2[p2]) {
      nums1[p] = nums1[p1];
      p1--;
    } else {
      nums1[p] = nums2[p2];
      p2--;
    }
    p--;
  }
  return nums1
};
console.log(merge([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3));
