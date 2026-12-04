class ArrayUtils {
    /**
     * Get items that repeats in 2 arrays.
     * @param {array} array1 
     * @param {array} array2 
     * @returns array of elements found in both arrays.
     */
    getSameItemsFromArrays({ arrays, isWithDuplicates = false }) {
        if (!Array.isArray(arrays) || arrays.length === 0) {
            return [];
        }

        const common = this.#getCommonItems(...arrays);

        if (isWithDuplicates) {
            return common;
        }

        return [...new Set(common)];
    }

    /**
     * Check if value exists in array by check each element.
     * @param {array} arr 
     * @param {*} valueToSearch 
     * @returns boolean
     */
    isValueExistsInArray = function({ arr, valueToSearch }) {
        for (const currentValueFromArray of arr) {
            if (valueToSearch === currentValueFromArray) {
                return true;
            }
        }

        return false;
    }

    
    // Find elements present across all provided arrays
    #getCommonItems(...arrays) {
        if (arrays.length === 0) {
            return [];
        }

        const [firstArray, ...otherArrays] = arrays;
        const otherSets = otherArrays.map((arr) => new Set(arr));

        return firstArray.filter((element) =>
            otherSets.every((set) => set.has(element))
        );
    }
}