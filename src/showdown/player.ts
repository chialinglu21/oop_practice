import Card from "./card";
import GameRound from "./game-round";

export default abstract class Player {
  #order: number;
  #name: string;
  #cards: Card[] = [];
  #points: number = 0;
  #exchangeRound: number = 0;
  #exchangePlayer: Player | null = null;

  constructor(order: number, name: string) {
    this.#order = order;
    this.#name = name;
  }

  get order() {
    return this.#order;
  }

  /** name setter and getter */
  set name(name: string) {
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
  set cards(cards: Card[]) {
    this.#cards = cards;
  }
  get cards() {
    return [...this.#cards];
  }

  /** points setter and getter */
  get points() {
    return this.#points;
  }

  /** exchangeRound setter and getter */
  protected set exchangeRound(round: number) {
    if (round <= 0 || round > 13) {
      throw new Error("invalid round, range: 1 ~ 13");
    }
    this.#exchangeRound = round;
  }
  get exchangeRound() {
    return this.#exchangeRound;
  }

  /** exchangePlayer setter and getter */
  protected set exchangePlayer(Player: Player) {
    this.#exchangePlayer = Player;
  }
  get exchangePlayer() {
    if (this.#exchangePlayer === null) {
      throw new Error("there is no exchanged player recoard");
    }
    return this.#exchangePlayer;
  }

  abstract decideName(existNames: string[]): Promise<string>;
  abstract decision(round: number): Promise<GameRound>;
  abstract decideExchange(round: number, players: Player[]): Promise<void>;

  protected exchargeHands(player: Player) {
    const cards = this.cards;
    this.cards = player.cards;
    player.cards = cards;
  }
  addPoint() {
    this.#points += 1;
  }
  addCard(card: Card) {
    const cards = [...this.cards];
    cards.push(card);
    this.cards = cards;
    // this.cards.push(card);
  }

  protected setExchange(round: number, player: Player) {
    this.exchangeRound = round;
    this.exchangePlayer = player;
  }
  protected isExchanged = () => this.#exchangeRound > 0;
  protected needExchangeBack = (round: number) =>
    this.#exchangeRound > 0 &&
    round > this.#exchangeRound &&
    round - this.#exchangeRound === 3;
}
