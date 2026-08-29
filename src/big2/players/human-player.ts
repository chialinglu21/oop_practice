import * as fs from "node:fs";
import Card from "../card";
import { formatInvalidName, formatNamePrompt, formatPlayPrompt } from "../utils/print-util";
import Player from "./player";
import { sortedHand } from "../utils/card-util";

export default class HumanPlayer extends Player {
  setName(): void {
    let named = false;
    while (!named) {
      const answer = this.promptSync(formatNamePrompt());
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

    const answer = this.promptSync(formatPlayPrompt());
    if (answer.trim().toUpperCase() === "-1" || answer.trim().toUpperCase() === "PASS") {
      return "PASS";
    }

    return answer
      .trim()
      .split(/\s+/)
      .filter((token) => token.length > 0)
      .map((token) => Number(token))
      .filter((index) => Number.isInteger(index) && index >= 0 && index < sorted.length)
      .map((index) => sorted[index]);
  }

  private promptSync(message: string): string {
    process.stdout.write(message);
    const buffer = Buffer.alloc(1024);
    const bytesRead = fs.readSync(0, buffer, 0, buffer.length, null);
    return buffer.toString("utf8", 0, bytesRead).trim();
  }
}
