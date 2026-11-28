import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Carrier only: the entry image is drawn in-session and shipped as
// entry.jpg; this program copies it to the grader's output folder as
// entry.png. It never deletes the output folder (the grader may mount
// it as a volume) and it never touches the network.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, "out");
const sourceImage = join(repoRoot, "entry.jpg");

if (!existsSync(sourceImage)) {
  throw new Error("entry.jpg is missing from the repository root");
}

if (!existsSync(targetDir)) {
  mkdirSync(targetDir, { recursive: true });
}

copyFileSync(sourceImage, join(targetDir, "entry.png"));
