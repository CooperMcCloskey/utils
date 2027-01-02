import { Probability } from "./probability";

type Tuple<N extends number, T extends number[] = []> = T["length"] extends N ? T : Tuple<N, [...T, number]>;
export type Vec<N extends number = number> = number extends N ? [number, ...number[]] : Tuple<N>;

export class Vector {
  static norm(a: Vec): number{ return Math.hypot(...a) }
  
  static uniformRandom<N extends number>(n: N): Vec<N>{ return Array.from({ length: n }, Math.random) as Vec<N> }
  static normalRandom<N extends number>(n: N, sd: number = 1): Vec<N>{ return Array.from({length: n}, ()=>Probability.sampleNormal(sd)) as Vec<N> } 

  static scale<V extends Vec>(a: V, k: number): V{ return a.map(v=>v*k) as V }

  static add<V extends Vec>(a: V, b: V): V{ return a.map((_, i)=>a[i] + b[i]) as V }
  static subtract<V extends Vec>(a: V, b: V): V{ return a.map((_, i)=>a[i]-b[i]) as V }
  static elementwiseProduct<V extends Vec>(a: V, b: V): V { return a.map((_, i)=>a[i]*b[i]) as V }
  static elementwiseDivision<V extends Vec>(a: V, b: V): V { return a.map((_, i)=>a[i]/b[i]) as V }
  static distance<V extends Vec>(a: V, b: V): number{ return this.norm(this.subtract(a,b)) }
  static midpoint<V extends Vec>(a: V, b: V): V{ return this.scale(this.add(a, b), 1/2) }

}