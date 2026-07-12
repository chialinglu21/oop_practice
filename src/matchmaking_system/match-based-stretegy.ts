import Individual, { Coord } from "./individual";

export default interface MatchStrategy {
  match(target: Individual, candidates: Individual[]): Individual;
}

export abstract class MatchBasedStrategy implements MatchStrategy {
  match(target: Individual, candidates: Individual[]): Individual {
    // 1. 按屬性正反向配對
    const targetProp = this.matchProp(target);

    let bestMatric = this.matricDefaultValue();
    let bestMatches: Individual[] = [];

    for (const candidate of candidates) {
      const candidateProp = this.matchProp(candidate);
      const compare = this.matchBy(targetProp, candidateProp);

      if (this.compare(bestMatric, compare)) {
        bestMatric = compare;
        bestMatches = [candidate];
      } else if (bestMatric === compare) {
        bestMatches.push(candidate);
      }
    }

    let matched = bestMatches[0];
    if (bestMatches.length > 1) {
      matched = this.meetMatchCriteria(bestMatches);
    }

    return matched;
  }

  protected abstract matchBy(
    target: Set<string> | Coord,
    candidate: Set<string> | Coord,
  ): number;

  protected abstract matricDefaultValue(): number;

  protected abstract matchProp(individual: Individual): Set<string> | Coord;

  protected compare(bestMatric: number, compare: number): boolean {
    // default compare > bestMatric 就更新 bestMatric
    return compare > bestMatric;
  }

  protected meetMatchCriteria(candidates: Individual[]): Individual {
    // 2. 按編號最小的選擇
    return candidates.sort((a, b) => a.id - b.id)[0];
  }
}
