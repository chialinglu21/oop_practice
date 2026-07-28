import Card from "./card";
import Player from "./player";
import CliNameStrategy from "../CliNameStrategy";
import Cli from "../utils/Cli.util";

export default class HumanPlayer extends Player {
  #nameStrategy = new CliNameStrategy();
  #cli = new Cli();

  createName(exist: string[]): void {
    this.name = this.#nameStrategy.createName(exist);
  }

  decide(): Card | null {
    const handList = this.cards.map((card, i) => `(${i + 1}) ${card.color} ${card.symbol}`).join("\n");
    console.log(`${this.name} 的手牌：\n${handList}`);

    let selected = NaN;
    while (!(selected === 0 || (selected >= 1 && selected <= this.cards.length))) {
      const answer = this.#cli.promptSync(`請輸入要出的牌 (0:抽牌 or 1~${this.cards.length})：`);
      selected = parseInt(answer, 10);
      if (isNaN(selected) || selected < 0 || selected > this.cards.length) {
        console.log("輸入無效，請重新輸入。");
      }
    }

    if (selected === 0) {
      return null;
    }

    const card = this.cards[selected - 1];
    this.cards = this.cards.filter((_, i) => i !== selected - 1);
    return card;
  }
}
