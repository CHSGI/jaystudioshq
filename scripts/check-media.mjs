// Validates src/data/projects.js against public/media. Runs before every build.
// Exit 1 on: bad/duplicate slug, unknown category, missing file, missing alt,
// file over its size cap. Warns (exit 0) on encoded files no project uses.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects, categories } from '../src/data/projects.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const pub = join(root, 'public');
const MB = 1024 * 1024;
const errors = [];
const used = new Set();

const need = (path, where) => {
  if (!path) return errors.push(`${where}: path is empty`);
  used.add(path);
  if (!existsSync(join(pub, path))) errors.push(`${where}: missing public/${path}`);
};

const slugs = new Set();
const categoryIds = new Set(categories.map((c) => c.id));
const fullVideos = new Set();

for (const p of projects) {
  const at = `projects[${p.slug}]`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug ?? '')) errors.push(`${at}: slug must be kebab-case`);
  if (slugs.has(p.slug)) errors.push(`${at}: duplicate slug`);
  slugs.add(p.slug);
  if (!categoryIds.has(p.category)) errors.push(`${at}: unknown category "${p.category}"`);
  if (!p.media?.length) errors.push(`${at}: no media`);
  need(p.cover?.src, `${at}.cover`);
  if (p.preview) need(p.preview, `${at}.preview`);
  p.media?.forEach((m, i) => {
    const mat = `${at}.media[${i}]`;
    need(m.src, mat);
    if (m.type === 'image') {
      need(m.srcSmall, `${mat}.srcSmall`);
      if (!m.alt?.trim()) errors.push(`${mat}: image needs alt text`);
    } else if (m.type === 'video') {
      need(m.poster, `${mat}.poster`);
      fullVideos.add(m.src);
    } else {
      errors.push(`${mat}: unknown type "${m.type}"`);
    }
  });
}

// Size caps (SPEC.md Boundaries): full clips <= 25 MB, everything else <= 5 MB.
const walk = (dir) => readdirSync(dir, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const mediaDir = join(pub, 'media');
const orphans = [];
for (const file of existsSync(mediaDir) ? walk(mediaDir) : []) {
  const rel = relative(pub, file);
  const cap = fullVideos.has(rel) ? 25 : 5;
  const size = statSync(file).size;
  if (size > cap * MB) errors.push(`public/${rel}: ${(size / MB).toFixed(1)} MB exceeds ${cap} MB cap`);
  const isSmallVariant = rel.endsWith('-800.webp');
  if (!used.has(rel) && !isSmallVariant && !rel.startsWith('media/site/')) orphans.push(rel);
}

orphans.forEach((o) => console.warn(`warn: public/${o} is not used by any project`));
if (errors.length) {
  console.error(`check-media: ${errors.length} problem(s)\n${errors.map((e) => `  - ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`check-media: ${projects.length} projects, ${used.size} files OK`);
