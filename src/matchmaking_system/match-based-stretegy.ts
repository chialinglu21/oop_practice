import Individual from "./individual";

export default interface MatchStrategy {
  match(target: Individual, candidates: Individual[]): Individual;
}

export abstract class MatchBasedStrategy implements MatchStrategy {
  match(target: Individual, candidates: Individual[]): Individual {
    // 1. 按屬性正反向配對
    const meetMatchCandidates = this.matchBy(target, candidates);

    let matched = meetMatchCandidates[0];
    if (meetMatchCandidates.length > 1) {
      matched = this.meetMatchCriterial(meetMatchCandidates);
    }

    return matched;
  }

  protected abstract matchBy(
    target: Individual,
    candidates: Individual[],
  ): Individual[];
  protected meetMatchCriterial(candidates: Individual[]): Individual {
    // 2. 按編號最小的選擇
    return candidates.sort((a, b) => a.id - b.id)[0];
  }
}
