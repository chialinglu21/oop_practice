import Card from "../card";
import CardPatternType from "./card-pattern-type";
import { cardCompare } from "../utils/card-util";

export default class SinglePattern extends CardPatternType {
  constructor(next: CardPatternType | null) {
    super(next);
    this.cardType = "單張";
  }

  matchType(cards: Card[]): boolean {
    return cards.length == 1;
  }

  beat(hand: CardPatternType): boolean {
    if (hand.cardType !== this.cardType) {
      return false;
    }

    return cardCompare(this.cards[0], hand.cards[0]) === this.cards[0];
  }

  protected clone(cards: Card[]): CardPatternType {
    const match = new SinglePattern(this.next);
    match.setCards(cards);
    return match;
  }
}
