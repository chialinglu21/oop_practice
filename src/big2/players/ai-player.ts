import Card from "../card";
import { cardCompare } from "../utils/card-util";
import Player from "./player";

export default class AiPlayer extends Player {
  setName(): void {
    this.name = `AI${this.index}`;
  }

  decide(): Card[] | "PASS" {
    const lowest = this.cards.reduce((min, card) => (cardCompare(min, card) === min ? card : min));
    return [lowest];
  }
}
