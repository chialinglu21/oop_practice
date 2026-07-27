import { AbstractDeck } from "../AbstractDeck";
import Card, { Rank, Suit } from "./card";

const SUITS: Suit[] = ["CLUB", "DIAMOND", "HEART", "SPADE"];
const RANKS: Rank[] = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

export default class Deck extends AbstractDeck<Card> {

  constructor() {
    super();
  }
  generateCards(): Card[] {
    const cards: Card[] = [];
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        cards.push(new Card(rank, suit));
      }
    }
    return cards;
  }
}
