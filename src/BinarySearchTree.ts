class BSTNode<T> {
  value: T;
  left: BSTNode<T> | null = null;
  right: BSTNode<T> | null = null;

  constructor(value: T) {
    this.value = value;
  }
}

export class BinarySearchTree<T> {
  private root: BSTNode<T> | null = null;
  private compareFn: (a: T, b: T) => number;

  constructor(compareFn?: (a: T, b: T) => number) {
    this.compareFn = compareFn ?? ((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  }

  insert(value: T): this {
    const node = new BSTNode(value);

    if (!this.root) {
      this.root = node;
      return this;
    }

    let current = this.root;
    while (true) {
      const cmp = this.compareFn(value, current.value);
      if (cmp < 0) {
        if (!current.left) { current.left = node; return this; }
        current = current.left;
      } else if (cmp > 0) {
        if (!current.right) { current.right = node; return this; }
        current = current.right;
      } else {
        return this; // Duplicate, skip
      }
    }
  }

  search(value: T): boolean {
    let current = this.root;
    while (current) {
      const cmp = this.compareFn(value, current.value);
      if (cmp === 0) return true;
      current = cmp < 0 ? current.left : current.right;
    }
    return false;
  }

  delete(value: T): boolean {
    let parent: BSTNode<T> | null = null;
    let current = this.root;
    let isLeftChild = false;

    // Find the node
    while (current) {
      const cmp = this.compareFn(value, current.value);
      if (cmp === 0) break;
      parent = current;
      if (cmp < 0) { current = current.left; isLeftChild = true; }
      else { current = current.right; isLeftChild = false; }
    }

    if (!current) return false;

    // Case 1: No children
    if (!current.left && !current.right) {
      if (!parent) this.root = null;
      else if (isLeftChild) parent.left = null;
      else parent.right = null;
    }
    // Case 2: One child
    else if (!current.left || !current.right) {
      const child = current.left ?? current.right;
      if (!parent) this.root = child;
      else if (isLeftChild) parent.left = child;
      else parent.right = child;
    }
    // Case 3: Two children - find in-order successor
    else {
      let successorParent = current;
      let successor = current.right;
      while (successor.left) {
        successorParent = successor;
        successor = successor.left;
      }
      current.value = successor.value;
      if (successorParent === current) successorParent.right = successor.right;
      else successorParent.left = successor.right;
    }

    return true;
  }

  min(): T | undefined {
    if (!this.root) return undefined;
    let current = this.root;
    while (current.left) current = current.left;
    return current.value;
  }

  max(): T | undefined {
    if (!this.root) return undefined;
    let current = this.root;
    while (current.right) current = current.right;
    return current.value;
  }

  height(): number {
    function getHeight(node: BSTNode<T> | null): number {
      if (!node) return -1;
      return 1 + Math.max(getHeight(node.left), getHeight(node.right));
    }
    return getHeight(this.root);
  }

  inOrder(): T[] {
    const result: T[] = [];
    function traverse(node: BSTNode<T> | null) {
      if (!node) return;
      traverse(node.left);
      result.push(node.value);
      traverse(node.right);
    }
    traverse(this.root);
    return result;
  }

  preOrder(): T[] {
    const result: T[] = [];
    function traverse(node: BSTNode<T> | null) {
      if (!node) return;
      result.push(node.value);
      traverse(node.left);
      traverse(node.right);
    }
    traverse(this.root);
    return result;
  }

  postOrder(): T[] {
    const result: T[] = [];
    function traverse(node: BSTNode<T> | null) {
      if (!node) return;
      traverse(node.left);
      traverse(node.right);
      result.push(node.value);
    }
    traverse(this.root);
    return result;
  }

  levelOrder(): T[][] {
    if (!this.root) return [];
    const result: T[][] = [];
    const queue: BSTNode<T>[] = [this.root];

    while (queue.length > 0) {
      const levelSize = queue.length;
      const level: T[] = [];
      for (let i = 0; i < levelSize; i++) {
        const node = queue.shift()!;
        level.push(node.value);
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
      result.push(level);
    }
    return result;
  }

  isEmpty(): boolean {
    return this.root === null;
  }
}
