// Stack implemented with two FIFO queues (push is the costly operation).
const Queue = require('./queue');

class Stack {
  constructor() {
    this.q1 = new Queue();
    this.q2 = new Queue();
  }

  push(item) {
    this.q2.add(item);
    while (this.q1.data.length) {
      this.q2.add(this.q1.remove());
    }
    [this.q1, this.q2] = [this.q2, this.q1];
    return this.q1.peek();
  }

  pop() {
    return this.q1.remove();
  }

  peek() {
    return this.q1.peek();
  }
}

module.exports = Stack;
