function groupAnagrams(strs: string[]): string[][] {
    const map = new Map<string, string[]>();

  for (const word of strs) {
    const count: number[] = new Array(26).fill(0);
    for (const char of word) {
      const val = char.charCodeAt(0) - "a".charCodeAt(0);
      count[val]++;
    }

    const key = count.join("|");
    if (map.has(key)) {
      const data = map.get(key)!;
      data.push(word);
      map.set(key, data);
    } else {
      map.set(key, [word]);
    }
  }

  return Array.from(map.values());
};