type HeapType = "min" | "max";

export class Heap<T> {
  private items: T[] = [];
  private readonly type: HeapType;
  private readonly compareFn: (a: T, b: T) => number;

  constructor(type: HeapType = "min", compareFn?: (a: T, b: T) => number) {
    this.type = type;
    this.compareFn =
      compareFn ??
      ((a, b) => {
        if (a < b) return -1;
        if (a > b) return 1;
        return 0;
      });
  }

  private shouldSwap(parentIdx: number, childIdx: number): boolean {
    const cmp = this.compareFn(this.items[parentIdx], this.items[childIdx]);
    return this.type === "min" ? cmp > 0 : cmp < 0;
  }

  private parentIndex(i: number): number {
    return Math.floor((i - 1) / 2);
  }

  private leftChildIndex(i: number): number {
    return 2 * i + 1;
  }

  private rightChildIndex(i: number): number {
    return 2 * i + 2;
  }

  private swap(i: number, j: number): void {
    [this.items[i], this.items[j]] = [this.items[j], this.items[i]];
  }

  private bubbleUp(index: number): void {
    while (index > 0) {
      const parent = this.parentIndex(index);
      if (this.shouldSwap(parent, index)) {
        this.swap(parent, index);
        index = parent;
      } else {
        break;
      }
    }
  }

  private sinkDown(index: number): void {
    const length = this.items.length;

    while (true) {
      let target = index;
      const left = this.leftChildIndex(index);
      const right = this.rightChildIndex(index);

      if (left < length && this.shouldSwap(target, left)) {
        target = left;
      }

      if (right < length && this.shouldSwap(target, right)) {
        target = right;
      }

      if (target === index) break;

      this.swap(index, target);
      index = target;
    }
  }

  insert(value: T): this {
    this.items.push(value);
    this.bubbleUp(this.items.length - 1);
    return this;
  }

  extract(): T | undefined {
    if (this.items.length === 0) return undefined;
    if (this.items.length === 1) return this.items.pop();

    const top = this.items[0];
    this.items[0] = this.items.pop()!;
    this.sinkDown(0);
    return top;
  }

  peek(): T | undefined {
    return this.items[0];
  }

  get size(): number {
    return this.items.length;
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  toArray(): T[] {
    return [...this.items];
  }

  static heapify<T>(
    array: T[],
    type: HeapType = "min",
    compareFn?: (a: T, b: T) => number
  ): Heap<T> {
    const heap = new Heap<T>(type, compareFn);
    heap.items = [...array];

    // Build heap from bottom up
    for (let i = Math.floor(heap.items.length / 2) - 1; i >= 0; i--) {
      heap.sinkDown(i);
    }

    return heap;
  }

  static heapSort<T>(array: T[], compareFn?: (a: T, b: T) => number): T[] {
    const heap = Heap.heapify(array, "min", compareFn);
    const result: T[] = [];
    while (!heap.isEmpty()) {
      result.push(heap.extract()!);
    }
    return result;
  }
}

export class MinHeap<T> extends Heap<T> {
  constructor(compareFn?: (a: T, b: T) => number) {
    super("min", compareFn);
  }
}

export class MaxHeap<T> extends Heap<T> {
  constructor(compareFn?: (a: T, b: T) => number) {
    super("max", compareFn);
  }
}
