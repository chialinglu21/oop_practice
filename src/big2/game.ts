import Card from "./card";
import Deck from "./deck";
import Player from "./player";

export default class Game {
  #players: Player[]; // {4}
  #deck: Deck = new Deck();
  #topPlay: Card[] = [];
  #topPlayer: Player | null = null;
  #round: number = 0;
  #currentPlayer: Player | null = null;
  #winner: Player | null = null;

  constructor(players: Player[]) {
    this.#players = players;
  }

  start(): void {
    throw new Error("Not implemented");
  }

  private namePlayers(): void {
    throw new Error("Not implemented");
  }

  private setupGameCards(): void {
    throw new Error("Not implemented");
  }

  private findFirstPlayer(): Player {
    throw new Error("Not implemented");
  }

  private clearTopPlay(): void {
    throw new Error("Not implemented");
  }

  private beat(cards: Card[]): boolean {
    throw new Error("Not implemented");
  }

  private setTopPlayer(player: Player): void {
    throw new Error("Not implemented");
  }

  private setTopPlayCards(cards: Card[]): void {
    throw new Error("Not implemented");
  }

  private setCurrentPlayer(player: Player): void {
    throw new Error("Not implemented");
  }

  private startNewRound(): void {
    throw new Error("Not implemented");
  }

  private nextPlayer(): void {
    throw new Error("Not implemented");
  }

  private winTopPlayBeat(cards: Card): void {
    throw new Error("Not implemented");
  }

  private pass(): void {
    throw new Error("Not implemented");
  }

  private checkHandCardsEmpty(): boolean {
    throw new Error("Not implemented");
  }

  private end(): void {
    throw new Error("Not implemented");
  }
}
