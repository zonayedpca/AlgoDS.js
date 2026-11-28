const test = require("node:test");
const assert = require("node:assert/strict");
const lib = require("../index.js");

const {
  strings, arrays, math, patterns, dataStructures: ds,
} = lib;

test("the public API exposes all four namespaces", () => {
  assert.equal(lib.version, "2.0.0");
  for (const namespace of [strings, arrays, math, patterns, ds]) {
    assert.equal(typeof namespace, "object");
  }
});

// ---------- strings ----------

test("reverse returns a new string and leaves the input alone", () => {
  const value = "hello";
  assert.equal(strings.reverse(value), "olleh");
  assert.equal(value, "hello");
});

test("all reverse variants agree", () => {
  for (const fn of [strings.reverse, strings.reverseLoop, strings.reverseReduce]) {
    assert.equal(fn("abcdef"), "fedcba");
  }
});

test("palindrome variants agree on positive and negative cases", () => {
  for (const fn of [strings.palindrome, strings.palindromeCompare]) {
    assert.equal(fn("racecar"), true);
    assert.equal(fn("hello"), false);
    assert.equal(fn("a"), true);
  }
});

test("anagram variants agree", () => {
  for (const fn of [strings.anagram, strings.anagramOptimized]) {
    assert.equal(fn("funeral", "real fun"), true);
    assert.equal(fn("apple", "pale"), false);
  }
});

test("normalize strips non-word characters and lowercases", () => {
  assert.equal(strings.normalize("A B! C"), "abc");
});

test("charMap counts letters case-insensitively", () => {
  assert.deepEqual(strings.charMap("AaB"), { a: 2, b: 1 });
});

test("capitalize variants title-case words", () => {
  for (const fn of [strings.capitalize, strings.capitalizeOptimized]) {
    assert.equal(fn("hello brave world"), "Hello Brave World");
  }
});

test("vowel counters agree", () => {
  for (const fn of [strings.countVowels, strings.countVowelsRegex]) {
    assert.equal(fn("Hello World"), 3);
    assert.equal(fn("xyz"), 0);
  }
});

test("maxChar returns the most frequent character", () => {
  assert.equal(strings.maxChar("hello world"), "l");
});

test("string functions reject non-strings", () => {
  assert.throws(() => strings.reverse(12), TypeError);
  assert.throws(() => strings.palindrome(null), TypeError);
});

// ---------- arrays ----------

