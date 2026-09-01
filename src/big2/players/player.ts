import Card from "../card";
import CardPatternType from "../card-patterns/card-pattern-type";
import { sortedHand } from "../utils/card-util";
import { OutputSink } from "../utils/output-sink";
import { formatHandTable, formatInvalidPattern } from "../utils/print-util";

export default abstract class Player {
  #name: string = "";
  #index: number;
  #cards: Card[] = [];
  #pattern: CardPatternType;
  #output: OutputSink;

  constructor(index: number, pattern: CardPatternType, output: OutputSink) {
    this.index = index;
    this.#name = `Player ${index}`;
    this.#pattern = pattern;
    this.#output = output;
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

  protected get output(){
    return this.#output;
  }

  play(topPlay: CardPatternType | null): CardPatternType | "PASS" {
    let decision: CardPatternType | "PASS" | null = null;
    while (decision === null) {
      this.#output.write(formatHandTable(sortedHand(this.cards)));

      const result = this.decide(topPlay);

      if (result === "PASS") {
        decision = result;
      } else {
        decision = this.validateCardPattern(result);
      }

      if (decision === null) {
        this.#output.write(formatInvalidPattern());
      }
    }
    return decision;
  }

  abstract decide(topPlay: CardPatternType | null): Card[] | "PASS";
  abstract setName(): void;

  addCard(card: Card): void {
    this.#cards.push(card);
  }

  removeCards(cards: Card[]): void {
    for (const card of cards) {
      const index = this.#cards.indexOf(card);
      if (index === -1) {
        throw new Error("[Player] Card not in hand");
      }
      this.#cards.splice(index, 1);
    }
  }

  protected validateCardPattern(cards: Card[]): CardPatternType | null {
    return this.#pattern.identify(cards);
  }
}
