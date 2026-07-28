import DeckType from "./AbstractDeck";
import PlayerType from "./AbstractPlayer";

export default interface GameStrategy {
  start(): void;
}

export abstract class AbstractGame<T> implements GameStrategy {
  #players: PlayerType<T>[] = [];
  #deck: DeckType<T>;
  #handSize: number;

  constructor(players: PlayerType<T>[], deck: DeckType<T>, handSize: number) {
    this.#players = players;
    this.#deck = deck;
    this.#handSize = handSize;
  }

  protected get players() {
    return this.#players;
  }
  protected get deck() {
    return this.#deck;
  }
  protected get handSzie() {
    return this.#handSize;
  }

  start(): void {
    // 1. 請 P1~P4 為自己取名 (Name himself)
    this.namePlayer();

    // 2. 牌堆會進行洗牌 (Shuffle)
    this.shuffleDeck();

    // 3. P1~P4 輪流從牌堆中抽牌 (Draw Card)
    this.dealCards(this.#handSize);

    // 4. 執行遊戲
    this.play();

    // 5. 顯示贏家
    this.announceWinner();
  }

  protected namePlayer() {
    console.log("=== 請玩家依序取名 ===\n");
    const existName: string[] = [];
    for (const player of this.#players) {
      player.createName(existName);
      existName.push(player.name);
      console.log(`P ${player.id}: ${player.name}`);
    }
    console.log("*** 取名完成 ***\n");
  }
  protected shuffleDeck() {
    console.log("=== 洗牌 ===\n");
    this.#deck.shuffle();
    console.log("*** 洗牌完成 ***\n");
  }
  protected dealCards(handSize: number) {
    console.log(`=== 請玩家依序抽牌，直到每人有都有 ${handSize} 張牌 ===\n`);

    for (let index = 0; index < handSize; index++) {
      for (const player of this.#players) {
        player.addCard(this.#deck.drawCard());
      }
    }

    console.log(`*** 抽牌完成***\n`);
  }

  protected abstract play(): void;
  protected abstract announceWinner(): void;
}
