function groupAnagrams(strs: string[]): string[][] {
      let result: string[][] = [];
  const groups = new Map<string, string[]>();

  strs.forEach((e) => {
    let counter = new Map<string, number>();
    e.split("").forEach((l) => {
      const count = counter.get(l);
      if (!count) {
        counter.set(l, 1);
      } else {
        counter.set(l, count + 1);
      }
    });

    const alphabet = "abcdefghijklmnopqrstuvwxyz";

    let key = "";

    for (const letter of alphabet) {
      key += `${counter.get(letter) ?? 0}#`;
    }
    if (!groups.has(key)) {
      groups.set(key, []);
    }

    groups.get(key)!.push(e);
  });

  groups.forEach((val) => {
    result.push(val);
  });

  return result;

};