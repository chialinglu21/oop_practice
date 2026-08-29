import Card from "../card";
import CardPatternType from "./card-pattern-type";
import { cardCompare, RANK_ORDER } from "../utils/card-util";

export default class StraightPattern extends CardPatternType {
  constructor(next: CardPatternType) {
    super(next);
    this.cardType = "順子";
  }

  matchType(cards: Card[]): boolean {
    // 任何連續數字的五張牌（可循環銜接）；例如：3-4-5-6-7、10-J-Q-K-A、J-Q-K-A-2、K-A-2-3-4，或是 2-3-4-5-6
    if (cards.length !== 5) {
      return false;
    }

    const indices = new Set(cards.map((card) => RANK_ORDER.indexOf(card.rank)));
    if (indices.size !== 5) {
      return false;
    }

    for (let start = 0; start < RANK_ORDER.length; start++) {
      const window = new Set([0, 1, 2, 3, 4].map((offset) => (start + offset) % RANK_ORDER.length));
      if ([...indices].every((index) => window.has(index))) {
        return true;
      }
    }

    return false;
  }

  beat(hand: CardPatternType): boolean {
    // 大小比較規則：將五張牌中最大的牌作為比較基準；例如：2-3-4-5-6 > 10-J-Q-K-A
    if (hand.cardType !== this.cardType) {
      return false;
    }

    const thisHighest = this.cards.reduce(cardCompare);
    const handHighest = hand.cards.reduce(cardCompare);
    return cardCompare(thisHighest, handHighest) === thisHighest;
  }

  protected clone(cards: Card[]): CardPatternType {
    const match = new StraightPattern(this.next!);
    match.setCards(cards);
    return match;
  }
}
