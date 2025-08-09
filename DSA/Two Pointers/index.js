const isPalindrome = (str) => {
  let left = 0,
    right = str.length - 1,
    lowerCasedStr = str.toLowerCase();

  while (left < right) {
    while (left < right && !/[a-z0-9]/.test(lowerCasedStr[left])) {
      left++;
    }

    // Skip non-alphanumeric from right
    while (left < right && !/[a-z0-9]/.test(lowerCasedStr[right])) {
      right--;
    }

    if (lowerCasedStr[left] !== lowerCasedStr[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
};
// console.log(isPalindrome("Nitin"));

const hasPairWithSum = (arr, target) => {
  let left = 0,
    right = arr.length - 1;

  while (left < right) {
    let sum = arr[left] + arr[right];

    if (sum === target) {
      return true;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return false;
};
// console.log(hasPairWithSum([1, 2, 3, 4, 11], 16));

const removeDuplicates = (array) => {
  let i = 0;

  for (let j = 1; j < array.length; j++) {
    if (array[i] !== array[j]) {
      i++;
      array[i] = array[j];
    }
  }
  return i + 1;
};

// console.log(removeDuplicates([1, 2, 2, 3, 4, 5, 5]));

const moveZerosToEnd = (array) => {
  let nonZeroPos = 0;

  for (let i = 0; i < array.length; i++) {
    if (array[i] !== 0) {
      let temp = array[i];
      array[i] = array[nonZeroPos];
      array[nonZeroPos] = temp;
      nonZeroPos++;
    }
  }
  return array;
};

// console.log(moveZerosToEnd([0, 1, 0, 2, 12]));

const reverseString = (str) => {
  let right = str.length - 1,
    left = 0;

  while (left < right) {
    let temp = str[left];
    str[left] = str[right];
    str[right] = temp;

    left++;
    right--;
  }
  return str;
};
// console.log(reverseString(["h", "e", "l", "l", "o"]));

const twoSumSorted = (array, target) => {
  let left = 0,
    right = array.length - 1,
    count = 0,
    result = [];
  while (left < right) {
    let sum = array[left] + array[right];
    if (sum === target) {
      count++;
      const leftVal = array[left];
      const rightVal = array[right];
      while (left < right && array[left] === leftVal) left++;
      while (left < right && array[right] === rightVal) right--;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return count;
};

// console.log(twoSumSorted([1, 2, 3, 4, 5], 6));

const reverseOnlyVowels = (str) => {
  let arr = str.split("");
  let left = 0,
    right = arr.length - 1;

  const vowels = "aeiouAEIOU";
  while (left < right) {
    while (left < right && !vowels.includes(arr[left])) {
      left++;
    }
    while (left < right && !vowels.includes(arr[right])) {
      right--;
    }

    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return arr.join("");
};
// console.log(reverseOnlyVowels("asu"));

const isArraySortedAndRotated = (array) => {
  let count = 0;
  let n = array.length;

  for (let i = 0; i < array.length; i++) {
    let next = (i + 1) % n;
    if (array[i] > array[next]) {
      count++;
    }
  }
  return count <= 1;
};

console.log(isArraySortedAndRotated([3, 4, 1, 2, 3]));
