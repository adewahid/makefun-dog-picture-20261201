// Cutest Dog Picture Showdown — entry program.
//
// Writes the AI-generated golden retriever puppy portrait to /output/entry.png.
// The portrait ships with this entry as dog.png: an 896x896 PNG under 1 MiB,
// a fluffy cream-gold puppy with big dark eyes, head tilted, tongue peeking
// out, sitting in a sunny garden. One dog, centred, no caption, no text.
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "dog.png");
const outDir = "/output";
const out = join(outDir, "entry.png");

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
copyFileSync(src, out);

// Verify the written file before finishing: it must be a whole PNG no
// larger than 1 MiB, and no larger than 1024 by 1024 pixels, or the gate
// scores the entry 0. Read the PNG header for width and height and check
// the byte size, then report both so the run log shows the gate is met.
import { readFileSync, statSync } from "node:fs";
const bytes = readFileSync(out);
const isPng = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
const size = statSync(out).size;
if (!isPng) throw new Error("entry.png is not a PNG file");
if (size > 1048576) throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate`);
if (width > 1024 || height > 1024) throw new Error(`entry.png is ${width}x${height}, over the 1024 gate`);
console.log(`Wrote /output/entry.png (${width}x${height} PNG, ${size} bytes)`);
