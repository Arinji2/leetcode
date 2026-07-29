function topKFrequent(nums: number[], k: number): number[] {
        const arr: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  const map = new Map<number, number>();
  const result: number[] = [];

  nums.forEach((e) => {
    const count = map.get(e);
    if (count) {
      map.set(e, count + 1);
    } else {
      map.set(e, 1);
    }
  });

  map.forEach((val, num) => {
    arr[val].push(num);
  });

  let i = nums.length;
  while (k > 0) {
    let data = arr[i];
    if (data.length !== 0) {
      result.push(data.pop()!);
      k--;
    } else {
      i--;
    }
  }

  return result;

};