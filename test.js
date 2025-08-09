//Two Pointer Problem

//check if array has a pair that sums to a given value

const hasPairWithSum = (arr, target) => {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum === target) {
      return true; // Found a pair
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return false; // No pair found
};

const isPalindrome = (str1) => {
  let left = 0;
  let right = str1.length - 1;

  while (left < right) {
    if (str1[left] !== str1[right]) {
      return false;
    }

    left++;
    right--;
  }
  return true;
};

// console.log(isPalindrome("racecar"));

[1, 2, 3].includes(2);

if (!Array.prototype.includes) {
  Array.prototype.includes = function (searchElement, fromIndex) {
    if (this == null) {
      throw new TypeError('"this" is null or not defined');
    }
    const o = Object(this);
    const len = o.length >>> 0;
    if (len === 0) {
      return false;
    }
    const n = fromIndex | 0;
    let k = Math.max(n >= 0 ? n : len - Math.abs(n), 0);
    while (k < len) {
      if (o[k] === searchElement) {
        return true;
      }
      k++;
    }
    return false;
  };
}

// Example usage
const arr = [1, 2, 3, 4, 5];
// console.log(arr.includes(2)); // true
// console.log(arr.includes(6)); // false

let demoArr = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);
// console.log(demoArr);

const flattenArray = (array) => {
  // let flattenedArray = [];

  // const stack = [...array];
  // console.log(stack);
  // while (stack.length) {
  //   const next = stack.pop();
  //   if (Array.isArray(next)) {
  //     stack.push(...next);
  //   } else {
  //     flattenedArray.push(next);
  //   }
  // }
  // return flattenedArray;

  return array.reduce(
    (acc, arr) =>
      Array.isArray(arr) ? acc.concat(flattenArray(arr)) : acc.concat(arr),
    []
  );
};
// console.log(flattenArray([1, [2, 3], 4, [5, [6]]])); // [1, 2, 3, 4, 5, 6, 7, 8]

const isPalindrome2 = (str) => {
  let left = 0,
    right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }

    left++;
    right--;
  }
  return true;
};

// console.log(isPalindrome2('assa'));

const countVowels = (str) => {
  let vowels = "aeiou";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) {
      count++;
    }
  }
  return count;
};
//

const removeFalsy = (array) => {
  return array.filter((ele) => {
    return !!ele;
  });
};

// console.log(removeFalsy([0, "hello", "", false, 3, null]));

//String to Object Coverstion

let string = "a.b.c.d.e";
const unPack = (str) => {
  // let strArray = str.split(".").reverse();
  // let result = ''

  // strArray.forEach(function(element) {
  //   result = {[element] : result}
  // });
  // return result;

  return str
    .split(".")
    .reverse()
    .reduce((acc, char) => ({ [char]: acc }), "");
};

// const obj = JSON.stringify(unPack(string), null, 2);
// console.dir(obj, { depth: null });

const obj = { a: { b: { c: { d: { e: "" } } } } };

const pack = (obj) => {
  let keys = [];

  const traverse = (current) => {
    const key = Object.keys(current)[0];
    keys.push(key);
    if (typeof current[key] === "object" && current[key] !== null) {
      traverse(current[key]);
    }
  };

  traverse(obj);
  return keys.join(".");
};

// console.log(pack(obj));
const demoObj = [
  {
    name: "Alice",
    city: "Mumbai",
  },
  {
    name: "Bob",
    city: "Pune",
  },
  {
    name: "Charlie",
    city: "Mumbai",
  },
];
const groupCities = (array) => {
  const result = {};
  array.forEach((item) => {
    if (!result[item.city]) {
      result[item.city] = [];
    }
    result[item.city].push(item.name);
  });
  return result;
};
// console.log(groupCities(demoObj));

const countFrequency = (array) => {
  const frequency = {};
  array.forEach((item) => {
    if (!frequency[item]) {
      frequency[item] = 0;
    }
    frequency[item] += 1;
  });
  return frequency;
};
// console.log(countFrequency(["apple", "banana", "apple", "banana", "mango"]));

const flatArray = (array) => {
  return array.reduce(
    (acc, array) =>
      Array.isArray(array) ? acc.concat(flatArray(array)) : acc.concat(array),
    []
  );
};

// console.log(flatArray([1, [2, 3], 4, [5, [6]]]));
