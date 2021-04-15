export class Graph<T extends string | number> {
  private adjacencyList: Map<T, Map<T, number>> = new Map();
  private readonly directed: boolean;

  constructor(directed: boolean = false) {
    this.directed = directed;
  }

  addVertex(vertex: T): this {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, new Map());
    }
    return this;
  }

  addEdge(from: T, to: T, weight: number = 1): this {
    this.addVertex(from);
    this.addVertex(to);

    this.adjacencyList.get(from)!.set(to, weight);
    if (!this.directed) {
      this.adjacencyList.get(to)!.set(from, weight);
    }
    return this;
  }

  removeVertex(vertex: T): boolean {
    if (!this.adjacencyList.has(vertex)) return false;

    // Remove all edges pointing to this vertex
    for (const [, edges] of this.adjacencyList) {
      edges.delete(vertex);
    }

    this.adjacencyList.delete(vertex);
    return true;
  }

  removeEdge(from: T, to: T): boolean {
    const fromEdges = this.adjacencyList.get(from);
    if (!fromEdges) return false;

    const deleted = fromEdges.delete(to);
    if (!this.directed) {
      this.adjacencyList.get(to)?.delete(from);
    }
    return deleted;
  }

  hasVertex(vertex: T): boolean {
    return this.adjacencyList.has(vertex);
  }

  hasEdge(from: T, to: T): boolean {
    return this.adjacencyList.get(from)?.has(to) ?? false;
  }

  getNeighbors(vertex: T): T[] {
    return Array.from(this.adjacencyList.get(vertex)?.keys() ?? []);
  }

  bfs(start: T): T[] {
    if (!this.adjacencyList.has(start)) return [];

    const visited = new Set<T>();
    const queue: T[] = [start];
    const result: T[] = [];

    visited.add(start);

    while (queue.length > 0) {
      const vertex = queue.shift()!;
      result.push(vertex);

      const neighbors = this.adjacencyList.get(vertex)!;
      for (const [neighbor] of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return result;
  }

  dfs(start: T): T[] {
    if (!this.adjacencyList.has(start)) return [];

    const visited = new Set<T>();
    const result: T[] = [];

    const traverse = (vertex: T) => {
      visited.add(vertex);
      result.push(vertex);

      const neighbors = this.adjacencyList.get(vertex)!;
      for (const [neighbor] of neighbors) {
        if (!visited.has(neighbor)) {
          traverse(neighbor);
        }
      }
    };

    traverse(start);
    return result;
  }

  shortestPath(start: T, end: T): { path: T[]; distance: number } | null {
    if (!this.adjacencyList.has(start) || !this.adjacencyList.has(end)) {
      return null;
    }

    // Dijkstra's algorithm
    const distances = new Map<T, number>();
    const previous = new Map<T, T | null>();
    const unvisited = new Set<T>();

    for (const [vertex] of this.adjacencyList) {
      distances.set(vertex, vertex === start ? 0 : Infinity);
      previous.set(vertex, null);
      unvisited.add(vertex);
    }

    while (unvisited.size > 0) {
      // Find vertex with minimum distance
      let current: T | null = null;
      let minDist = Infinity;
      for (const v of unvisited) {
        const d = distances.get(v)!;
        if (d < minDist) {
          minDist = d;
          current = v;
        }
      }

      if (current === null || current === end) break;

      unvisited.delete(current);

      const neighbors = this.adjacencyList.get(current)!;
      for (const [neighbor, weight] of neighbors) {
        if (!unvisited.has(neighbor)) continue;

        const alt = distances.get(current)! + weight;
        if (alt < distances.get(neighbor)!) {
          distances.set(neighbor, alt);
          previous.set(neighbor, current);
        }
      }
    }

    // Reconstruct path
    const distance = distances.get(end)!;
    if (distance === Infinity) return null;

    const path: T[] = [];
    let current: T | null = end;
    while (current !== null) {
      path.unshift(current);
      current = previous.get(current) ?? null;
    }

    return { path, distance };
  }

  get vertices(): T[] {
    return Array.from(this.adjacencyList.keys());
  }

  get vertexCount(): number {
    return this.adjacencyList.size;
  }

  get edgeCount(): number {
    let count = 0;
    for (const [, edges] of this.adjacencyList) {
      count += edges.size;
    }
    return this.directed ? count : count / 2;
  }
}
