import Individual from "./individual";
import { MatchBasedStrategy } from "./match-based-stretegy";

export default class DistanceBasedReverseMatch extends MatchBasedStrategy {
  protected matchBy(
    target: Individual,
    candidates: Individual[],
  ): Individual[] {
    // 配對與自己距離最遠的對象
    const targetCoord = target.coord;

    let maxDistance = Infinity;
    let bestMatches: Individual[] = [];

    // todo: [forces] 和 reverse 大部分重複，小部分變動
    for (const candidate of candidates) {
      const dx = candidate.coord.x - targetCoord.x;
      const dy = candidate.coord.y - targetCoord.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > maxDistance) {
        maxDistance = distance;
      bestMatches = [candidate];
      } else if (distance === maxDistance) {
        bestMatches.push(candidate);
      }
    }

    return bestMatches;
  }
}
