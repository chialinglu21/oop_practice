import Individual from "./individual";
import { MatchBasedStrategy } from "./match-based-stretegy";

export default class HabitBasedReversMatch extends MatchBasedStrategy {
  protected matchBy(
    target: Individual,
    candidates: Individual[],
  ): Individual[] {
    // 配對與自己興趣擁有最小交集量的對象
    const targetHabits = new Set(target.habit.filter((h) => h !== ", "));

    let minCount = -1;
    let bestMatches: Individual[] = [];

    for (const candidate of candidates) {
      const count = candidate.habit.filter(
        (h) => h !== ", " && targetHabits.has(h),
      ).length;

      // todo: [forces] 和 reverse 大部分重複，小部分變動
      if (count < minCount) {
        minCount = count;
        bestMatches = [candidate];
      } else if (count === minCount) {
        bestMatches.push(candidate);
      }
    }

    return bestMatches;
  }
}
