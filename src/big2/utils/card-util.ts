import Card, { Rank, Suit } from "../card";
import { SUIT_LABEL } from "./print-util";

export const RANK_ORDER: Rank[] = ["3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A", "2"];
export const SUIT_ORDER: Suit[] = ["CLUB", "DIAMOND", "HEART", "SPADE"];

const SUIT_BY_LABEL: Record<string, Suit> = Object.fromEntries(
  Object.entries(SUIT_LABEL).map(([suit, label]) => [label, suit as Suit])
);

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

export function parseCard(token: string): Card {
  const match = /^([A-Z])\[(.+)\]$/.exec(token.trim());
  const suit = match ? SUIT_BY_LABEL[match[1]] : undefined;
  const rank = match ? (match[2] as Rank) : undefined;

  if (!suit || !rank || !RANK_ORDER.includes(rank)) {
    throw new Error(`[card-util] Invalid card token: ${token}`);
  }

  return new Card(suit, rank);
}

export function parseCards(line: string): Card[] {
  return line
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0)
    .map(parseCard);
}
