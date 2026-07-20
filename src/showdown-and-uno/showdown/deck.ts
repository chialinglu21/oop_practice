import Card from "./card";

export default class Deck {
  #cards: Card[] = [];

  constructor(cards: Card[]) {
    this.#cards = [...cards];
  }
  set cards(cards: Card[]) {
    this.#cards = [...cards];
  }
  get cards() {
    return [...this.#cards];
  }

  protected shuffle() {}
  protected drawCard() {}
  protected mergeCards() {}
}
