import Card from "../card";
import CardPatternType from "../card-patterns/card-pattern-type";
import { formatInvalidName } from "../utils/print-util";
import { sortedHand } from "../utils/card-util";
import { LineSource } from "../utils/line-source";
import Player from "./player";

export default class HumanPlayer extends Player {
  #input: LineSource;

  constructor(index: number, pattern: CardPatternType, input: LineSource) {
    super(index, pattern);
    this.#input = input;
  }

  setName(): void {
    let named = false;
    while (!named) {
      const answer = this.#input.nextLine();
      try {
        this.name = answer;
        named = true;
      } catch {
        console.log(formatInvalidName());
      }
    }
  }

  decide(): Card[] | "PASS" {
    const sorted = sortedHand(this.cards);
    const answer = this.#input.nextLine().trim();

    if (answer.toUpperCase() === "-1" || answer.toUpperCase() === "PASS") {
      return "PASS";
    }

    const indices = answer
      .split(/\s+/)
      .filter((token) => token.length > 0)
      .map((token) => Number(token))
      .filter((index) => Number.isInteger(index) && index >= 0 && index < sorted.length);

    return [...new Set(indices)].sort((a, b) => a - b).map((index) => sorted[index]);
  }
}
