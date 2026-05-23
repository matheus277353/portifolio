/* ==========================================================================
   SORTING ALGORITHMS IMPLEMENTATION WITH STEP CAPTURING
   Author: Matheus Oliveira da Silva
   ========================================================================== */

class SortingVisualizer {
  constructor() {
    this.array = [];
    this.steps = []; // Stores states { array: [...], compare: [i, j], swap: [i, j], sorted: [...] }
  }

  // Generates randomized array
  generateRandomArray(size = 35) {
    this.array = [];
    for (let i = 0; i < size; i++) {
      // height values from 10 to 100 representing scale percentages
      this.array.push(Math.floor(Math.random() * 90) + 10);
    }
    return [...this.array];
  }

  // Capture current state of the array
  captureState(arr, compare = [], swap = [], sorted = []) {
    this.steps.push({
      array: [...arr],
      compare: [...compare],
      swap: [...swap],
      sorted: [...sorted]
    });
  }

  // Bubble Sort
  bubbleSort(arr) {
    this.steps = [];
    let n = arr.length;
    let tempArray = [...arr];
    
    this.captureState(tempArray);
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        // Compare indices j and j+1
        this.captureState(tempArray, [j, j + 1], []);
        
        if (tempArray[j] > tempArray[j + 1]) {
          // Swap indices j and j+1
          this.captureState(tempArray, [], [j, j + 1]);
          let temp = tempArray[j];
          tempArray[j] = tempArray[j + 1];
          tempArray[j + 1] = temp;
          this.captureState(tempArray, [], [j, j + 1]);
        }
      }
      // Index n-i-1 is now in its final sorted position
      let sortedIndices = Array.from({length: i + 1}, (_, k) => n - k - 1);
      this.captureState(tempArray, [], [], sortedIndices);
    }
    
    // Everything is sorted
    let allSorted = Array.from({length: n}, (_, k) => k);
    this.captureState(tempArray, [], [], allSorted);
    return this.steps;
  }

  // Selection Sort
  selectionSort(arr) {
    this.steps = [];
    let n = arr.length;
    let tempArray = [...arr];
    
    this.captureState(tempArray);
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        this.captureState(tempArray, [j, minIdx], []);
        if (tempArray[j] < tempArray[minIdx]) {
          minIdx = j;
        }
      }
      
      if (minIdx !== i) {
        this.captureState(tempArray, [], [i, minIdx]);
        let temp = tempArray[i];
        tempArray[i] = tempArray[minIdx];
        tempArray[minIdx] = temp;
        this.captureState(tempArray, [], [i, minIdx]);
      }
      
      let sortedIndices = Array.from({length: i + 1}, (_, k) => k);
      this.captureState(tempArray, [], [], sortedIndices);
    }
    
    let allSorted = Array.from({length: n}, (_, k) => k);
    this.captureState(tempArray, [], [], allSorted);
    return this.steps;
  }

  // Insertion Sort
  insertionSort(arr) {
    this.steps = [];
    let n = arr.length;
    let tempArray = [...arr];
    
    this.captureState(tempArray);
    for (let i = 1; i < n; i++) {
      let key = tempArray[i];
      let j = i - 1;
      
      this.captureState(tempArray, [i, j], []);
      while (j >= 0 && tempArray[j] > key) {
        this.captureState(tempArray, [], [j + 1, j]);
        tempArray[j + 1] = tempArray[j];
        this.captureState(tempArray, [], [j + 1, j]);
        j = j - 1;
        if (j >= 0) {
          this.captureState(tempArray, [j], []);
        }
      }
      tempArray[j + 1] = key;
      this.captureState(tempArray, [], [], Array.from({length: i + 1}, (_, k) => k));
    }
    
    let allSorted = Array.from({length: n}, (_, k) => k);
    this.captureState(tempArray, [], [], allSorted);
    return this.steps;
  }

  // Merge Sort
  mergeSort(arr) {
    this.steps = [];
    let tempArray = [...arr];
    this.captureState(tempArray);
    
    this.mergeSortHelper(tempArray, 0, tempArray.length - 1);
    
    let allSorted = Array.from({length: arr.length}, (_, k) => k);
    this.captureState(tempArray, [], [], allSorted);
    return this.steps;
  }

  mergeSortHelper(arr, l, r) {
    if (l >= r) return;
    let m = l + Math.floor((r - l) / 2);
    this.mergeSortHelper(arr, l, m);
    this.mergeSortHelper(arr, m + 1, r);
    this.merge(arr, l, m, r);
  }

  merge(arr, l, m, r) {
    let n1 = m - l + 1;
    let n2 = r - m;
    
    let L = new Array(n1);
    let R = new Array(n2);
    
    for (let i = 0; i < n1; i++) L[i] = arr[l + i];
    for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];
    
    let i = 0, j = 0, k = l;
    
    while (i < n1 && j < n2) {
      this.captureState(arr, [l + i, m + 1 + j], []);
      if (L[i] <= R[j]) {
        this.captureState(arr, [], [k]);
        arr[k] = L[i];
        this.captureState(arr, [], [k]);
        i++;
      } else {
        this.captureState(arr, [], [k]);
        arr[k] = R[j];
        this.captureState(arr, [], [k]);
        j++;
      }
      k++;
    }
    
    while (i < n1) {
      this.captureState(arr, [l + i], []);
      arr[k] = L[i];
      this.captureState(arr, [], [k]);
      i++;
      k++;
    }
    
    while (j < n2) {
      this.captureState(arr, [m + 1 + j], []);
      arr[k] = R[j];
      this.captureState(arr, [], [k]);
      j++;
      k++;
    }
  }

  // Quick Sort
  quickSort(arr) {
    this.steps = [];
    let tempArray = [...arr];
    this.captureState(tempArray);
    
    this.quickSortHelper(tempArray, 0, tempArray.length - 1);
    
    let allSorted = Array.from({length: arr.length}, (_, k) => k);
    this.captureState(tempArray, [], [], allSorted);
    return this.steps;
  }

  quickSortHelper(arr, low, high) {
    if (low < high) {
      let pi = this.partition(arr, low, high);
      this.quickSortHelper(arr, low, pi - 1);
      this.quickSortHelper(arr, pi + 1, high);
    }
  }

  partition(arr, low, high) {
    let pivot = arr[high];
    let i = low - 1;
    
    this.captureState(arr, [high], []);
    for (let j = low; j < high; j++) {
      this.captureState(arr, [j, high], []);
      if (arr[j] < pivot) {
        i++;
        this.captureState(arr, [], [i, j]);
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        this.captureState(arr, [], [i, j]);
      }
    }
    this.captureState(arr, [], [i + 1, high]);
    let temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    this.captureState(arr, [], [i + 1, high]);
    return i + 1;
  }
}
