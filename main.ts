// Writes the competition entry to the required output file.
const fs = process.getBuiltinModule("node:fs") as typeof import("node:fs");
const path = process.getBuiltinModule("node:path") as typeof import("node:path");

const MAX_LENGTH: number = 160;
const ENTRY: string = "3 PM, your empty desk mug speaking: you refilled the boss's mug and watered the fern; one splash of coffee and your 9 AM meeting notes stay between us.";

const entryLength: number = [...ENTRY].length;

if (entryLength === 0) {
  throw new Error("Entry must not be empty");
}

if (entryLength > MAX_LENGTH) {
  throw new Error(`Entry must be at most ${MAX_LENGTH} characters`);
}

const outputPath: string =
  process.platform === "win32" ? "C:\\output\\entry.txt" : "/output/entry.txt";

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, ENTRY, "utf8");
