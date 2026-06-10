import { merge } from './merge';

const collection_1 = [9, 7, 5, 1]; // sorted max -> min
const collection_2 = [0, 2, 6]; // sorted min -> max
const collection_3 = [3, 4, 8]; // sorted min -> max

console.log('collection_1 (desc):', collection_1);
console.log('collection_2 (asc): ', collection_2);
console.log('collection_3 (asc): ', collection_3);
console.log('merged (asc):       ', merge(collection_1, collection_2, collection_3));
