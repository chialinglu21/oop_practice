import Card from "./card";
import CardPatternType from "./card-pattern-type";

export default abstract class Player {
  #name: string = "";
  #index: number;
  #cards: Card[] = [];

  constructor(index: number) {
    this.#index = index;
  }

  // constraint: length > 0, A-Za-z0-9 中文
  get name() {
    return this.#name;
  }
  set name(name: string) {
    this.#name = name;
  }

  // constraint: > -1
  get index() {
    return this.#index;
  }

  get cards() {
    return [...this.#cards];
  }

  abstract play(): CardPatternType | null;
  abstract setName(): void;

  addCard(card: Card): void {
    throw new Error("Not implemented");
  }

  private validateCardPattern(cards: Card[]): CardPatternType | null {
    throw new Error("Not implemented");
  }
}
