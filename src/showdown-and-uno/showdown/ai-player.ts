import RandomNameStrategy from "../RandomNameStrategy";
import Card from "./card";
import Player from "./player";

export default class AiPlayer extends Player {
  #nameStrategy = new RandomNameStrategy();

  createName(exist: string[]): void {
    this.name = this.#nameStrategy.createName(exist);
  }
  decide(): Card {
    const index = Math.floor(Math.random() * this.cards.length);
    const card = this.cards[index];
    this.cards = this.cards.filter((_, i) => i !== index);
    return card;
  }
}
