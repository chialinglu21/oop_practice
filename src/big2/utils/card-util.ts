import Card, { Rank, Suit } from "../card";

export const RANK_ORDER: Rank[] = ["3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A", "2"];
const SUIT_ORDER: Suit[] = ["CLUB", "DIAMOND", "HEART", "SPADE"];

export function cardCompare(a: Card, b: Card): Card {
  const rankDiff = RANK_ORDER.indexOf(a.rank) - RANK_ORDER.indexOf(b.rank);
  if (rankDiff !== 0) {
    return rankDiff > 0 ? a : b;
  }

  const suitDiff = SUIT_ORDER.indexOf(a.suit) - SUIT_ORDER.indexOf(b.suit);
  return suitDiff > 0 ? a : b;
}

export function sortedHand(cards: Card[]): Card[] {
  return [...cards].sort((a, b) => (cardCompare(a, b) === a ? 1 : -1));
}
