// Queue implemented with two stacks. Transfer from s1 only when s2 is empty,
// otherwise the oldest element is hidden behind newer ones.
const Stack = require('./stack');

class Queue {
  constructor() {
    this.s1 = new Stack();
    this.s2 = new Stack();
  }

  add(item) {
    this.s1.push(item);
  }

  remove() {
    this._fillS2();
    return this.s2.pop();
  }

  peek() {
    this._fillS2();
    return this.s2.peek();
  }

  _fillS2() {
    if (!this.s2.data.length) {
      while (this.s1.data.length) {
        this.s2.push(this.s1.pop());
      }
    }
  }
}

module.exports = Queue;
