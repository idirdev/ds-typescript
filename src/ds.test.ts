import { describe, it, expect } from "vitest";
import { LinkedList } from "./LinkedList";
import { Stack } from "./Stack";
import { Queue } from "./Queue";
import { BinarySearchTree } from "./BinarySearchTree";
import { HashTable } from "./HashTable";
import { Heap } from "./Heap";

describe("LinkedList", () => {
  it("starts empty", () => {
    const list = new LinkedList<number>();
    expect(list.size).toBe(0);
    expect(list.toArray()).toEqual([]);
  });
  it("append adds to end", () => {
    const list = new LinkedList<number>();
    list.append(1).append(2).append(3);
    expect(list.toArray()).toEqual([1, 2, 3]);
    expect(list.size).toBe(3);
  });
  it("prepend adds to front", () => {
    const list = new LinkedList<number>();
    list.append(2).prepend(1);
    expect(list.toArray()).toEqual([1, 2]);
  });
  it("delete removes existing value", () => {
    const list = new LinkedList<number>();
    list.append(1).append(2).append(3);
    expect(list.delete(2)).toBe(true);
    expect(list.toArray()).toEqual([1, 3]);
  });
  it("delete returns false for missing value", () => {
    const list = new LinkedList<number>();
    list.append(1);
    expect(list.delete(99)).toBe(false);
  });
  it("delete head works", () => {
    const list = new LinkedList<number>();
    list.append(1).append(2);
    list.delete(1);
    expect(list.toArray()).toEqual([2]);
  });
  it("contains finds value", () => {
    const list = new LinkedList<string>();
    list.append("a").append("b");
    expect(list.contains("a")).toBe(true);
    expect(list.contains("z")).toBe(false);
  });
});

describe("Stack", () => {
  it("starts empty", () => {
    const s = new Stack<number>();
    expect(s.isEmpty()).toBe(true);
    expect(s.size).toBe(0);
  });
  it("push/pop LIFO order", () => {
    const s = new Stack<number>();
    s.push(1).push(2).push(3);
    expect(s.pop()).toBe(3);
    expect(s.pop()).toBe(2);
    expect(s.size).toBe(1);
  });
  it("peek returns top without removing", () => {
    const s = new Stack<number>();
    s.push(10).push(20);
    expect(s.peek()).toBe(20);
    expect(s.size).toBe(2);
  });
  it("pop on empty returns undefined", () => {
    expect(new Stack<number>().pop()).toBeUndefined();
  });
  it("clear empties stack", () => {
    const s = new Stack<number>();
    s.push(1).push(2).push(3);
    s.clear();
    expect(s.isEmpty()).toBe(true);
    expect(s.size).toBe(0);
  });
  it("contains finds element", () => {
    const s = new Stack<string>();
    s.push("a").push("b");
    expect(s.contains("a")).toBe(true);
    expect(s.contains("z")).toBe(false);
  });
});

describe("Queue", () => {
  it("starts empty", () => {
    const q = new Queue<number>();
    expect(q.isEmpty()).toBe(true);
    expect(q.size).toBe(0);
  });
  it("FIFO order", () => {
    const q = new Queue<number>();
    q.enqueue(1).enqueue(2).enqueue(3);
    expect(q.dequeue()).toBe(1);
    expect(q.dequeue()).toBe(2);
    expect(q.size).toBe(1);
  });
  it("front and back", () => {
    const q = new Queue<number>();
    q.enqueue(10).enqueue(20);
    expect(q.front()).toBe(10);
    expect(q.back()).toBe(20);
  });
  it("dequeue on empty returns undefined", () => {
    expect(new Queue<number>().dequeue()).toBeUndefined();
  });
  it("toArray returns order", () => {
    const q = new Queue<number>();
    q.enqueue(1).enqueue(2).enqueue(3);
    expect(q.toArray()).toEqual([1, 2, 3]);
  });
  it("clear empties queue", () => {
    const q = new Queue<number>();
    q.enqueue(1).enqueue(2);
    q.clear();
    expect(q.isEmpty()).toBe(true);
  });
});

describe("BinarySearchTree", () => {
  it("insert and search work", () => {
    const bst = new BinarySearchTree<number>();
    bst.insert(5).insert(3).insert(7);
    expect(bst.search(5)).toBe(true);
    expect(bst.search(9)).toBe(false);
  });
  it("inOrder returns sorted sequence", () => {
    const bst = new BinarySearchTree<number>();
    [5, 3, 7, 1, 4].forEach(n => bst.insert(n));
    expect(bst.inOrder()).toEqual([1, 3, 4, 5, 7]);
  });
  it("delete removes a node", () => {
    const bst = new BinarySearchTree<number>();
    bst.insert(5).insert(3).insert(7);
    bst.delete(7);
    expect(bst.search(7)).toBe(false);
  });
  it("delete returns false for missing node", () => {
    const bst = new BinarySearchTree<number>();
    bst.insert(5);
    expect(bst.delete(99)).toBe(false);
  });
  it("duplicates are ignored", () => {
    const bst = new BinarySearchTree<number>();
    bst.insert(5).insert(5).insert(5);
    expect(bst.inOrder()).toEqual([5]);
  });
});

describe("HashTable", () => {
  it("set and get", () => {
    const ht = new HashTable<string, number>();
    ht.set("a", 1);
    expect(ht.get("a")).toBe(1);
  });
  it("overwrite existing key", () => {
    const ht = new HashTable<string, number>();
    ht.set("x", 10).set("x", 99);
    expect(ht.get("x")).toBe(99);
  });
  it("get returns undefined for missing key", () => {
    expect(new HashTable<string, number>().get("missing")).toBeUndefined();
  });
  it("delete removes key", () => {
    const ht = new HashTable<string, number>();
    ht.set("k", 42);
    expect(ht.delete("k")).toBe(true);
    expect(ht.get("k")).toBeUndefined();
  });
  it("delete returns false for missing key", () => {
    expect(new HashTable<string, number>().delete("nope")).toBe(false);
  });
  it("has checks existence", () => {
    const ht = new HashTable<string, string>();
    ht.set("hello", "world");
    expect(ht.has("hello")).toBe(true);
    expect(ht.has("world")).toBe(false);
  });
  it("size reflects count", () => {
    const ht = new HashTable<string, number>();
    ht.set("a", 1).set("b", 2).set("c", 3);
    expect(ht.size).toBe(3);
    ht.delete("a");
    expect(ht.size).toBe(2);
  });
});

describe("Heap (MinHeap)", () => {
  it("extract returns minimum", () => {
    const h = new Heap<number>("min");
    h.insert(5).insert(3).insert(7).insert(1);
    expect(h.extract()).toBe(1);
    expect(h.extract()).toBe(3);
  });
  it("peek returns min without removing", () => {
    const h = new Heap<number>("min");
    h.insert(10).insert(2).insert(8);
    expect(h.peek()).toBe(2);
    expect(h.size).toBe(3);
  });
  it("extract from empty returns undefined", () => {
    expect(new Heap<number>("min").extract()).toBeUndefined();
  });
  it("MaxHeap returns maximum first", () => {
    const h = new Heap<number>("max");
    h.insert(5).insert(3).insert(9).insert(1);
    expect(h.extract()).toBe(9);
    expect(h.extract()).toBe(5);
  });
  it("size updates correctly", () => {
    const h = new Heap<number>("min");
    expect(h.size).toBe(0);
    h.insert(1).insert(2);
    expect(h.size).toBe(2);
    h.extract();
    expect(h.size).toBe(1);
  });
});
