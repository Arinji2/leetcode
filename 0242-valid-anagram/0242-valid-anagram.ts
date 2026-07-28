function isAnagram(s: string, t: string): boolean {
   let isAnagram = true;
  if (s.length !== t.length) {
    return false;
  }

  const count = new Array(26).fill(0);

  for (let i = 0; i <= s.length; i++) {
    count[s.charCodeAt(i) - "a".charCodeAt(0)]++;
    count[t.charCodeAt(i) - "a".charCodeAt(0)]--;
  }

  count.map((c) => {
    if (c !== 0) {
      isAnagram = false;
    }
  });

  return isAnagram;

};