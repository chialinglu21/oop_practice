export default interface DeckType<T> {
  shuffle(): void;
  drawCard(): T;
  mergeCards(cards: T[]): void;
  clearDeck(keepCard: T): void;
}

export abstract class AbstractDeck<T> implements DeckType<T> {
  #cards: T[];

  constructor() {
    this.#cards = this.generateCards();
  }

  protected get cards(){return this.#cards}
  protected abstract generateCards(): T[];

  shuffle() {
    for (let i = this.#cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.#cards[i], this.#cards[j]] = [this.#cards[j], this.#cards[i]];
    }
  }

  drawCard() {
    const card = this.#cards.pop();
    if (!card) {
      throw Error("No card to draw!");
    }
    return card;
  }

  mergeCards(cards: T[]) {
    this.#cards.concat([...cards]);
  }

  clearDeck(keepCard: T) {
    this.#cards = [keepCard];
  }
}
