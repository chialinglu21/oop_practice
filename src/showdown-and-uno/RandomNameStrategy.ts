import { BasedNameStrategy } from "./NameStrategy";

const AI_NAMES = ["Alice", "Bob", "Charlie", "Diana", "Eve", "Frank", "Grace", "Hank"];
export default class RandomNameStrategy extends BasedNameStrategy {
  naming(): string {
    return AI_NAMES[Math.floor(Math.random() * AI_NAMES.length)];
  }
}
