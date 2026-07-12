import Individual, { IndividualData } from "./individual";
import MatchStrategy from "./match-based-stretegy";
import INDIVIDUAL_DATA from "./individuals.json";

export default class MatchmakingSystem {
  #individual: Individual[] = [];
  #matchStrategy: MatchStrategy;

  constructor(matchStrategy: MatchStrategy) {
    this.#matchStrategy = matchStrategy;
    this.loadIndividual();
  }

  startMatch() {
    console.log("=============== 開始配對 ===============");

    if (this.#individual.length === 0) {
      throw Error("⚠️ 沒有任何配對名單！！！");
    }

    this.#individual.forEach((target) => {
      const candidates = this.#individual.filter((f) => f !== target);
      const matched = this.#matchStrategy.match(target, candidates);
      this.showMatchResult(target, matched);
    });

    console.log("=============== 結束配對 ===============");
  }

  private showMatchResult(target: Individual, matched: Individual) {
    if (!target || !matched) {
      throw Error("Invalid match with empty target or empty matched");
    }

    console.log(`${target.id} 配對到 ${matched.id}`);
  }

  private loadIndividual() {
    this.#individual = INDIVIDUAL_DATA.map((m) =>
      Individual.fromJSON(m as IndividualData),
    );
  }
}
