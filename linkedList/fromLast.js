const fromLast = (list, n) => {
  if (!Number.isInteger(n) || n < 1) {
    throw new TypeError("n must be an integer >= 1");
  }

  let fast = list.getFirst();
  let slow = list.getFirst();

  while (n > 0 && fast) {
    fast = fast.next;
    n--;
  }

  if (n > 0) return null; // the list is shorter than n

  while (fast) {
    fast = fast.next;
    slow = slow.next;
  }

  return slow;
}

module.exports = fromLast;
