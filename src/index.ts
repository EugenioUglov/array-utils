/**
 * Array utilities – pure functions exported as an ES module.
 */

/**
 * Options for getSameItemsFromArrays.
 * @template T – type of elements in the arrays.
 */
export interface GetSameItemsOptions<T = any> {
  /** Arrays to compare. */
  arrays: T[][];
  /** If true – keep duplicates in the result. Default: false. */
  isWithDuplicates?: boolean;
}

/**
 * Options for isValueExistsInArray.
 * @template T – type of elements in the array.
 */
export interface IsValueExistsOptions<T = any> {
  /** Array to search in. */
  arr: T[];
  /** Value to search for. */
  valueToSearch: T;
}

/**
 * Finds elements that are present in all provided arrays.
 *
 * @param options – options object
 * @param options.arrays – array of arrays to compare
 * @param options.isWithDuplicates – keep duplicates (default: false)
 * @returns array of common elements
 *
 * @example
 * const result = getSameItemsFromArrays({
 *   arrays: [[1, 2, 3], [2, 3, 4], [3, 4, 5]],
 *   isWithDuplicates: false
 * });
 * // result === [3]
 */
export function getSameItemsFromArrays<T = any>({
  arrays,
  isWithDuplicates = false
}: GetSameItemsOptions<T>): T[] {
  if (!Array.isArray(arrays) || arrays.length === 0) {
    return [];
  }

  const common = getCommonItems(...arrays);

  if (isWithDuplicates) {
    return common;
  }

  return [...new Set(common)];
}

/**
 * Checks if a value exists in an array by iterating over each element.
 *
 * @param options – options object
 * @param options.arr – array to search in
 * @param options.valueToSearch – value to search for
 * @returns true if value is found, otherwise false
 *
 * @example
 * const exists = isValueExistsInArray({
 *   arr: ['a', 'b', 'c'],
 *   valueToSearch: 'b'
 * });
 * // exists === true
 */
export function isValueExistsInArray<T = any>({
  arr,
  valueToSearch
}: IsValueExistsOptions<T>): boolean {
  for (const currentValueFromArray of arr) {
    if (valueToSearch === currentValueFromArray) {
      return true;
    }
  }

  return false;
}

/**
 * Finds elements present across all provided arrays (internal helper).
 * @param arrays – arrays to compare
 * @returns array of common elements (may contain duplicates)
 */
function getCommonItems<T = any>(...arrays: T[][]): T[] {
  if (arrays.length === 0) {
    return [];
  }

  const [firstArray, ...otherArrays] = arrays;
  const otherSets = otherArrays.map((arr) => new Set(arr));

  return firstArray.filter((element) =>
    otherSets.every((set) => set.has(element))
  );
}
