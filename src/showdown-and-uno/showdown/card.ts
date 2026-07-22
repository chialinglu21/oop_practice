export type Suit = "CLUB" | "DIAMOND" | "HEART" | "SPADE";

export type Rank =
  "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K" | "A";

export default class Card {
  #rank: Rank;
  #suit: Suit;

  constructor(rank: Rank, suit: Suit) {
    this.#rank = rank;
    this.#suit = suit;
  }

  get rank() {
    return this.#rank;
  }
  get suit() {
    return this.#suit;
  }
}
