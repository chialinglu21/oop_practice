import { readFileSync } from "node:fs";
import big2 from "./big2";

const input = readFileSync(0, "utf8");
process.stdout.write(big2(input));
