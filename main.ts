import fsZ2 from "node:fs";
import pathZ2 from "node:path";

const textZ2 = "Goodbye, cruel world of 47 unread emails. I survived the meeting that could have been a text, but I will not survive this.";
const dirZ2 = process.env["MAKEFUN_OUTPUT_DIR"] || "/output";
fsZ2.mkdirSync(dirZ2, { recursive: true });
const outZ2 = pathZ2.join(dirZ2, "entry.txt");
fsZ2.writeFileSync(outZ2, textZ2, "utf8");
