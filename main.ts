import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function publishRecipe() {
  let recipeBytes;
  try {
    recipeBytes = readFileSync(join(import.meta.dirname, "recipe.txt"));
  } catch (error) {
    if (error.code === "ENOENT") {
      process.stderr.write("recipe.txt not found next to main.ts.\n");
      process.exitCode = 1;
      return;
    }
    throw error;
  }
  let recipe;
  try {
    recipe = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(recipeBytes);
  } catch {
    throw new Error("recipe.txt contains invalid UTF-8.");
  }

  if (recipe.trim().length === 0) {
    throw new Error("recipe.txt must contain nonblank text.");
  }
  if (/[\r\n\v\f\u001c-\u001e\u0085\u2028\u2029]/u.test(recipe)) {
    throw new Error("recipe.txt must be exactly one line with no newline characters.");
  }
  const characters = Array.from(recipe).length;
  if (characters < 1 || characters > 1000) {
    throw new Error(`recipe.txt must contain 1 to 1000 characters; found ${characters}.`);
  }

  const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const previousMask = process.umask(0);
  try {
    mkdirSync(destination, { recursive: true, mode: 0o755 });
  } finally {
    process.umask(previousMask);
  }
  chmodSync(destination, 0o755);

  const entryPath = join(destination, "entry.txt");
  writeFileSync(entryPath, recipeBytes, { mode: 0o644 });
  chmodSync(entryPath, 0o644);
  if (!readFileSync(entryPath).equals(recipeBytes)) {
    throw new Error("entry.txt verification failed: bytes differ from recipe.txt.");
  }

  process.stdout.write(
    `entry.txt verified: ${characters} characters, ${recipeBytes.length} UTF-8 bytes\n`,
  );
}

try {
  publishRecipe();
} catch (error) {
  process.stderr.write(`Recipe publication failed: ${error.message}\n`);
  process.exitCode = 1;
}
