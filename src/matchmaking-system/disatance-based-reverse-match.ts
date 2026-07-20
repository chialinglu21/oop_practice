import Individual, { Coord } from "./individual";
import { MatchBasedStrategy } from "./match-based-stretegy";

export default class DistanceBasedReverseMatch extends MatchBasedStrategy {
  constructor() {
    super();
    console.log("使用 Distance Reverse Based：配對與自己距離最遠的對象");
  }

  protected matchBy(target: Coord, candidate: Coord): number {
    const dx = candidate.x - target.x;
    const dy = candidate.y - target.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
  protected matricDefaultValue(): number {
    return -1;
  }
  protected matchProp(individual: Individual): Coord {
    return individual.coord;
  }
}
