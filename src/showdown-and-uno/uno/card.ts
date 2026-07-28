export type Color = "BLUE" | "RED" | "YELLOW" | "GREEN";

export type Symbol = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export default class Card {
  #color: Color;
  #symbol: Symbol;

  constructor(color: Color, symbol: Symbol) {
    this.#color = color;
    this.#symbol = symbol ;
  }

  get color() {
    return this.#color;
  }
  get symbol() {
    return this.#symbol;
  }
}
