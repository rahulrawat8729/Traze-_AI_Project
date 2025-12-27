class PriorityHospitalQueue {
  constructor() {
    this.heap = [];
  }

  getParentIndex(i) { return Math.floor((i - 1) / 2); }
  getLeftChildIndex(i) { return 2 * i + 1; }
  getRightChildIndex(i) { return 2 * i + 2; }

  isHigherPriority(indexA, indexB) {
    const a = this.heap[indexA];
    const b = this.heap[indexB];
    if (a.urgency !== b.urgency) {
      return a.urgency > b.urgency;
    }
    return a.id < b.id;
  }

  addPatient(id, urgency, name) {
    const newPatient = { id, urgency, name };
    this.heap.push(newPatient);
    this.bubbleUp();
  }

  bubbleUp() {
    let index = this.heap.length - 1;
    while (index > 0) {
      let parentIndex = this.getParentIndex(index);
      if (this.isHigherPriority(index, parentIndex)) {
        [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
        index = parentIndex;
      } else {
        break;
      }
    }
  }

  // NEW: Remove the top patient and re-balance the heap
  removeNext() {
    if (this.isEmpty()) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const root = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.sinkDown(0);
    return root;
  }

  sinkDown(index) {
    while (true) {
      let left = this.getLeftChildIndex(index);
      let right = this.getRightChildIndex(index);
      let swap = null;

      if (left < this.heap.length) {
        if (this.isHigherPriority(left, index)) swap = left;
      }

      if (right < this.heap.length) {
        if (
          (swap === null && this.isHigherPriority(right, index)) ||
          (swap !== null && this.isHigherPriority(right, left))
        ) {
          swap = right;
        }
      }

      if (swap === null) break;
      [this.heap[index], this.heap[swap]] = [this.heap[swap], this.heap[index]];
      index = swap;
    }
  }

  getNextPatient() {
    return this.isEmpty() ? null : this.heap[0];
  }

  isEmpty() {
    return this.heap.length === 0;
  }
}

module.exports = PriorityHospitalQueue;