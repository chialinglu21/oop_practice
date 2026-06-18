import Card from "./card";

export default class Deck {
  #cards: Card[];

  constructor(cards: Card[]) {
    this.#cards = cards;
  }

  private set cards(cards: Card[]) {
    this.#cards = cards;
  }

  get cards() {
    return this.#cards;
  }

  shuffle() {
    if (this.cards.length === 0) {
      throw new Error("牌堆裡沒有牌！！");
    }

    for (let i = this.#cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.#cards[i], this.#cards[j]] = [this.#cards[j], this.#cards[i]];
    }
    console.log("洗牌完成！！ \n");
  }

  drawCard(): Card {
    const random = Math.floor(Math.random() * this.cards.length);
    const drawCard = this.cards[random];
    this.cards = this.cards.filter((card) => card.no !== drawCard.no);
    return drawCard;
  }
}
