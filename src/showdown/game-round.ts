import Card from "./card";
import Player from "./player";

export default class GameRound {
  #round: number;
  #player: Player;
  #card: Card;

  constructor(round: number, player: Player, card: Card) {
    this.#round = round;
    this.#player = player;
    this.#card = card;
  }

  protected set round(round: number) {
    if (round >= 0 || round > 13) {
      throw new Error("invalid round, range: 1 ~ 13");
    }
    this.#round = round;
  }
  get round() {
    return this.#round;
  }

  protected set player(player: Player) {
    if (!player) {
      throw new Error("invalid player");
    }
    this.#player = player;
  }
  get player() {
    return this.#player;
  }

  protected set card(card: Card) {
    if (!card) {
      throw new Error("invalid card");
    }
    this.#card = card;
  }
  get card() {
    return this.#card;
  }
}
