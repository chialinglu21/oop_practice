import Card from "./card";
import { RANK_ORDER, SUIT_ORDER } from "./utils/card-util";

export default class Deck {
  #cards: Card[] = [];

  constructor(cards?: Card[]) {
    if (cards) {
      this.#cards = [...cards];
      return;
    }

    for (const suit of SUIT_ORDER) {
      for (const rank of RANK_ORDER) {
        this.#cards.push(new Card(suit, rank));
      }
    }
  }

  get cards() {
    return [...this.#cards];
  }

  deal(): Card {
    const card = this.#cards.pop();
    if (!card) {
      throw new Error("牌堆裡沒有牌！！");
    }
    return card;
  }

  shuffle(): void {
    for (let i = this.#cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.#cards[i], this.#cards[j]] = [this.#cards[j], this.#cards[i]];
    }
  }
}
