import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import GameRound from "./game-round";
import Player from "./player";

export default class Human extends Player {
  constructor(order: number, name: string) {
    super(order, name);
  }

  async decision(round: number): Promise<GameRound> {
    const rl = readline.createInterface({ input, output });

    const handCardList = this.cards
      .map((card, i) => `(${i + 1}) ${card.rank.name} of ${card.suit.name}`)
      .join("\n");
    console.log(`\n[Round ${round}] 你手上有的牌：\n ${handCardList}`);

    let selected: number;
    while (true) {
      const answer = await rl.question(
        `請輸入你要出的牌 (1 ~ ${handCardList.length})`,
      );
      selected = parseInt(answer, 10);
      if (
        !isNaN(selected) &&
        selected >= 1 &&
        selected <= handCardList.length
      ) {
        break;
      }

      console.log("輸入無效，請重新輸入。\n");
    }

    rl.close();
    console.log(`${this.name} 蓋牌完成！`);
    return new GameRound(round, this, this.cards[selected - 1]);
  }
}
