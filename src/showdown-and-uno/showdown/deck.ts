import Card, { Rank, Suit } from "./card";

const SUITS: Suit[] = ["CLUB", "DIAMOND", "HEART", "SPADE"];
const RANKS: Rank[] = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

export default class Deck {
  #cards: Card[] = [];

  constructor() {
    this.#cards = this.generateCards();
  }
  set cards(cards: Card[]) {
    this.#cards = [...cards];
  }
  get cards() {
    return [...this.#cards];
  }

  shuffle() {
    for (let i = this.#cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.#cards[i], this.#cards[j]] = [this.#cards[j], this.#cards[i]];
    }
  }
  drawCard(): Card  {
    const card =this.#cards.pop(); 
    if(!card){
      throw Error('No card to draw!');
    }
    return card;
  }
  private generateCards(): Card[] {
    const cards: Card[] = [];
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        cards.push(new Card(rank, suit));
      }
    }
    return cards;
  }
}