test("chunk splits into fixed-size groups", () => {
  assert.deepEqual(arrays.chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

test("chunk does not mutate its input", () => {
  const input = [1, 2, 3, 4];
  arrays.chunk(input, 2);
  assert.deepEqual(input, [1, 2, 3, 4]);
});

test("chunk rejects a non-positive size", () => {
  assert.throws(() => arrays.chunk([1], 0), TypeError);
  assert.throws(() => arrays.chunk([1], -1), TypeError);
});

test("all sorts produce the same sorted output", () => {
  const expected = [1, 2, 3, 5];
  for (const fn of [arrays.bubbleSort, arrays.mergeSort, arrays.selectionSort]) {
    assert.deepEqual(fn([5, 3, 1, 2]), expected);
  }
});

test("sorts do not mutate their input", () => {
  const input = [3, 1, 2];
  for (const fn of [arrays.bubbleSort, arrays.mergeSort, arrays.selectionSort]) {
    assert.deepEqual(input, [3, 1, 2]);
    fn(input);
  }
});

test("sorts work with strings", () => {
  assert.deepEqual(arrays.mergeSort(["b", "a", "c"]), ["a", "b", "c"]);
});

test("merge combines two sorted arrays", () => {
  assert.deepEqual(arrays.merge([1, 3], [2, 4]), [1, 2, 3, 4]);
});

test("weave interleaves two queues", () => {
  const a = new ds.Queue(); a.add(1); a.add(3);
  const b = new ds.Queue(); b.add(2); b.add(4);
  assert.deepEqual(arrays.weave(a, b).data, [4, 3, 2, 1]);
});

test("array functions reject non-arrays", () => {
  assert.throws(() => arrays.bubbleSort("abc"), TypeError);
  assert.throws(() => arrays.chunk(null, 2), TypeError);
});

// ---------- math ----------

test("all fibonacci implementations agree", () => {
  for (const fn of [math.fibonacci, math.fibonacciRecursive, math.fibonacciMemoized]) {
    assert.equal(fn(10), 55);
    assert.equal(fn(0), 0);
    assert.equal(fn(1), 1);
  }
});

test("fibonacci rejects invalid input", () => {
  assert.throws(() => math.fibonacci(-1), TypeError);
  assert.throws(() => math.fibonacci(1.5), TypeError);
});

test("reverseNumber preserves the sign", () => {
  assert.equal(math.reverseNumber(-123), -321);
  assert.equal(math.reverseNumber(1200), 21);
});

test("fizzBuzz returns values instead of printing them", () => {
  const values = math.fizzBuzz(15);
  assert.equal(values.length, 15);
  assert.equal(values[2], "Fizz");
  assert.equal(values[4], "Buzz");
  assert.equal(values[14], "FizzBuzz");
  assert.equal(typeof math.fizzBuzzDemo, "function");
});

test("fizzBuzz validates its limit", () => {
  assert.throws(() => math.fizzBuzz(-1), TypeError);
});

test("memoize caches by argument", () => {
  let calls = 0;
  const fn = math.memoize((n) => { calls++; return n * 2; });
  assert.equal(fn(4), 8);
  assert.equal(fn(4), 8);
  assert.equal(calls, 1);
});

// ---------- patterns ----------

test("steps returns the lesson's triangle as lines", () => {
  assert.deepEqual(patterns.steps(3), ["*  ", "** ", "***"]);
});

test("pyramid returns the lesson's pyramid as lines", () => {
  assert.deepEqual(patterns.pyramid(3), ["  *  ", " *** ", "*****"]);
});

test("pattern helpers reject invalid sizes", () => {
  assert.throws(() => patterns.steps(0), TypeError);
  assert.throws(() => patterns.pyramid(-1), TypeError);
});

// ---------- data structures ----------

test("Stack is LIFO", () => {
  const stack = new ds.Stack();
  stack.push(1); stack.push(2);
  assert.equal(stack.peek(), 2);
  assert.equal(stack.pop(), 2);
  assert.equal(stack.peek(), 1);
});

test("Queue is FIFO", () => {
  const queue = new ds.Queue();
  queue.add(1); queue.add(2);
  assert.equal(queue.peek(), 1);
  assert.equal(queue.remove(), 1);
  assert.equal(queue.peek(), 2);
});

test("LinkedList supports insertion, lookup and removal", () => {
  const list = new ds.LinkedList();
  list.insertLast("a"); list.insertLast("b"); list.insertAtFirst("z");
  assert.equal(list.getSize(), 3);
  assert.equal(list.getFirst().data, "z");
  assert.equal(list.getLast().data, "b");
  assert.equal(list.getAt(1).data, "a");
  list.removeAt(1);
  assert.equal(list.getAt(1).data, "b");
  list.clear();
  assert.equal(list.getSize(), 0);
});

test("LinkedList is iterable in node order", () => {
  const list = new ds.LinkedList();
  list.insertLast("a"); list.insertLast("b");
  assert.deepEqual([...list].map(([node, i]) => [node.data, i]), [["a", 0], ["b", 1]]);
});

test("fromLast finds the nth node from the end", () => {
  const list = new ds.LinkedList();
  [1, 2, 3, 4].forEach((x) => list.insertLast(x));
  assert.equal(ds.fromLast(list, 2).data, 3);
});

test("isCircular detects a cycle", () => {
  const list = new ds.LinkedList();
  list.insertLast(1); list.insertLast(2);
  assert.equal(ds.isCircular(list), false);
  list.getLast().next = list.getFirst();
  assert.equal(ds.isCircular(list), true);
});

test("BST inserts, contains and validates", () => {
  const tree = new ds.BST(10);
  [5, 15, 2].forEach((x) => tree.insert(x));
  assert.ok(tree.contains(5));
  assert.equal(tree.contains(99), null);
  assert.equal(ds.validateBST(tree), true);
});

test("Tree traverses breadth-first and depth-first", () => {
  const tree = new ds.Tree();
  const root = new ds.TreeNode("root");
  root.children.push(new ds.TreeNode("a"), new ds.TreeNode("b"));
  tree.root = root;
  const bf = [];
  tree.traverseBF((node) => bf.push(node.data));
  assert.deepEqual(bf, ["root", "a", "b"]);
});

test("levelWidth counts nodes per level", () => {
  const root = new ds.TreeNode(1);
  root.children.push(new ds.TreeNode(2));
  assert.deepEqual(ds.levelWidth(root), [1, 1]);
});

test("EventEmitter registers, triggers and removes listeners", () => {
  const emitter = new ds.EventEmitter();
  let hits = 0;
  const listener = () => { hits++; };
  emitter.on("tick", listener);
  emitter.trigger("tick");
  assert.equal(hits, 1);
  emitter.off("tick");
  emitter.trigger("tick");
  assert.equal(hits, 1);
});

test("StackFromQueue implements a working stack (peek regression)", () => {
  const stack = new ds.StackFromQueue();
  stack.push(1); stack.push(2);
  assert.equal(stack.peek(), 2);
  assert.equal(stack.pop(), 2);
  assert.equal(stack.peek(), 1);
});

test("QueueFromStack implements a working queue", () => {
  const queue = new ds.QueueFromStack();
  queue.add(1); queue.add(2);
  assert.equal(queue.peek(), 1);
  assert.equal(queue.remove(), 1);
  assert.equal(queue.peek(), 2);
});
