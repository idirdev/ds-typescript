import { describe, it, expect } from "vitest";
import { LinkedList } from "./LinkedList";

describe("LinkedList", () => {
  it("starts empty", () => {
    const list = new LinkedList<number>();
    expect(list.size()).toBe(0);
    expect(list.toArray()).toEqual([]);
  });

  it("append adds to end", () => {
    const list = new LinkedList<number>();
    list.append(1).append(2).append(3);
    expect(list.toArray()).toEqual([1, 2, 3]);
    expect(list.size()).toBe(3);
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
    expect(list.size()).toBe(2);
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

  it("delete tail works", () => {
    const list = new LinkedList<number>();
    list.append(1).append(2).append(3);
    list.delete(3);
    expect(list.toArray()).toEqual([1, 2]);
  });

  it("contains checks presence", () => {
    const list = new LinkedList<string>();
    list.append("a").append("b");
    expect(list.contains("a")).toBe(true);
    expect(list.contains("c")).toBe(false);
  });
});
