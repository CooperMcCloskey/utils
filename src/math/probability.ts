//Box-Muller transform
export class Probability{
  static sampleNormal(sd: number = 1): number{ return sd * Math.sqrt(-2 * Math.log(1-Math.random())) * Math.cos(2 * Math.PI * Math.random()) }
}
 