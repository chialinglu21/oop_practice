export default interface PlayerType<T> {
  set name(name: string);
  get name(): string;
  get id(): number;
  decide(): T | null;
  createName(exist: string[]): void;
  addCard(card: T): void;
  remainingCardsAmount(): number;
}

export abstract class AbstractPlayer<T> implements PlayerType<T> {
  #id: number;
  #name = "";
  #cards: T[] = [];

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  private set id(id: number) {
    if (id < 0 || Number.isNaN(id)) {
      throw Error("Invalid Player's id");
    }

    this.#id = id;
  }
  get id() {
    return this.#id;
  }

  set name(name: string) {
    if (name.length === 0) {
      throw new Error("Player's name should not be empty");
    }
    this.#name = name;
  }

  get name(): string {
    return this.#name;
  }

  abstract createName(exist: string[]): void;
  abstract decide(): T | null;

  addCard(card: T): void {
    this.#cards.push(card);
  }

  remainingCardsAmount(): number {
    return this.#cards.length;
  }

  protected set cards(cards: T[]) {
    this.#cards = [...cards];
  }
  protected get cards() {
    return [...this.#cards];
  }
}
