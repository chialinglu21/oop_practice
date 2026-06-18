import Card from "./card";
import Deck from "./deck";
import GameRound from "./game-round";
import Player from "./player";

class Game {
  #players: Player[];
  #currentRound: number = 0;
  #gameRounds: GameRound[] = [];
  #deck: Deck;

  constructor(players: Player[]) {
    this.#players = players;
    this.#deck = new Deck(Card.generatCards());
  }

  private set currentRound(round: number) {
    if (round < this.currentRound || round > 13) {
      throw new Error("Invalid round for setting currentRound");
    }
    this.#currentRound = round;
  }
  get currentRound() {
    return this.#currentRound;
  }

  private setGameRounds(gameRound: GameRound) {
    this.#gameRounds.push(gameRound);
  }
  get gameRounds() {
    return this.#gameRounds;
  }

  private showWinner() {
    const maxPoints = Math.max(...this.#players.map((p) => p.points));
    const winners = this.#players.filter((p) => p.points === maxPoints);
    const names = winners.map((p) => p.name).join(", ");
    console.log(`Winner: ${names} with ${maxPoints} points`);
  }

  private showRoundCard() {
    const current = this.gameRounds.filter(
      (f) => f.round === this.currentRound,
    );
    const currentString = current
      .map((m) => ({
        playerName: m.player.name,
        card: current.find((f) => f.player.name === m.player.name),
      }))
      .map((m) => `${m.playerName}: ${m.card ?? "Pass"}`)
      .join("\n");
    console.log(`[Round ${this.currentRound}] ${currentString} \n`);
  }

  private async playerChooseName() {
    let existNames: string[];
    for (const player of this.#players) {
      console.log(`No ${player.order} 正在取名...`);
      existNames = this.#players.map((m) => m.name);
      const name = await player.decideName(existNames);
      player.name = name;
    }
    console.log(
      this.#players
        .map((player) => `No ${player.order}: ${player.name}`)
        .join(",") + "\n",
    );
  }

  public start() {
    console.log("=== 開始遊戲 === \n");

    // 1. P1~P4 為自己取名 (Name himself)
    console.log("請各位玩家為自己取名 \n");
    this.playerChooseName();

    // 2. 牌堆會進行洗牌 (Shuffle)
    console.log("=== 進行洗牌 === \n");
    this.#deck.shuffle();

    // 3. 抽牌階段：由 P1 開始，P1~P4 輪流從牌堆中抽牌 (Draw Card)，直到所有人都擁有手牌 (Hand) 13 張牌為止。
    console.log("=== 進行抽牌 === \n");
    while (this.#deck.cards.length === 0) {
      for (const player of this.#players) {
        player.addCard(this.#deck.drawCard());
      }
    }
    console.log("抽牌完成！ \n");

    // 遊戲依照以下 1~4 的流程進行：
    // 遊戲開始時，依序執行以下：
    // 抽完牌後，在接下來的 13 回合中，每一回合依序執行以下：
    // P1~P4 輪流 (Takes a turn) 依序執行以下：
    // 決定要不要使用 「交換手牌 (Exchange Hands)」 特權，參見需求 5。
    // 出 (Show) 一張牌（此步驟彼此皆無法知曉彼此出的牌）。
    // 顯示 P1~P4 各出的牌的內容。
    // 將 P1~P4 出的牌進行比大小決勝負，將最勝者的分數(Point)加一。
    // 13 回合後，P1~P4 皆已出完全部的牌，遊戲結束。取得最多分數的玩家為勝者，將勝者的名稱顯示出來。
  }
}
