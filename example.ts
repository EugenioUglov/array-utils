import {
  getSameItemsFromArrays,
  isValueExistsInArray
} from './src/index';

// Example with numbers
const commonNumbers = getSameItemsFromArrays({
  arrays: [
    [1, 2, 3, 4],
    [2, 3, 4, 5],
    [3, 4, 5, 6]
  ],
  isWithDuplicates: false
});

console.log('Common numbers:', commonNumbers); // [3, 4]

const exists = isValueExistsInArray({
  arr: [1, 2, 3],
  valueToSearch: 2
});

console.log('Number 2 exists:', exists); // true

// Example with strings
const commonStrings = getSameItemsFromArrays({
  arrays: [
    ['apple', 'banana', 'cherry'],
    ['banana', 'cherry', 'date'],
    ['cherry', 'date', 'fig']
  ]
});

console.log('Common strings:', commonStrings); // ['cherry']

// Example with objects
interface User {
  id: number;
  name: string;
}

const users1: User[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

const users2: User[] = [
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' }
];

const commonUsers = getSameItemsFromArrays<User>({
  arrays: [users1, users2]
});

console.log('Common users:', commonUsers);
