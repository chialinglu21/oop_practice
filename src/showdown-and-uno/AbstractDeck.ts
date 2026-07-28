export default interface DeckType<T> {
  get cards(): T[];
  shuffle(): void;
  drawCard(): T;
  addCard(card: T): void;
  mergeCards(cards: T[]): void;
  clearDeck(keepCard: T): T[];
}

export abstract class AbstractDeck<T> implements DeckType<T> {
  #cards: T[];

  constructor() {
    this.#cards = this.generateCards();
  }

  get cards() {
    return [...this.#cards];
  }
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

  addCard(card: T): void {
    this.#cards.push(card);
  }

  mergeCards(cards: T[]) {
    this.#cards = this.#cards.concat([...cards]);
  }

  clearDeck(keepCard: T) {
    const mergeCards = this.#cards.filter(f=> f!== keepCard);
    this.#cards = [keepCard];
    return mergeCards;
  }
}
