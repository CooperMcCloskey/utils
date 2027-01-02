export class ObjectUtils {
  static mapValues<K extends string, V, U>(obj: Record<K, V>, f: (k: K, v: V) => U): Record<K, U> {
    return Object.fromEntries((Object.entries(obj) as [K, V][]).map(([k, v]) => [k, f(k, v)])) as Record<K, U>;
  }
}