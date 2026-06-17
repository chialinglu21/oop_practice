import Deck from "./deck";
import GameRound from "./game-round";
import Player from "./player";

class Game {
  #players: Player[];
  #currentRound: number = 0;
  #gameRounds: GameRound[] = [];

  constructor(players: Player[]) {
    this.#players = players;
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

  private showWinner() {}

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

  public start() {}
}
