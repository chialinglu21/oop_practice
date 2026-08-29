import Card from "../card";
import CardPatternType from "../card-patterns/card-pattern-type";
import { formatInvalidPattern } from "../utils/print-util";

export default abstract class Player {
  #name: string = "";
  #index: number;
  #cards: Card[] = [];
  #pattern: CardPatternType;

  constructor(index: number, pattern: CardPatternType) {
    this.index = index;
    this.#name = `Player ${index}`;
    this.#pattern = pattern;
  }

  get name() {
    return this.#name;
  }

  // constraint: length > 0, A-Za-z0-9 中文
  set name(name: string) {
    if (name.length === 0 || !/^[A-Za-z0-9\p{Script=Han}]+$/u.test(name)) {
      throw new Error("[Player] Invalid name");
    }
    this.#name = name;
  }

  get index() {
    return this.#index;
  }

  // constraint: > -1
  private set index(index) {
    if (index < 0) {
      throw new Error("[Player] Invalid index");
    }

    this.#index = index;
  }

  get cards() {
    return [...this.#cards];
  }

  play(): CardPatternType | "PASS" {
    let decision = null;
    while (decision === null) {
      const result = this.decide();

      if (result === "PASS") {
        decision = result;
      } else {
        decision = this.validateCardPattern(result);
      }

      if (decision === null) {
        console.log(formatInvalidPattern());
      }
    }
    return decision;
  }

  abstract decide(): Card[] | "PASS";
  abstract setName(): void;

  addCard(card: Card): void {
    this.#cards.push(card);
  }

  protected validateCardPattern(cards: Card[]): CardPatternType | null {
    return this.#pattern.identify(cards);
  }
}
