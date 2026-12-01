
export function quickSortStrings(items: string[]): string[] {
    // Создаём копию, чтобы не изменять исходный массив
    const arr = [...items];

    function compare(a: string, b: string): number {
        return a.localeCompare(b, "ru");
    }

    function quickSort(left: number, right: number): void {
        if (left >= right) return;

        const pivot = arr[Math.floor((left + right) / 2)];

        let i = left;
        let j = right;

        while (i <= j) {
            while (compare(arr[i], pivot) < 0) i++;
            while (compare(arr[j], pivot) > 0) j--;

            if (i <= j) {
                [arr[i], arr[j]] = [arr[j], arr[i]];
                i++;
                j--;
            }
        }

        if (left < j) quickSort(left, j);
        if (i < right) quickSort(i, right);
    }

    if (arr.length > 1) {
        quickSort(0, arr.length - 1);
    }

    return arr;
}
