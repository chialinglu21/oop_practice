import Card from "../card";
import CardPatternType from "./card-pattern-type";
import { cardCompare } from "../utils/card-util";

export default class PairPattern extends CardPatternType {
  constructor(next: CardPatternType) {
    super(next);
    this.cardType = "對子";
  }

  matchType(cards: Card[]): boolean {
    // 對子 (Pair)：兩張數字相同的牌；例如：J-J、3-3
    return cards.length === 2 && cards[0].rank === cards[1].rank;
  }

  beat(hand: CardPatternType): boolean {
    // 大小比較規則：將兩張牌中較大的牌作為比較基準；例如：A-A > 7-7
    if (hand.cardType !== this.cardType) {
      return false;
    }

    const thisHighest = cardCompare(this.cards[0], this.cards[1]);
    const handHighest = cardCompare(hand.cards[0], hand.cards[1]);
    return cardCompare(thisHighest, handHighest) === thisHighest;
  }

  protected clone(cards: Card[]): CardPatternType {
    const match = new PairPattern(this.next!);
    match.setCards(cards);
    return match;
  }
}
