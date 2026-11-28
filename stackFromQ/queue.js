// A plain FIFO queue, used by the "Stack from two Queues" lesson.
class Queue {
  constructor(data = []) {
    this.data = data;
  }

  add(item) {
    return this.data.push(item);
  }

  remove() {
    return this.data.shift();
  }

  peek() {
    return this.data[0];
  }
}

module.exports = Queue;
