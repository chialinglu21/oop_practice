import Individual, { Coord } from "./individual";
import { MatchBasedStrategy } from "./match-based-stretegy";

export default class DistanceBaseMatch extends MatchBasedStrategy {
  constructor() {
    super();
    console.log("使用 Distance Based：配對與自己距離最近的對象");
  }

  protected matchBy(target: Coord, candidate: Coord): number {
    const dx = candidate.x - target.x;
    const dy = candidate.y - target.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
  protected matricDefaultValue(): number {
    return Infinity;
  }
  protected matchProp(individual: Individual): Coord {
    return individual.coord;
  }

  protected compare(bestMatric: number, compare: number): boolean {
    return bestMatric > compare;
  }
}
