# ts-merge-sorted

Merge three pre-sorted integer arrays into a single **ascending** array — **without using any sort function**.

## Problem

Implement:

```
merge(int[] collection_1, int[] collection_2, int[] collection_3) : int[]
```

Given:
- `collection_1` is already sorted from **max to min** (descending)
- `collection_2`, `collection_3` are already sorted from **min to max** (ascending)

Returns one array sorted ascending. No built-in sort allowed.

## Approach

1. Reverse `collection_1` manually in O(n) so all three arrays are ascending.
2. Perform a classic **3-way merge** (the merge step of merge sort): keep one pointer per array and always take the smallest current head.

**Complexity:** O(n₁ + n₂ + n₃) time and space — better than any sort-based approach since the inputs are already sorted.

## Setup

Requires Node.js 18+.

```bash
npm install
```

## Run tests

```bash
npm test
```

## Run demo

```bash
npm start
```

## Project structure

```
src/merge.ts        # implementation
src/demo.ts         # runnable example
test/merge.spec.ts  # jest unit tests
```
