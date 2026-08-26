import CardPatternType from "./card-pattern-type";
import Player from "./player";

export default class HumanPlayer extends Player {
  setName(): void {
    throw new Error("Not implemented");
  }

  play(): CardPatternType | null {
    throw new Error("Not implemented");
  }
}
