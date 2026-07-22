import * as fs from "node:fs";
import Card from "./card";
import Player from "./player";

export default class HumanPlayer extends Player {
  createName(): void {
    let input = "";
    while (input.length === 0) {
      input = this.promptSync(`P${this.id} 請輸入你的名字：`);
      if (input.length === 0) {
        console.log("名字不能是空白，請重新輸入。");
      }
    }
    this.name = input;
  }
  decide(): Card {
    const handList = this.handCards.map((card, i) => `(${i + 1}) ${card.suit} ${card.rank}`).join("\n");
    console.log(`${this.name} 的手牌：\n${handList}`);

    let selected = NaN;
    while (!(selected >= 1 && selected <= this.handCards.length)) {
      const answer = this.promptSync(`請輸入要出的牌 (1~${this.handCards.length})：`);
      selected = parseInt(answer, 10);
      if (isNaN(selected) || selected < 1 || selected > this.handCards.length) {
        console.log("輸入無效，請重新輸入。");
      }
    }

    const card = this.handCards[selected - 1];
    this.handCards = this.handCards.filter((_, i) => i !== selected - 1);
    return card;
  }

  private promptSync(message: string): string {
    process.stdout.write(message);
    const buffer = Buffer.alloc(1024);
    const bytesRead = fs.readSync(0, buffer, 0, buffer.length, null);
    return buffer.toString("utf8", 0, bytesRead).trim();
  }
}
