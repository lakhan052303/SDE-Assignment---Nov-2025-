const assert = require('assert');
const { mergeTimeRanges } = require('./my-module.js');

// Example 1
const ranges1 = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500],
];
const threshold1 = 200;
const expected1 = [
  [1000, 2000],
  [2500, 4100],
  [8000, 9500],
];
assert.deepStrictEqual(mergeTimeRanges(ranges1, threshold1), expected1, 'Test Case 1 Failed');

// Example 2
const ranges2 = [
  [0, 10],
  [15, 20],
  [25, 30],
];
const threshold2 = 4;
const expected2 = [
  [0, 10],
  [15, 20],
  [25, 30],
];
assert.deepStrictEqual(mergeTimeRanges(ranges2, threshold2), expected2, 'Test Case 2 Failed');

// Example 3
const ranges3 = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35],
];
const threshold3 = 3;
const expected3 = [
  [0, 35],
];
assert.deepStrictEqual(mergeTimeRanges(ranges3, threshold3), expected3, 'Test Case 3 Failed');

console.log('All test cases passed!');