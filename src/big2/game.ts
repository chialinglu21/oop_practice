import Card from "./card";
import CardPatternType from "./card-patterns/card-pattern-type";
import Deck from "./deck";
import Player from "./players/player";
import { OutputSink } from "./utils/output-sink";
import {
  formatGameOver,
  formatIllegalPass,
  formatInvalidPattern,
  formatPass,
  formatPlay,
  formatRoundStart,
  formatTurnAnnouncement,
} from "./utils/print-util";
import { RandomShuffler, Shuffler } from "./utils/shuffler";

export default class Game {
  #players: Player[]; // {4}
  #deck: Deck;
  #topPlay: CardPatternType | null = null;
  #topPlayer: Player | null = null;
  #round: number = 0;
  #currentPlayer: Player | null = null;
  #winner: Player | null = null;
  #output: OutputSink;
  #shuffler: Shuffler;

  constructor(
    players: Player[],
    output: OutputSink,
    deck: Deck = new Deck(),
    shuffler: Shuffler = new RandomShuffler(),
  ) {
    this.#players = players;
    this.#deck = deck;
    this.#output = output;
    this.#shuffler = shuffler;
  }

  start(): void {
    // 1.輸入每個玩家的名稱 (Name)。
    this.namePlayers();

    // 2.將牌堆洗牌，並且將 52 張牌輪流發給四位玩家直到牌堆空 (Empty) 了為止。
    this.setupGameCards();

    // 3.開始遊戲
    this.play();

    // 4.遊戲結束，宣布贏家
    this.end();
  }

  private namePlayers(): void {
    for (const player of this.#players) {
      player.setName();
    }
  }

  private setupGameCards(): void {
    this.#shuffler.shuffle(this.#deck);
    while (this.#deck.cards.length > 0) {
      for (const player of this.#players) {
        player.addCard(this.#deck.deal());
      }
    }
  }

  private play() {
    // 在第一回合中，由擁有梅花3的玩家首先出牌。此玩家必須打出一副合法且包含梅花3的牌型。打出來的牌型便成為目前的頂牌。
    this.findFirstPlayer();

    // 每一回合結束之後，檯面上的牌會被清空，意即，清空頂牌。
    // 不斷地進入下一回合，直到有任一玩家將所有的手牌打完為止，此時遊戲將立刻結束，並且宣告此玩家為遊戲的贏家 (Winner)。
    do {
      this.startNewRound();
      this.playThisRound();
    } while (this.#winner == null);
  }

  private findFirstPlayer(): void {
    const firstPlayer = this.#players.find((player) => this.startCheck(player.cards));

    if (!firstPlayer) {
      throw new Error("Internal Error - 沒有玩家持有梅花3");
    }

    this.setTopPlayer(firstPlayer);
    this.setCurrentPlayer(firstPlayer);
  }

  private startCheck(cards: Card[]) {
    return cards.some((card) => card.suit === "CLUB" && card.rank === "3");
  }

  private playThisRound() {
    if (!this.#currentPlayer) {
      throw new Error("Internal Error - 沒有設定目前玩家");
    }

    if (!this.#topPlayer) {
      throw new Error("Internal Error - 沒有設定頂牌玩家");
    }

    this.#output.write(formatTurnAnnouncement(this.#currentPlayer.name));

    do {
      const newPlay = this.#currentPlayer.play(this.#topPlay);

      // 1. Top Player 在新一輪出的第一副手牌，且不能 PASS
      if (this.#currentPlayer.index == this.#topPlayer.index && !this.#topPlay) {
        if (newPlay === "PASS") {
          this.#output.write(formatIllegalPass());
          continue;
        }

        // 第一輪的第一副牌需有梅花3
        if (this.#round === 1 && !this.startCheck(newPlay.cards)) {
          this.#output.write(formatInvalidPattern());
          continue;
        }

        this.changeTopPlay(newPlay, this.#currentPlayer);
        continue;
      }

      // 2.Current Player 出牌決鬥 Top Play
      if (this.#currentPlayer.index != this.#topPlayer.index) {
        if (newPlay === "PASS") {
          this.pass(this.#currentPlayer);
          continue;
        }

        if (!this.beat(newPlay)) {
          this.#output.write(formatInvalidPattern());
          continue;
        }

        this.winTopPlayBeat(newPlay, this.#currentPlayer);
      }
    } while ((!this.#topPlay || this.#currentPlayer?.index != this.#topPlayer.index) && !this.#winner);
  }

  private clearTopPlay(): void {
    this.#topPlay = null;
  }

  private beat(currentPlay: CardPatternType): boolean {
    if (!this.#topPlay) {
      throw new Error("Internal Error - 沒有 Top Play 無法比牌");
    }

    return currentPlay.beat(this.#topPlay);
  }

  private setTopPlayer(player: Player): void {
    this.#topPlayer = player;
  }

  private setTopPlay(handCards: CardPatternType): void {
    this.#topPlay = handCards;
  }

  private setCurrentPlayer(player: Player): void {
    this.#currentPlayer = player;
  }

  private startNewRound(): void {
    this.#round += 1;
    this.clearTopPlay();
    this.#output.write(formatRoundStart());
  }

  private nextPlayer(): void {
    // 「下一輪的玩家」為索引值 (i+1)%4 的玩家
    if (!this.#currentPlayer) {
      throw new Error("Internal Error - 沒有現任玩家，無法設定下一個玩家");
    }

    const nextIndex = (this.#currentPlayer.index + 1) % this.#players.length;
    const nextPlayer = this.#players[nextIndex];
    this.setCurrentPlayer(nextPlayer);

    // 若下一位玩家就是 Top Player，代表本回合已結束，該玩家的出牌提示會在下一回合開始時印出，這裡不重複印。
    if (!this.#topPlayer || nextPlayer.index !== this.#topPlayer.index) {
      this.#output.write(formatTurnAnnouncement(nextPlayer.name));
    }
  }

  private winTopPlayBeat(currentPlay: CardPatternType, currentPlayer: Player): void {
    this.setTopPlayer(currentPlayer);
    this.changeTopPlay(currentPlay, currentPlayer);
  }

  private pass(player: Player): void {
    this.#output.write(formatPass(player.name));
    this.nextPlayer();
  }

  private changeTopPlay(currentPlay: CardPatternType, currentPlayer: Player): void {
    this.#output.write(formatPlay(currentPlayer.name, currentPlay.cardType, currentPlay.cards));
    this.setTopPlay(currentPlay);
    currentPlayer.removeCards(currentPlay.cards);

    if (this.checkHandCardsEmpty(currentPlayer)) {
      return;
    }

    this.nextPlayer();
  }

  private checkHandCardsEmpty(player: Player): boolean {
    if (player.cards.length == 0) {
      this.setWinner(player);
      return true;
    }
    return false;
  }

  private setWinner(winner: Player) {
    this.#winner = winner;
  }

  private end(): void {
    if (!this.#winner) {
      throw new Error("Internal Error - 目前沒有贏家，遊戲還沒結束");
    }
    this.#output.write(formatGameOver(this.#winner.name));
  }
}
