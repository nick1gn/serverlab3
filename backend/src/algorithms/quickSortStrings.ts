const collator = new Intl.Collator("ru");

function compare(a: string, b: string): number {
  return collator.compare(a, b);
}

export function quickSortStrings(items: string[]): string[] {
  const arr = [...items];

  // медиана из трёх: упорядочиваем arr[left], arr[mid], arr[right]
  function medianOfThree(left: number, right: number): string {
    const mid = Math.floor((left + right) / 2);
    if (compare(arr[mid], arr[left]) < 0) {
      [arr[left], arr[mid]] = [arr[mid], arr[left]];
    }
    if (compare(arr[right], arr[left]) < 0) {
      [arr[left], arr[right]] = [arr[right], arr[left]];
    }
    if (compare(arr[right], arr[mid]) < 0) {
      [arr[mid], arr[right]] = [arr[right], arr[mid]];
    }
    return arr[mid];
  }

  function quickSort(left: number, right: number): void {
    while (left < right) {
      const pivot = medianOfThree(left, right);
      let i = left;
      let j = right;
      // разбиение по схеме Хоара
      while (i <= j) {
        while (compare(arr[i], pivot) < 0) i++;
        while (compare(arr[j], pivot) > 0) j--;
        if (i <= j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          i++;
          j--;
        }
      }
      // меньшая часть — рекурсией, большая — циклом: глубина стека O(log n)
      if (j - left < right - i) {
        if (left < j) quickSort(left, j);
        left = i;
      } else {
        if (i < right) quickSort(i, right);
        right = j;
      }
    }
  }

  if (arr.length > 1) quickSort(0, arr.length - 1);
  return arr;
}