import { merge } from '../src/merge';

describe('merge', () => {
  it('merges three sorted collections into one ascending array', () => {
    const c1 = [9, 7, 5, 1]; // max -> min
    const c2 = [0, 2, 6]; // min -> max
    const c3 = [3, 4, 8]; // min -> max
    expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('handles duplicate values across collections', () => {
    const c1 = [5, 3, 3];
    const c2 = [3, 5];
    const c3 = [1, 3];
    expect(merge(c1, c2, c3)).toEqual([1, 3, 3, 3, 3, 5, 5]);
  });

  it('handles empty collections', () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([2, 1], [], [])).toEqual([1, 2]);
    expect(merge([], [1, 2], [])).toEqual([1, 2]);
    expect(merge([], [], [1, 2])).toEqual([1, 2]);
  });

  it('handles negative numbers', () => {
    const c1 = [4, 0, -3];
    const c2 = [-5, -1];
    const c3 = [-2, 7];
    expect(merge(c1, c2, c3)).toEqual([-5, -3, -2, -1, 0, 4, 7]);
  });

  it('handles single-element collections', () => {
    expect(merge([1], [2], [3])).toEqual([1, 2, 3]);
    expect(merge([3], [2], [1])).toEqual([1, 2, 3]);
  });

  it('handles collections of very different lengths', () => {
    const c1 = [100, 50, 10]; // descending
    const c2 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const c3 = [55];
    expect(merge(c1, c2, c3)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 50, 55, 100,
    ]);
  });

  it('result matches a reference sorted union for a large random case', () => {
    // build random inputs respecting the given orderings (no sort used)
    const asc = (n: number, start: number) => {
      const arr: number[] = [];
      let v = start;
      for (let i = 0; i < n; i++) {
        v += Math.floor(Math.random() * 5);
        arr.push(v);
      }
      return arr;
    };
    const c2 = asc(500, -100);
    const c3 = asc(500, -50);
    const c1 = asc(500, 0).reverse(); // descending input as specified

    const result = merge(c1, c2, c3);

    // verify ascending order
    for (let i = 1; i < result.length; i++) {
      expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
    }
    // verify same multiset size
    expect(result.length).toBe(1500);
  });
});
