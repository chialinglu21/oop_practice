import Card from "./card";
import CardPatternType from "./card-pattern-type";

export default class PairPattern extends CardPatternType {
  constructor() {
    super("PAIR");
  }

  identify(cards: Card[]): boolean {
    throw new Error("Not implemented");
  }

  beat(cards: CardPatternType): boolean {
    throw new Error("Not implemented");
  }
}
