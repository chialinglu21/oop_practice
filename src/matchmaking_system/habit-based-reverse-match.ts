import Individual from "./individual";
import { MatchBasedStrategy } from "./match-based-stretegy";

export default class HabitBasedReversMatch extends MatchBasedStrategy {
  constructor() {
    super();
    console.log("使用 Habit Reverse Based：配對與自己興趣擁有最小交集量的對象");
  }

  matchBy(target: Set<string>, candidate: Set<string>): number {
    return [...candidate].filter((habit) => habit !== ", " && target.has(habit))
      .length;
  }
  matricDefaultValue(): number {
    return Infinity;
  }

  matchProp(individual: Individual): Set<string> {
    return new Set(individual.habits.filter((h) => h !== ", "));
  }

  protected compare(bestMatric: number, compare: number): boolean {
    return bestMatric > compare;
  }
}
