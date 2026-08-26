import Card from "./card";

export default abstract class CardPatternType {
  #cardType: string;
  #next: CardPatternType | null = null;

  constructor(cardType: string) {
    this.#cardType = cardType;
  }

  get cardType() {
    return this.#cardType;
  }

  get next() {
    return this.#next;
  }
  set next(next: CardPatternType | null) {
    this.#next = next;
  }

  abstract identify(cards: Card[]): boolean;
  abstract beat(cards: CardPatternType): boolean;

  protected cardCompare(a: Card, b: Card): Card {
    throw new Error("Not implemented");
  }
}
