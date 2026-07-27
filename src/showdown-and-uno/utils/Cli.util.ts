import * as fs from "node:fs";

export default class Cli {
  promptSync(message: string): string {
    process.stdout.write(message);
    const buffer = Buffer.alloc(1024);
    const bytesRead = fs.readSync(0, buffer, 0, buffer.length, null);
    return buffer.toString("utf8", 0, bytesRead).trim();
  }
}
