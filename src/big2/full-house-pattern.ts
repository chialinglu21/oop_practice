import Card from "./card";
import CardPatternType from "./card-pattern-type";

export default class FullHousePattern extends CardPatternType {
  constructor() {
    super("FULLHOUSE");
  }

  identify(cards: Card[]): boolean {
    throw new Error("Not implemented");
  }

  beat(cards: CardPatternType): boolean {
    throw new Error("Not implemented");
  }
}
