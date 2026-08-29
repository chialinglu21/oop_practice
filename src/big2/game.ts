import Card from "./card";
import CardPatternType from "./card-patterns/card-pattern-type";
import Deck from "./deck";
import Player from "./players/player";
import { sortedHand } from "./utils/card-util";
import {
  formatGameOver,
  formatHandTable,
  formatIllegalPass,
  formatInvalidPattern,
  formatPass,
  formatPlay,
  formatRoundStart,
  formatTurnAnnouncement,
} from "./utils/print-util";

export default class Game {
  #players: Player[]; // {4}
  #deck: Deck = new Deck();
  #topPlay: CardPatternType | null;
  #topPlayer: Player | null = null;
  #round: number = 0;
  #currentPlayer: Player | null = null;
  #winner: Player | null = null;

  constructor(players: Player[]) {
    this.#players = players;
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
    this.#deck.shuffle();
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
      this.playThisRound();
      this.startNewRound();
    } while (this.#winner == null);
  }

  private findFirstPlayer(): void {
    const firstPlayer = this.#players.find((player) => this.startCheck(player.cards));

    if (!firstPlayer) {
      throw new Error("Internal Error - 沒有玩家持有梅花3");
    }

    this.setTopPlayer(firstPlayer);
    this.setCurrentPlayer(firstPlayer);

    // let firstPlay: CardPatternType | null = null;
    // while (firstPlay === null) {
    //   const play = firstPlayer.play();
    //   if (play === "PASS") {
    //     console.log(formatIllegalPass());
    //     continue;
    //   }
    //
    //   if (!this.startCheck(play.cards)) {
    //     console.log(formatInvalidPattern());
    //     continue;
    //   }
    //
    //   firstPlay = play;
    // }
    // this.winTopPlayBeat(firstPlay, firstPlayer);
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

    this.showCurrentPlayerHandCards(this.#currentPlayer.cards);

    do {
      let newPlay: CardPatternType | "PASS";
      newPlay = this.#currentPlayer.play();

      // 1. Top Player 在新一輪出的第一副手牌，且不能 PASS
      if (this.#currentPlayer.index == this.#topPlayer.index && !this.#topPlay) {
        if (newPlay === "PASS") {
          console.log(formatIllegalPass());
          continue;
        }

        // 第一輪的第一副牌需有梅花3
        if (this.#round === 0 && !this.startCheck(newPlay.cards)) {
          console.log(formatInvalidPattern());
          continue;
        }

        this.changeTopPlay(newPlay, this.#currentPlayer);
      }

      // 2.Current Player 出牌決鬥 Top Play
      if (this.#currentPlayer.index != this.#topPlayer.index) {
        if (newPlay === "PASS") {
          this.pass(this.#currentPlayer);
          continue;
        }

        if (!this.beat(newPlay)) {
          console.log(formatInvalidPattern());
          continue;
        }

        this.winTopPlayBeat(newPlay, this.#currentPlayer);
      }
    } while (this.#currentPlayer?.index != this.#topPlayer.index && !this.#winner);
  }

  private showCurrentPlayerHandCards(cards: Card[]) {
    const sorted = sortedHand(cards);
    console.log(formatHandTable(sorted));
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
    console.log(formatRoundStart());
  }

  private nextPlayer(): void {
    // 「下一輪的玩家」為索引值 (i+1)%4 的玩家
    if (!this.#currentPlayer) {
      throw new Error("Internal Error - 沒有現任玩家，無法設定下一個玩家");
    }

    const nextIndex = (this.#currentPlayer.index + 1) % 4;
    const nextPlayer = this.#players[nextIndex];
    this.setCurrentPlayer(nextPlayer);
    console.log(formatTurnAnnouncement(nextPlayer.name));
  }

  private winTopPlayBeat(currentPlay: CardPatternType, currentPlayer: Player): void {
    this.setTopPlayer(currentPlayer);
    this.changeTopPlay(currentPlay, currentPlayer);
  }

  private pass(player: Player): void {
    console.log(formatPass(player.name));
    this.nextPlayer();
  }

  private changeTopPlay(currentPlay: CardPatternType, currentPlayer: Player): void {
    console.log(formatPlay(currentPlayer.name, currentPlay.cardType, currentPlay.cards));
    this.setTopPlay(currentPlay);
    this.checkHandCardsEmpty(currentPlayer);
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
    console.log(formatGameOver(this.#winner.name));
  }
}
