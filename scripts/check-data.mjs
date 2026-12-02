// Guards the single data file: public-only entries, https links, no withheld topics.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../content/projects.json", import.meta.url), "utf8"));
const raw = JSON.stringify(data).toLowerCase();
const banned = [
  "aws", "lockstep", "watch floor", "diu", "gambit", "navy", "nasa", "afwerx",
  "sbir", "sttr", "ukrain", "sam.gov", "darpa", "proposal", "solicitation",
];
const errors = [];
for (const word of banned) {
  if (new RegExp(`\\b${word.replace(".", "\\.")}\\b`).test(raw)) errors.push(`banned term in data: ${word}`);
}
const slugs = new Set();
for (const p of data.projects) {
  if (p.visibility !== "public") errors.push(`${p.slug}: non-public entry must not be in this file`);
  if (slugs.has(p.slug)) errors.push(`${p.slug}: duplicate slug`);
  slugs.add(p.slug);
  for (const [k, v] of Object.entries(p.links)) {
    if (v !== null && !/^https:\/\//.test(v)) errors.push(`${p.slug}.${k}: link must be https`);
  }
  if (p.links.video && !/youtube\.com\/watch\?v=/.test(p.links.video)) errors.push(`${p.slug}: video must be a YouTube watch URL`);
  if (p.links.repo && !p.links.repo.startsWith("https://github.com/LevelUpWorldHub/")) errors.push(`${p.slug}: repo must be under LevelUpWorldHub`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`data ok: ${data.projects.length} public projects`);
