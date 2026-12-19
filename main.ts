import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw) as { posts: string[] };
if (!Array.isArray(data.posts) || data.posts.length === 0) {
  console.error('POSTS.json must list at least one X post URL');
  process.exit(1);
}
for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    console.error(`not an X post URL: ${url}`);
    process.exit(1);
  }
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
const handles = new Set(data.posts.map((u) => u.split('/')[3]));
if (handles.size !== 1) {
  console.error('all posts must come from one X account');
  process.exit(1);
}
console.log(`boost-x entry ready: ${data.posts.length} quote posts by @${[...handles][0]}`);
