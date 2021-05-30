# DS TypeScript

A comprehensive collection of data structures implemented in TypeScript with full type safety and generics.

## Data Structures

| Structure           | Operations                                                        | Time Complexity (avg) |
|---------------------|-------------------------------------------------------------------|-----------------------|
| LinkedList          | append, prepend, delete, find, reverse, toArray                  | O(n) search, O(1) insert |
| DoublyLinkedList    | append, prepend, insertAt, delete, deleteAt, find                | O(n) search, O(1) insert |
| Stack               | push, pop, peek, isEmpty, size                                   | O(1) all operations   |
| Queue               | enqueue, dequeue, front, isEmpty, size                           | O(1) all operations   |
| BinarySearchTree    | insert, search, delete, inOrder, preOrder, postOrder, min, max   | O(log n) avg          |
| HashTable           | set, get, delete, has, keys, values, resize                      | O(1) avg              |
| Heap (Min/Max)      | insert, extract, peek, heapify, heapSort                         | O(log n) insert/extract |
| Graph               | addVertex, addEdge, bfs, dfs, shortestPath (Dijkstra)            | Varies by operation   |
| Trie                | insert, search, startsWith, delete, autocomplete                 | O(m) where m = word length |

## Getting Started

```bash
npm install
npm run build
npm start
```

## Usage

```typescript
import { LinkedList, BinarySearchTree, Graph, Trie } from "ds-typescript";

const list = new LinkedList<number>();
list.append(1).append(2).append(3);
console.log(list.toArray()); // [1, 2, 3]

const bst = new BinarySearchTree<number>();
bst.insert(5).insert(3).insert(7);
console.log(bst.inOrder()); // [3, 5, 7]

const graph = new Graph<string>();
graph.addEdge("A", "B", 1).addEdge("B", "C", 2);
console.log(graph.shortestPath("A", "C")); // { path: ["A", "B", "C"], distance: 3 }

const trie = new Trie();
trie.insert("hello").insert("help").insert("heap");
console.log(trie.autocomplete("hel")); // ["hello", "help"]
```

## Tech Stack

- TypeScript 5
- No external dependencies

---

## 🇫🇷 Français

Collection complète de structures de données implémentées en TypeScript avec sécurité de types complète et génériques.

### Structures implémentées

| Structure           | Opérations                                                        |
|---------------------|-------------------------------------------------------------------|
| LinkedList          | append, prepend, delete, find, reverse, toArray                  |
| DoublyLinkedList    | append, prepend, insertAt, delete, deleteAt, find                |
| Stack               | push, pop, peek, isEmpty, size                                   |
| Queue               | enqueue, dequeue, front, isEmpty, size                           |
| BinarySearchTree    | insert, search, delete, inOrder, preOrder, postOrder, min, max   |
| HashTable           | set, get, delete, has, keys, values, resize                      |
| Heap (Min/Max)      | insert, extract, peek, heapify, heapSort                         |
| Graph               | addVertex, addEdge, bfs, dfs, shortestPath (Dijkstra)            |
| Trie                | insert, search, startsWith, delete, autocomplete                 |

### Démarrage rapide

```bash
npm install
npm run build
npm start
```
