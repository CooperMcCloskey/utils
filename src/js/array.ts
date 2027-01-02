export class ArrayUtils{
  static maxBy<T>(arr: Array<T>, f: (t: T) => number): {index: number, value: T} {
    return arr.reduce(({index: maxIndex, value: max}, val, i) => {
      const x = f(val);
      return x > f(max) ? {index: i, value: arr[i]} : {index: maxIndex, value: max};
    }, {index: 0, value: arr[0]});
  }
  static minBy<T>(arr: Array<T>, f: (t: T) => number): {index: number, value: T} { return this.maxBy(arr, (t: T) => (-f(t))); }
  static max(arr: Array<number>): {index: number, value: number} { return this.maxBy(arr, (t) => t); }
  static min(arr: Array<number>): {index: number, value: number} { return this.minBy(arr, (t) => (t)); }
}