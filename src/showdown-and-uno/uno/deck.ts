import { AbstractDeck } from "../AbstractDeck";
import Card, { Color, Symbol } from "./card";

const COLORS: Color[] = ["BLUE", "RED", "YELLOW", "GREEN"];
const SYMBOL: Symbol[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export default class Deck extends AbstractDeck<Card> {
  constructor() {
    super();
  }
  generateCards(): Card[] {
    const cards: Card[] = [];
    for (const color of COLORS) {
      for (const symbol of SYMBOL) {
        cards.push(new Card(color, symbol));
      }
    }
    return cards;
  }
}
