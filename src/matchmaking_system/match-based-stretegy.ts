import Individual from "./individual";

export default interface MatchStrategy {
  match(target: Individual, candidates: Individual[]): Individual;
}

export abstract class MatchBasedStrategy implements MatchStrategy {
  match(target: Individual, candidates: Individual[]): Individual {
    throw new Error("Method not implemented.");
  }
}
