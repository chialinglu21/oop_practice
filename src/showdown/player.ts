import Card from "./card";
import GameRound from "./game-round";

export default abstract class Player {
  #order?: number;
  #name?: string;
  #cards: Card[] = [];
  #points: number = 0;

  constructor(order: number, name: string) {
    this.#order = order;
    this.#name = name;
  }

  /** name setter and getter */
  protected set name(name: string) {
    if (name.trim() === "") {
      throw new Error("Name cannot be empty");
    }

    this.#name = name;
  }

  get name() {
    if (!this.#name || this.#name.trim() === "") {
      throw new Error("Name is not set");
    }
    return this.#name;
  }

  /** cards setter and getter */
  protected set cards(cards: Card[]) {
    if (cards.length === 0) {
      throw new Error("Cards cannot be empty");
    }
    this.#cards = cards;
  }
  get cards() {
    return [...this.#cards];
  }

  abstract decision(round: number): Promise<GameRound>;
  protected setName(name: string) {}
  protected exchargeHands(player: Player) {}
  protected addPoints(points: number) {}
  protected addCard(card: Card) {}
}
