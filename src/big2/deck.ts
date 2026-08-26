import Card from "./card";

export default class Deck {
  #cards: Card[] = [];

  get cards() {
    return [...this.#cards];
  }

  deal(): Card {
    throw new Error("Not implemented");
  }

  shuffle(): void {
    throw new Error("Not implemented");
  }
}
