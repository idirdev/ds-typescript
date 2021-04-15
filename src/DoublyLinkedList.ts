class DLLNode<T> {
  value: T;
  prev: DLLNode<T> | null = null;
  next: DLLNode<T> | null = null;

  constructor(value: T) {
    this.value = value;
  }
}

export class DoublyLinkedList<T> {
  private head: DLLNode<T> | null = null;
  private tail: DLLNode<T> | null = null;
  private length: number = 0;

  append(value: T): this {
    const node = new DLLNode(value);
    if (!this.tail) {
      this.head = node;
      this.tail = node;
    } else {
      node.prev = this.tail;
      this.tail.next = node;
      this.tail = node;
    }
    this.length++;
    return this;
  }

  prepend(value: T): this {
    const node = new DLLNode(value);
    if (!this.head) {
      this.head = node;
      this.tail = node;
    } else {
      node.next = this.head;
      this.head.prev = node;
      this.head = node;
    }
    this.length++;
    return this;
  }

  insertAt(index: number, value: T): boolean {
    if (index < 0 || index > this.length) return false;
    if (index === 0) { this.prepend(value); return true; }
    if (index === this.length) { this.append(value); return true; }

    const node = new DLLNode(value);
    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current!.next;
    }

    node.prev = current!.prev;
    node.next = current;
    current!.prev!.next = node;
    current!.prev = node;
    this.length++;
    return true;
  }

  delete(value: T): boolean {
    let current = this.head;
    while (current) {
      if (current.value === value) {
        if (current.prev) current.prev.next = current.next;
        else this.head = current.next;

        if (current.next) current.next.prev = current.prev;
        else this.tail = current.prev;

        this.length--;
        return true;
      }
      current = current.next;
    }
    return false;
  }

  deleteAt(index: number): T | undefined {
    if (index < 0 || index >= this.length) return undefined;

    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current!.next;
    }

    const value = current!.value;

    if (current!.prev) current!.prev.next = current!.next;
    else this.head = current!.next;

    if (current!.next) current!.next.prev = current!.prev;
    else this.tail = current!.prev;

    this.length--;
    return value;
  }

  find(predicate: (value: T) => boolean): T | undefined {
    let current = this.head;
    while (current) {
      if (predicate(current.value)) return current.value;
      current = current.next;
    }
    return undefined;
  }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }

  toArrayReverse(): T[] {
    const result: T[] = [];
    let current = this.tail;
    while (current) {
      result.push(current.value);
      current = current.prev;
    }
    return result;
  }

  get size(): number {
    return this.length;
  }

  isEmpty(): boolean {
    return this.length === 0;
  }

  peekHead(): T | undefined {
    return this.head?.value;
  }

  peekTail(): T | undefined {
    return this.tail?.value;
  }

  *[Symbol.iterator](): Iterator<T> {
    let current = this.head;
    while (current) {
      yield current.value;
      current = current.next;
    }
  }
}
