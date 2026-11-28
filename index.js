/**
 * AlgoDS.js — public library API.
 *
 * Philosophy: every algorithm is a pure, importable function. The original
 * repository organized code as standalone lesson folders whose `index.js`
 * files printed demos to the console. Those files remain untouched for
 * learners; this module is the supported way to consume the algorithms.
 *
 * Rules for this API:
 *   - no console output; callers decide what to do with a result
 *   - no input mutation (sorting/chunking work on copies)
 *   - every public function validates its arguments and throws a clear error
 *   - data structures are exported as classes, ready to instantiate
 */

const anagram1 = require("./anagram/anagram1");
const anagram2 = require("./anagram/anagram2");
const charMap = require("./anagram/charMap");
const cleanStr = require("./anagram/cleanStr");
const arrayChunk1 = require("./arrayChunk/arrayChunk1");
const arrayChunk2 = require("./arrayChunk/arrayChunk2");
const BST = require("./binarySearchTree/bst");
const validateBST = require("./binarySearchTree/validate");
const bubbleSort = require("./bubbleSort/bubbleSort");
const capitalize1 = require("./capitalization/capitalize1");
const capitalize2 = require("./capitalization/capitalize2");
const EventEmitter = require("./events/event");
const fibonacci = require("./fibonacci/fibonacci");
const fibonacciRecursion = require("./fibonacci/fibonacciRecursion");
const fibonacciRecursionMemoize = require("./fibonacci/fibonacciRecursionMemoize");
const memoize = require("./fibonacci/memoization");
const fizzBuzzDemo = require("./fizzbuzz/fizzbuzz");
const circular = require("./linkedList/circular");
const fromLast = require("./linkedList/fromLast");
const LinkedList = require("./linkedList/linkedList");
const LinkedListNode = require("./linkedList/node");
const charMapMax = require("./maxChar/charMap");
const maxChar = require("./maxChar/maxChar");
const merge = require("./mergeSort/merge");
const mergeSort = require("./mergeSort/mergeSort");
const palindrome1 = require("./palindrome/palindrome1");
const palindrome2 = require("./palindrome/palindrome2");
const QueueFromStack = require("./qFromStack/queue");
const StackFromQ = require("./qFromStack/stack");
const Queue = require("./queue/queue");
const weave = require("./queueWeave/weave");
const reverseNumber = require("./reverseNumber/reverse");
const reverse1 = require("./reverseString/reverse1");
const reverse2 = require("./reverseString/reverse2");
const reverse3 = require("./reverseString/reverse3");
const selectionSort = require("./selectionSort/selectionSort");
const Stack = require("./stack/stack");
const StackFromQueue = require("./stackFromQ/stack");
const levelWidth = require("./tree/levelWidth");
const TreeNode = require("./tree/node");
const Tree = require("./tree/tree");
const vowels1 = require("./vowels/vowels1");
const vowels2 = require("./vowels/vowels2");

function assertCount(value, name, { min = 0 } = {}) {
  if (!Number.isInteger(value) || value < min) {
    throw new TypeError(`${name} must be an integer >= ${min}`);
  }
}

function assertString(value, name) {
  if (typeof value !== "string") {
    throw new TypeError(`${name} must be a string`);
  }
}

function assertArray(value, name) {
  if (!Array.isArray(value)) {
    throw new TypeError(`${name} must be an array`);
  }
}

/** Pure version of the lesson's console-based fizzbuzz demo. */
function fizzBuzz(limit = 100) {
  assertCount(limit, "limit");
  const result = [];
  for (let i = 1; i <= limit; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i);
  }
  return result;
}

/** Pure version of the lesson's steps demo: returns lines instead of printing. */
function steps(n) {
  assertCount(n, "n", { min: 1 });
  const lines = [];
  for (let row = 0; row < n; row++) {
    let line = "";
    for (let col = 0; col < n; col++) line += col <= row ? "*" : " ";
    lines.push(line);
  }
  return lines;
}

/** Pure version of the lesson's pyramid demo: returns lines instead of printing. */
function pyramid(n) {
  assertCount(n, "n", { min: 1 });
  const width = n * 2 - 1;
  const mid = Math.floor(width / 2);
  const lines = [];
  for (let row = 0; row < n; row++) {
    let line = "";
    for (let col = 0; col < width; col++) {
      line += mid - row <= col && mid + row >= col ? "*" : " ";
    }
    lines.push(line);
  }
  return lines;
}

const moduleApi = {
  version: "2.0.0",

  strings: {
    reverse: (value) => {
      assertString(value, "value");
      return reverse1(value);
    },
    reverseLoop: reverse2,
    reverseReduce: reverse3,
    palindrome: palindrome1,
    palindromeCompare: palindrome2,
    anagram: anagram1,
    anagramOptimized: anagram2,
    charMap,
    normalize: cleanStr,
    capitalize: capitalize1,
    capitalizeOptimized: capitalize2,
    countVowels: vowels1,
    countVowelsRegex: vowels2,
    maxChar,
    charFrequency: charMapMax,
  },

  arrays: {
    /** Non-mutating. `chunk1` is the lesson's splice-based variant. */
    chunk: (values, size) => {
      assertArray(values, "values");
      assertCount(size, "size", { min: 1 });
      return arrayChunk2(values.slice(), size);
    },
    chunkMutating: arrayChunk1,
    bubbleSort: (values) => {
      assertArray(values, "values");
      return bubbleSort(values.slice());
    },
    mergeSort: (values) => {
      assertArray(values, "values");
      return mergeSort(values.slice());
    },
    selectionSort: (values) => {
      assertArray(values, "values");
      return selectionSort(values.slice());
    },
    merge,
    weave,
  },

  math: {
    fibonacci: (n) => {
      assertCount(n, "n");
      return fibonacci(n);
    },
    fibonacciRecursive: fibonacciRecursion,
    fibonacciMemoized: fibonacciRecursionMemoize,
    reverseNumber,
    fizzBuzz,
    /** Kept for learners who want the original printing behaviour. */
    fizzBuzzDemo,
    memoize,
  },

  patterns: { steps, pyramid },

  dataStructures: {
    Stack,
    Queue,
    LinkedList,
    LinkedListNode,
    BST,
    Tree,
    TreeNode,
    EventEmitter,
    validateBST,
    levelWidth,
    isCircular: circular,
    fromLast,
    QueueFromStack,
    StackFromQ,
    StackFromQueue,
  },
};

module.exports = moduleApi;
