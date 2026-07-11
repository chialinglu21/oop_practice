import Individual, { IndividualData } from "./individual";
import MatchStrategy from "./match-based-stretegy";
import INDIVIDUAL_DATA from "./individual.json";

export default class MatchmakingSystem {
  #individual: Individual[] = [];
  #matchStrategy: MatchStrategy;

  constructor(matchStrategy: MatchStrategy) {
    this.#matchStrategy = matchStrategy;
    this.loadIndividual();
    
  }

  startMatch() {}

  private showMatchResult(target: Individual, matched: Individual) {
    console.log(`${target.id} 配對到 ${matched.id}`);
  }

  private loadIndividual(){

    this.#individual = INDIVIDUAL_DATA.map(m =>  Individual.fromJSON(m as IndividualData)); 
  }
}
