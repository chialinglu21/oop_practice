import Card, { Rank } from "../card";
import CardPatternType from "./card-pattern-type";
import { RANK_ORDER } from "../utils/card-util";

export default class FullHousePattern extends CardPatternType {
  constructor(next: CardPatternType | null) {
    super(next);
    this.cardType = "葫蘆";
  }

  matchType(cards: Card[]): boolean {
    // 五張牌，其中以兩部分構成——三張數字相同的牌，和兩張數字相同的牌；例如： 3-3-3-2-2、A-A-A-7-7
    if (cards.length !== 5) {
      return false;
    }

    const sortedCounts = [...this.groupByRank(cards).values()].sort();
    return sortedCounts.length === 2 && sortedCounts[0] === 2 && sortedCounts[1] === 3;
  }

  beat(hand: CardPatternType): boolean {
    // 大小比較規則：以三張數字相同的牌中，數字最大的牌作為比較基準；例如：A-A-A-3-3 > 5-5-5-2-2
    if (hand.cardType !== this.cardType) {
      return false;
    }

    return RANK_ORDER.indexOf(this.tripleRank(this.cards)) > RANK_ORDER.indexOf(this.tripleRank(hand.cards));
  }

  protected clone(cards: Card[]): CardPatternType {
    const match = new FullHousePattern(this.next);
    match.setCards(cards);
    return match;
  }

  private groupByRank(cards: Card[]): Map<Rank, number> {
    const counts = new Map<Rank, number>();
    for (const card of cards) {
      counts.set(card.rank, (counts.get(card.rank) ?? 0) + 1);
    }

    return counts;
  }

  private tripleRank(cards: Card[]): Rank {
    const triple = [...this.groupByRank(cards).entries()].find(([, count]) => count === 3);
    if (triple === undefined) {
      throw new Error("[FullHousePattern] No triple found");
    }

    return triple[0];
  }
}
