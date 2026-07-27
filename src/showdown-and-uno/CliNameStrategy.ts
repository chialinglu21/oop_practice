import NameStrategy from "./NameStrategy";
import Cli from "./utils/Cli.util";

export default class CliNameStrategy implements NameStrategy {
  #cli = new Cli();

  createName(): string {
    let input = "";
    while (input.length === 0) {
      input = this.#cli.promptSync(`請輸入你的名字：`);
      if (input.length === 0) {
        console.log("名字不能是空白，請重新輸入。");
      }
    }
    return input;
  }
}
