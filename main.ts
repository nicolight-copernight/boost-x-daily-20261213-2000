import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const repoDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(repoDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");
if (!existsSync(sourcePath)) { console.error("POSTS.json is missing"); process.exit(1); }
const parsed = JSON.parse(readFileSync(sourcePath, "utf8"));
const posts = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) { console.error("POSTS.json must hold 1 to 4 posts"); process.exit(1); }
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
