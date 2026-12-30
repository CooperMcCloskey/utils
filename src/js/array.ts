export class ArrayUtils{
  static maxBy<T>(arr: Array<T>, f: (t: T) => number): [number, T] {
    return arr.reduce(([maxIndex, max], val, i) => {
      const x = f(val);
      return x > f(max) ? [i, arr[i]] : [maxIndex, max];
    }, [0, arr[0]]);
  }
  static minBy<T>(arr: Array<T>, f: (t: T) => number): [number, T] { return this.maxBy(arr, (t: T) => (-f(t))); }
  static max(arr: Array<number>): [number, number] { return this.maxBy(arr, (t) => t); }
  static min(arr: Array<number>): [number, number] { return this.minBy(arr, (t) => (t)); }
}