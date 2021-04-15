export { LinkedList } from "./LinkedList";
export { DoublyLinkedList } from "./DoublyLinkedList";
export { Stack } from "./Stack";
export { Queue } from "./Queue";
export { BinarySearchTree } from "./BinarySearchTree";
export { HashTable } from "./HashTable";
export { Heap, MinHeap, MaxHeap } from "./Heap";
export { Graph } from "./Graph";
export { Trie } from "./Trie";

// Quick demo when run directly
if (require.main === module) {
  const { LinkedList } = require("./LinkedList");
  const { BinarySearchTree } = require("./BinarySearchTree");
  const { Graph } = require("./Graph");
  const { Trie } = require("./Trie");
  const { Heap } = require("./Heap");

  console.log("=== DS TypeScript Demo ===\n");

  // Linked List
  const list = new LinkedList<number>();
  list.append(1).append(2).append(3).prepend(0);
  console.log("LinkedList:", list.toString());
  list.reverse();
  console.log("Reversed: ", list.toString());

  // BST
  const bst = new BinarySearchTree<number>();
  [8, 3, 10, 1, 6, 14, 4, 7, 13].forEach((n) => bst.insert(n));
  console.log("\nBST In-Order:  ", bst.inOrder().join(", "));
  console.log("BST Pre-Order: ", bst.preOrder().join(", "));
  console.log("BST Height:    ", bst.height());
  console.log("BST Min/Max:   ", bst.min(), "/", bst.max());

  // Heap
  const heap = Heap.heapify([5, 3, 8, 1, 9, 2, 7], "min");
  const sorted: number[] = [];
  while (!heap.isEmpty()) sorted.push(heap.extract());
  console.log("\nHeap Sort:     ", sorted.join(", "));

  // Graph
  const graph = new Graph<string>();
  graph.addEdge("A", "B", 4).addEdge("A", "C", 2).addEdge("B", "D", 3);
  graph.addEdge("C", "D", 1).addEdge("D", "E", 5);
  console.log("\nGraph BFS(A):  ", graph.bfs("A").join(" -> "));
  console.log("Graph DFS(A):  ", graph.dfs("A").join(" -> "));
  const sp = graph.shortestPath("A", "E");
  console.log("Shortest A->E: ", sp ? `${sp.path.join(" -> ")} (cost: ${sp.distance})` : "none");

  // Trie
  const trie = new Trie();
  ["apple", "app", "application", "apply", "banana", "band"].forEach((w) => trie.insert(w));
  console.log("\nTrie search 'app':   ", trie.search("app"));
  console.log("Trie search 'apt':   ", trie.search("apt"));
  console.log("Trie autocomplete:   ", trie.autocomplete("app").join(", "));
  console.log("Trie word count:     ", trie.size);
}
