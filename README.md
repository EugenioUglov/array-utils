# array-utils

Utility functions for working with arrays. Written in TypeScript and exported as an ES module.

## Installation

```bash
npm install array-utils
```

Or if you are using the local package:

```bash
npm install ./path/to/array-utils
```

## Usage

### ESM (import)

```js
import { getSameItemsFromArrays, isValueExistsInArray } from 'array-utils';

// Find common elements across multiple arrays
const common = getSameItemsFromArrays({
  arrays: [[1, 2, 3], [2, 3, 4], [3, 4, 5]],
  isWithDuplicates: false
});
console.log(common); // [3]

// Check if a value exists in an array
const exists = isValueExistsInArray({
  arr: ['a', 'b', 'c'],
  valueToSearch: 'b'
});
console.log(exists); // true
```

### TypeScript

```ts
import { getSameItemsFromArrays, isValueExistsInArray } from 'array-utils';

interface User {
  id: number;
  name: string;
}

const users1: User[] = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
const users2: User[] = [{ id: 2, name: 'Bob' }, { id: 3, name: 'Charlie' }];

const commonUsers = getSameItemsFromArrays<User>({
  arrays: [users1, users2]
});
```

## API

### `getSameItemsFromArrays<T>(options)`

Finds elements present in all provided arrays.

| Parameter | Type | Description |
|-----------|------|-------------|
| `options.arrays` | `T[][]` | Arrays to compare |
| `options.isWithDuplicates` | `boolean` | Keep duplicates (default: `false`) |

**Returns:** `T[]` – array of common elements

### `isValueExistsInArray<T>(options)`

Checks if a value exists in an array.

| Parameter | Type | Description |
|-----------|------|-------------|
| `options.arr` | `T[]` | Array to search in |
| `options.valueToSearch` | `T` | Value to search for |

**Returns:** `boolean` – `true` if found, `false` otherwise

## Build

```bash
npm run build
```

Compiles TypeScript to `dist/esm/` (ES module) with type declarations.

## License

MIT
