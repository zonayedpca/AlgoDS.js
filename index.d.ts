// Type declarations for the AlgoDS.js public library API.
// The lesson folders and their console demos are deliberately not typed.

export type Comparable = string | number;

export interface CharFrequency {
  [character: string]: number;
}

export interface Strings {
  reverse(value: string): string;
  reverseLoop(value: string): string;
  reverseReduce(value: string): string;
  palindrome(value: string): boolean;
  palindromeCompare(value: string): boolean;
  anagram(a: string, b: string): boolean;
  anagramOptimized(a: string, b: string): boolean;
  charMap(value: string): CharFrequency;
  normalize(value: string): string;
  capitalize(value: string): string;
  capitalizeOptimized(value: string): string;
  countVowels(value: string): number;
  countVowelsRegex(value: string): number;
  maxChar(value: string): string;
  charFrequency(value: string): CharFrequency;
}

export interface Arrays {
  chunk<T>(values: T[], size: number): T[][];
  chunkMutating<T>(values: T[], size: number): T[][];
  bubbleSort<T extends Comparable>(values: T[]): T[];
  mergeSort<T extends Comparable>(values: T[]): T[];
  selectionSort<T extends Comparable>(values: T[]): T[];
  merge<T extends Comparable>(a: T[], b: T[]): T[];
  weave<T>(a: Queue<T>, b: Queue<T>): Queue<T>;
}

export interface MathTools {
  fibonacci(n: number): number;
  fibonacciRecursive(n: number): number;
  fibonacciMemoized(n: number): number;
  reverseNumber(value: number): number;
  fizzBuzz(limit?: number): Array<string | number>;
  fizzBuzzDemo(): void;
  memoize<T extends (n: number) => number>(fn: T): T;
}

export interface Patterns {
  steps(n: number): string[];
  pyramid(n: number): string[];
}

export class Stack<T = Comparable> {
  constructor(data?: T[]);
  data: T[];
  push(item: T): number;
  pop(): T | undefined;
  peek(): T | undefined;
}

export class Queue<T = Comparable> {
  constructor(data?: T[]);
  data: T[];
  add(item: T): number;
  remove(): T | undefined;
  peek(): T | undefined;
}

export interface LinkedListNode<T = Comparable> {
  data: T;
  next: LinkedListNode<T> | null;
}

export class LinkedList<T = Comparable> {
  head: LinkedListNode<T> | null;
  insertAtFirst(item: T): void;
  insertLast(item: T): void;
  insertAt(item: T, index: number): void;
  getSize(): number;
  getFirst(): LinkedListNode<T> | null;
  getLast(): LinkedListNode<T> | null;
  getAt(index: number): LinkedListNode<T> | null;
  removeFirst(): void;
  removeLast(): void;
  removeAt(index: number): void;
  midpoint(): LinkedListNode<T> | null;
  forEach(fn: (node: LinkedListNode<T>, index: number, head: LinkedListNode<T> | null) => void): void;
  clear(): void;
  [Symbol.iterator](): IterableIterator<[LinkedListNode<T>, number]>;
}

export class BST<T extends Comparable = number> {
  constructor(data: T);
  data: T;
  left: BST<T> | null;
  right: BST<T> | null;
  insert(data: T): void;
  contains(data: T): BST<T> | null;
}

export class TreeNode<T = Comparable> {
  constructor(data: T);
  data: T;
  children: TreeNode<T>[];
}

export class Tree<T = Comparable> {
  root: TreeNode<T> | null;
  traverseBF(fn: (node: TreeNode<T>, index: number, tree: Tree<T>) => void): void;
  traverseDF(fn: (node: TreeNode<T>, index: number, tree: Tree<T>) => void): void;
}

export class EventEmitter {
  on(eventName: string, callback: () => void): void;
  off(eventName: string): void;
  trigger(eventName: string): void;
}

export interface DataStructures {
  Stack: typeof Stack;
  Queue: typeof Queue;
  LinkedList: typeof LinkedList;
  LinkedListNode: new <T>(data: T, next?: LinkedListNode<T> | null) => LinkedListNode<T>;
  BST: typeof BST;
  Tree: typeof Tree;
  TreeNode: typeof TreeNode;
  EventEmitter: typeof EventEmitter;
  validateBST(root: BST<number> | null, min?: number | null, max?: number | null): boolean;
  levelWidth(root: TreeNode): number[];
  isCircular(list: LinkedList): boolean;
  fromLast(list: LinkedList, n: number): LinkedListNode | null;
  QueueFromStack: typeof Queue;
  StackFromQ: typeof Stack;
  StackFromQueue: typeof Stack;
}

declare const algods: {
  version: string;
  strings: Strings;
  arrays: Arrays;
  math: MathTools;
  patterns: Patterns;
  dataStructures: DataStructures;
};

export = algods;
