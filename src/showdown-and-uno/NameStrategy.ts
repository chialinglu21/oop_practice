export default interface NameStrategy {
  createName(exist: string[]): string;
}

export abstract class BasedNameStrategy implements NameStrategy {
  createName(exist: string[]): string {
    let name;
    while (name === undefined || exist.includes(name)) {
      name = this.naming();
    }
    return name;
  }

  protected abstract naming(): string;
}
