import Card from "./card";
import Deck from "./deck";
import GameRound from "./game-round";
import Player from "./player";

export default class Game {
  #players: Player[];
  #currentRound: number = 0;
  #gameRounds: GameRound[] = [];
  #deck: Deck;

  constructor(players: Player[]) {
    this.#players = players;
    this.#deck = new Deck(Card.generatCards());
  }

  get players() {
    return [...this.#players];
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

  private fightCard(round: number) {
    const current = this.gameRounds.filter((f) => f.round === round);
    const played = current.filter((gr) => gr.card !== null);
    if (played.length === 0) return;

    const winner = played.reduce((best, curr) => {
      const b = best.card!;
      const c = curr.card!;
      if (c.rank.weight > b.rank.weight) return curr;
      if (c.rank.weight === b.rank.weight && c.suit.weight > b.suit.weight)
        return curr;
      return best;
    });

    winner.player.addPoint();
    console.log(
      `${winner.player.name} 以 ${winner.card!.rank.name} of ${winner.card!.suit.name} 贏得第 ${round} 回合\n`,
    );
  }

  private showWinner() {
    const maxPoints = Math.max(...this.players.map((p) => p.points));
    const winners = this.players.filter((p) => p.points === maxPoints);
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
        card: current.find((f) => f.player.name === m.player.name)?.card,
      }))
      .map(
        (m) =>
          `${m.playerName}: ${m.card ? m.card.rank.name + " of " + m.card.suit.name : "Pass"}`,
      )
      .join("\n");
    console.log(`\n[Round ${this.currentRound}] \n${currentString} \n`);
  }

  private async playerChooseName() {
    let existNames: string[];
    for (const player of this.players) {
      console.log(`No ${player.order} 正在取名...`);
      existNames = this.players.map((m) => m.name);
      const name = await player.decideName(existNames);
      player.name = name;
    }
    console.log(
      this.players
        .map((player) => `No ${player.order}: ${player.name}`)
        .join(",") + "\n",
    );
  }

  public async start() {
    console.log("=== 開始遊戲 === \n");

    // 1. P1~P4 為自己取名 (Name himself)
    console.log("請各位玩家為自己取名 \n");
    await this.playerChooseName();

    // 2. 牌堆會進行洗牌 (Shuffle)
    console.log("=== 進行洗牌 === \n");
    this.#deck.shuffle();

    // 3. 抽牌階段：由 P1 開始，P1~P4 輪流從牌堆中抽牌 (Draw Card)，直到所有人都擁有手牌 (Hand) 13 張牌為止。
    console.log("=== 進行抽牌 === \n");
    while (this.#deck.cards.length !== 0) {
      for (const player of this.players) {
        player.addCard(this.#deck.drawCard());
      }
    }
    console.log("抽牌完成！ \n");

    // 4. 遊戲開始 1 ~ 13 回合
    // 抽完牌後，在接下來的 13 回合中，每一回合依序執行以下：
    // P1~P4 輪流 (Takes a turn) 依序執行以下：
    // 出 (Show) 一張牌（此步驟彼此皆無法知曉彼此出的牌）。
    // 顯示 P1~P4 各出的牌的內容。
    // 將 P1~P4 出的牌進行比大小決勝負，將最勝者的分數(Point)加一。
    for (let i = 1; i <= 13; i++) {
      console.log(`第 ${i} 回合 -> `);
      this.currentRound = i;
      const sortedPlayers = this.players.sort((a, b) => a.order - b.order);
      // 決定要不要使用 「交換手牌 (Exchange Hands)」 特權，參見需求 5。
      for (const player of sortedPlayers) {
        await player.decideExchange(this.currentRound, this.players);
      }
      for (const player of sortedPlayers) {
        this.setGameRounds(await player.decision(this.currentRound));
      }
      this.showRoundCard();
      this.fightCard(this.currentRound);
    }

    // 5. 13 回合後，P1~P4 皆已出完全部的牌，遊戲結束。取得最多分數的玩家為勝者，將勝者的名稱顯示出來。
    this.showWinner();
    console.log("=== 遊戲結束 === \n");
  }
}
