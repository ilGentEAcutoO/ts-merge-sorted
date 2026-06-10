/**
 * Merge three pre-sorted integer arrays into a single ascending array.
 *
 * Given:
 *   - collection_1 is sorted from max to min (descending)
 *   - collection_2 is sorted from min to max (ascending)
 *   - collection_3 is sorted from min to max (ascending)
 *
 * Constraint: no built-in sort function is allowed.
 *
 * Approach:
 *   1. Reverse collection_1 in O(n) so all three arrays are ascending.
 *   2. Perform a classic 3-way merge (the merge step of merge sort),
 *      always picking the smallest current head among the three arrays.
 *
 * Complexity: O(n1 + n2 + n3) time, O(n1 + n2 + n3) space.
 */
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  // Step 1: reverse the descending array (manual reverse, no helpers needed)
  const c1: number[] = new Array(collection_1.length);
  for (let i = 0; i < collection_1.length; i++) {
    c1[i] = collection_1[collection_1.length - 1 - i];
  }

  const c2 = collection_2;
  const c3 = collection_3;

  // Step 2: 3-way merge
  const result: number[] = [];
  let i = 0;
  let j = 0;
  let k = 0;

  while (i < c1.length || j < c2.length || k < c3.length) {
    const v1 = i < c1.length ? c1[i] : Infinity;
    const v2 = j < c2.length ? c2[j] : Infinity;
    const v3 = k < c3.length ? c3[k] : Infinity;

    if (v1 <= v2 && v1 <= v3) {
      result.push(v1);
      i++;
    } else if (v2 <= v1 && v2 <= v3) {
      result.push(v2);
      j++;
    } else {
      result.push(v3);
      k++;
    }
  }

  return result;
}
