import Card from "../card";
import CardPatternType from "../card-patterns/card-pattern-type";
import { formatInvalidName } from "../utils/print-util";
import { sortedHand } from "../utils/card-util";
import Player from "./player";
import { InputSource } from "../utils/input-source";
import { OutputSink } from "../utils/output-sink";

export default class HumanPlayer extends Player {
  #input: InputSource;

  constructor(index: number, pattern: CardPatternType, input: InputSource, output: OutputSink) {
    super(index, pattern, output);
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
        this.output.write(formatInvalidName());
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
