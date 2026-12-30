export class ObjectUtils {
  static mapValues<K extends string, V, U>(obj: Record<K, V>, f: (v: V, k: K) => U): Record<K, U> {
    return Object.fromEntries((Object.entries(obj) as [K, V][]).map(([k, v]) => [k, f(v, k)])) as Record<K, U>;
  }
}