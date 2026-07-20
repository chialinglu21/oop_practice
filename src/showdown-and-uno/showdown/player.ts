import Card from "./card";

export default abstract class Player {
  #id: number;
  #name: string;
  #points = 0;
  #handCards: Card[] = [];
  #battleCard!: Card;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  protected set id(id: number) {
    if (!!id || id < 0) {
      throw Error("Player ID should be a number and > 0");
    }
    this.#id = id;
  }

  protected get id() {
    return this.#id;
  }

  protected set name(name: string) {
    if (name.length === 0) {
      throw Error("Player Name should not be empty string.");
    }
    this.#name = name;
  }
  protected get name() {
    return this.#name;
  }

  protected set points(point: number) {
    this.#points = point;
  }
  protected get points() {
    return this.#points;
  }

  protected set handCards(cards: Card[]) {
    this.#handCards = [...cards];
  }
  protected get handCards() {
    return this.#handCards;
  }

  protected set battleCard(card: Card) {
    this.#battleCard = card;
  }
  protected get battleCard() {
    return this.#battleCard;
  }

  protected addPoint() {
    this.points = this.points + 1;
  }
  protected addCard(card: Card) {
    const cards = [...this.handCards];
    cards.push(card);
    this.handCards = cards;
  }
  abstract decide(): void;
}
