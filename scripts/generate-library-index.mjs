import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const setsDirectory = "library/sets";
const indexPath = "library/index.json";
const supportedExtensions = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif"]);

function displayName(value) {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, character => character.toUpperCase());
}

const existingIndex = JSON.parse(await readFile(indexPath, "utf8"));
const previousSets = new Map((existingIndex.sets ?? []).map(set => [set.id, set]));
const entries = await readdir(setsDirectory, { withFileTypes: true });
const sets = [];

for (const entry of entries.filter(item => item.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) {
  const id = entry.name;
  const folder = path.join(setsDirectory, id);
  const files = await readdir(folder, { withFileTypes: true });
  const previous = previousSets.get(id);
  const previousImages = new Map((previous?.images ?? []).map(image => [image.src, image.name]));

  const images = files
    .filter(file => file.isFile() && supportedExtensions.has(path.extname(file.name).toLowerCase()))
    .map(file => {
      const src = `sets/${id}/${file.name}`;
      const fallbackName = displayName(path.basename(file.name, path.extname(file.name)));
      return { name: previousImages.get(src) ?? fallbackName, src };
    })
    .sort((a, b) => a.src.localeCompare(b.src));

  if (!images.length) {
    console.log(`Skipping ${id}: no supported images found.`);
    continue;
  }

  sets.push({
    id,
    name: previous?.name ?? displayName(id),
    description: previous?.description ?? `${images.length} pictures.`,
    images
  });
}

const output = JSON.stringify({ version: 1, sets }, null, 2) + "\n";
await writeFile(indexPath, output);
console.log(`Generated index for ${sets.length} Bingo set(s).`);
