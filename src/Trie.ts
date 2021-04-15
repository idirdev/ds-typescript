class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEndOfWord: boolean = false;
  frequency: number = 0;
}

export class Trie {
  private root: TrieNode = new TrieNode();
  private wordCount: number = 0;

  insert(word: string): this {
    let current = this.root;

    for (const char of word.toLowerCase()) {
      if (!current.children.has(char)) {
        current.children.set(char, new TrieNode());
      }
      current = current.children.get(char)!;
    }

    if (!current.isEndOfWord) {
      current.isEndOfWord = true;
      this.wordCount++;
    }
    current.frequency++;

    return this;
  }

  search(word: string): boolean {
    const node = this.findNode(word.toLowerCase());
    return node !== null && node.isEndOfWord;
  }

  startsWith(prefix: string): boolean {
    return this.findNode(prefix.toLowerCase()) !== null;
  }

  delete(word: string): boolean {
    const lowerWord = word.toLowerCase();

    const deleteHelper = (node: TrieNode, index: number): boolean => {
      if (index === lowerWord.length) {
        if (!node.isEndOfWord) return false;
        node.isEndOfWord = false;
        node.frequency = 0;
        this.wordCount--;
        return node.children.size === 0;
      }

      const char = lowerWord[index];
      const child = node.children.get(char);
      if (!child) return false;

      const shouldDelete = deleteHelper(child, index + 1);

      if (shouldDelete) {
        node.children.delete(char);
        return !node.isEndOfWord && node.children.size === 0;
      }

      return false;
    };

    return deleteHelper(this.root, 0) || this.root.children.size >= 0;
  }

  autocomplete(prefix: string, limit: number = 10): string[] {
    const lowerPrefix = prefix.toLowerCase();
    const node = this.findNode(lowerPrefix);
    if (!node) return [];

    const results: Array<{ word: string; frequency: number }> = [];
    this.collectWords(node, lowerPrefix, results);

    return results
      .sort((a, b) => b.frequency - a.frequency)
      .slice(0, limit)
      .map((r) => r.word);
  }

  getAllWords(): string[] {
    const results: Array<{ word: string; frequency: number }> = [];
    this.collectWords(this.root, "", results);
    return results.map((r) => r.word);
  }

  get size(): number {
    return this.wordCount;
  }

  isEmpty(): boolean {
    return this.wordCount === 0;
  }

  getFrequency(word: string): number {
    const node = this.findNode(word.toLowerCase());
    if (!node || !node.isEndOfWord) return 0;
    return node.frequency;
  }

  private findNode(prefix: string): TrieNode | null {
    let current = this.root;
    for (const char of prefix) {
      const child = current.children.get(char);
      if (!child) return null;
      current = child;
    }
    return current;
  }

  private collectWords(
    node: TrieNode,
    prefix: string,
    results: Array<{ word: string; frequency: number }>
  ): void {
    if (node.isEndOfWord) {
      results.push({ word: prefix, frequency: node.frequency });
    }

    for (const [char, child] of node.children) {
      this.collectWords(child, prefix + char, results);
    }
  }

  longestCommonPrefix(): string {
    let prefix = "";
    let current = this.root;

    while (current.children.size === 1 && !current.isEndOfWord) {
      const [char, child] = current.children.entries().next().value!;
      prefix += char;
      current = child;
    }

    return prefix;
  }
}
