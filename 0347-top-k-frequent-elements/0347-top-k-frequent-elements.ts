function topKFrequent(nums: number[], k: number): number[] {
  const nMap = new Map<number, number>();
  nums.forEach((val) => {
    if (nMap.has(val)) {
      const data = nMap.get(val)!;
      nMap.set(val, data + 1);
    } else {
      nMap.set(val, 1);
    }
  });

  const bMap = new Map<number, number[]>();

  nMap.forEach((val, key) => {
    if (bMap.has(val)) {
      const items = bMap.get(val)!;
      items.push(key);
    } else {
      bMap.set(val, [key]);
    }
  });

  let finalArray = [];

  for (let i = nums.length; i > 0; i--) {
    if (k == 0) {
      break;
    }
    if (bMap.has(i)) {
      const data = bMap.get(i)!;
      k = k - data.length;
      finalArray.push(...data);
    }
  }

  return finalArray;

};