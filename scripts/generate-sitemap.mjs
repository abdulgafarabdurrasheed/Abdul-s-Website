import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import projects from '../src/data/projects.js';

const siteUrl = 'https://devabdulsite.netlify.app';
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(rootDir, 'blogs');
const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');

function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

const staticPaths = ['/', '/about', '/projects', '/skills', '/resume', '/contact', '/blog'];
const projectPaths = projects.map(({ slug }) => `/projects/${slug}`);
const blogFiles = (await readdir(blogDir)).filter((file) => file.endsWith('.jsx'));
const blogPaths = [];

for (const file of blogFiles) {
  const source = await readFile(path.join(blogDir, file), 'utf8');
  const metadataMatch = source.match(/export\s+const\s+metadata\s*=\s*(\{[\s\S]*?\});/);
  if (!metadataMatch) continue;

  try {
    const metadata = JSON.parse(metadataMatch[1]);
    if (metadata.slug) blogPaths.push(`/blog/${metadata.slug}`);
  } catch (error) {
    throw new Error(`Could not read blog metadata in ${file}: ${error.message}`);
  }
}

const urls = [...new Set([...staticPaths, ...projectPaths, ...blogPaths])];
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((route) => `  <url><loc>${escapeXml(`${siteUrl}${route}`)}</loc></url>`),
  '</urlset>',
  '',
].join('\n');

await writeFile(sitemapPath, xml);
console.log(`Generated sitemap with ${urls.length} URLs.`);
