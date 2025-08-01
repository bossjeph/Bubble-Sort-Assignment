"use strict";
function bubbleSort(arr) {
    const n = arr.length;
    // Go through the array n-1 times, compare and swap
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                const temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}
const numbers = [10, 8, 7, 9, 1, 5, 3, 2, 4, 6];
const sortedNumbers = bubbleSort(numbers);
console.log(sortedNumbers);
