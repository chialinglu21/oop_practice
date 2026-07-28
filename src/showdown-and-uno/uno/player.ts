import { AbstractPlayer } from "../AbstractPlayer";
import Card from "./card";

export default abstract class Player extends AbstractPlayer<Card> {
  constructor(id: number, name: string) {
    super(id, name);
  }

  abstract decide(): Card | null;
  abstract createName(exist: string[]): void;
}
