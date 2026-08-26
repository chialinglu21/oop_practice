export type Suit = "CLUB" | "DIAMOND" | "HEART" | "SPADE";

export type Rank = "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K" | "A" | "2";

export default class Card {
  #suit: Suit;
  #rank: Rank;

  constructor(suit: Suit, rank: Rank) {
    this.#suit = suit;
    this.#rank = rank;
  }

  get suit() {
    return this.#suit;
  }
  get rank() {
    return this.#rank;
  }
}
