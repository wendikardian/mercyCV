import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const contextPath = path.join(root, 'context', 'berita_promo.txt');
const outputDataPath = path.join(root, 'src', 'data', 'newsPromo.js');
const outputAssetRoot = path.join(root, 'src', 'assets', 'news-promo');
const wpUploadRoots = [
  path.join(root, 'cadangan', 'wp-content', 'uploads'),
  path.join(root, 'wp-content', 'uploads'),
];

const sourceHtml = fs.readFileSync(contextPath, 'utf8');
const uploadUrlPrefix = 'https://www.mercedesbenz-ckp-cv.com/wp-content/uploads/';

const decodeEntities = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#038;/g, '&')
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8211;/g, '-')
    .replace(/&#8212;/g, '-')
    .replace(/&nbsp;/g, ' ');

const stripTags = (value) =>
  decodeEntities(value)
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const normalizeHtml = (value) =>
  value
    .replace(/<img[^>]+s\.w\.org\/images\/core\/emoji[^>]*>/gi, '')
    .replace(/<img[^>]+>/gi, '')
    .replace(/\sdata-[a-z-]+="[^"]*"/gi, '')
    .replace(/\stabindex="[^"]*"/gi, '')
    .replace(/\srole="[^"]*"/gi, '')
    .replace(/\starget="_new"/gi, ' target="_blank"')
    .replace(/<br>\s*<\/br>/gi, '<br />')
    .replace(/<\/br>/gi, '<br />')
    .replace(/Â/g, '')
    .replace(/â€”/g, '-')
    .replace(/â€œ/g, '"')
    .replace(/â€/g, '"')
    .replace(/ðŸ”¥/g, '')
    .replace(/â­/g, '')
    .replace(/ðŸ§°/g, '')
    .trim();

const makeAssetKey = (url) => decodeURIComponent(url.replace(uploadUrlPrefix, '').split('?')[0]);

const copyImage = (url) => {
  if (!url.startsWith(uploadUrlPrefix)) return null;

  const key = makeAssetKey(url);
  const source = wpUploadRoots
    .map((uploadRoot) => path.join(uploadRoot, ...key.split('/')))
    .find((candidate) => fs.existsSync(candidate));

  if (!source) return null;

  const target = path.join(outputAssetRoot, ...key.split('/'));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);

  return key.replace(/\\/g, '/');
};

const tokenPattern = /<h2>\s*[\s\S]*?<\/h2>/gi;
const headings = [...sourceHtml.matchAll(tokenPattern)].map((match) => ({
  index: match.index,
  html: match[0],
  title: stripTags(match[0]),
}));

const imageUrlPattern = /https:\/\/www\.mercedesbenz-ckp-cv\.com\/wp-content\/uploads\/[^"\s]+/gi;
const posts = [];
const copiedAssets = new Set();

for (let i = 0; i < headings.length; i += 1) {
  const heading = headings[i];
  const nextHeading = headings[i + 1];
  const body = sourceHtml.slice(heading.index + heading.html.length, nextHeading?.index ?? sourceHtml.length);
  const title = heading.title;

  if (!title || title === 'Berita & Promo') continue;

  const images = [...body.matchAll(imageUrlPattern)]
    .map((match) => copyImage(match[0]))
    .filter(Boolean)
    .filter((key, index, list) => list.indexOf(key) === index);

  images.forEach((key) => copiedAssets.add(key));

  const contentHtml = normalizeHtml(body);
  const excerpt = stripTags(contentHtml).slice(0, 260);
  const yearMatch = title.match(/\b(2026|2025|2024|2023|2022)\b/) ?? body.match(/\b(2026|2025|2024|2023|2022)\b/);

  const baseId = title
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 80);

  posts.push({
    id: `${baseId}-${posts.length + 1}`,
    title,
    year: yearMatch?.[1] ?? 'Activity',
    excerpt,
    contentHtml,
    images,
  });
}

fs.mkdirSync(path.dirname(outputDataPath), { recursive: true });

const output = `const newsPromoAssets = import.meta.glob('../assets/news-promo/**/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const getNewsPromoAsset = (key) => newsPromoAssets[\`../assets/news-promo/\${key}\`];

export const newsPromoPosts = ${JSON.stringify(posts, null, 2)};

export const newsPromoMeta = {
  generatedFrom: 'context/berita_promo.txt',
  assetCount: ${copiedAssets.size},
  postCount: ${posts.length},
};

export default newsPromoPosts;
`;

fs.writeFileSync(outputDataPath, output);

console.log(JSON.stringify({
  posts: posts.length,
  copiedAssets: copiedAssets.size,
  outputDataPath,
  outputAssetRoot,
}, null, 2));
