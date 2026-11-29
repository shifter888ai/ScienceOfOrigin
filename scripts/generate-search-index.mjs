#!/usr/bin/env node
/**
 * Regenerate the AI ASK page index from root-level HTML.
 * Existing curated titles and keywords are retained; new/changed pages gain
 * metadata and heading terms automatically. The output is written atomically.
 */
import { readFile, readdir, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const indexPath = path.join(root, 'search-index.json');
const oldIndex = JSON.parse(await readFile(indexPath, 'utf8'));
if (!Array.isArray(oldIndex)) throw new Error('search-index.json must contain an array');

function decode(value) {
  return String(value || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/\s+/g, ' ')
    .trim();
}

function capture(html, expression) {
  const match = html.match(expression);
  return match ? decode(match[1].replace(/<[^>]+>/g, ' ')) : '';
}

function cleanTitle(value) {
  return value.replace(/\s*[—|:-]\s*Science of Origin\s*$/i, '').trim();
}

const previous = new Map(oldIndex.map(page => [page.url, page]));
const files = (await readdir(root, { withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name.toLowerCase().endsWith('.html'))
  .map(entry => entry.name)
  .sort((a, b) => a.localeCompare(b));

if (!files.length) throw new Error('No root-level HTML pages found');

const next = [];
for (const file of files) {
  const html = await readFile(path.join(root, file), 'utf8');
  const old = previous.get(file);
  const h1 = capture(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const documentTitle = cleanTitle(capture(html, /<title\b[^>]*>([\s\S]*?)<\/title>/i));
  const title = old?.title || h1 || documentTitle;
  if (!title) throw new Error(file + ': no usable title or h1 found');

  const description = capture(html, /<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i)
    || capture(html, /<meta\b[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i);
  const headings = [...html.matchAll(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/gi)]
    .map(match => decode(match[1].replace(/<[^>]+>/g, ' ')))
    .filter(Boolean);
  const keywords = [...new Set([
    old?.keywords || '',
    title,
    h1,
    description,
    ...headings
  ].join(' ').split(/\s+/).filter(Boolean))].join(' ');

  next.push({ title, url: file, keywords });
}

const seen = new Set();
for (const page of next) {
  if (seen.has(page.url)) throw new Error('Duplicate index URL: ' + page.url);
  seen.add(page.url);
  await readFile(path.join(root, page.url), 'utf8');
}
if (next.length < oldIndex.length) {
  console.log('Index now covers ' + next.length + ' current HTML pages (previously ' + oldIndex.length + '). Removed stale entries.');
}

const output = JSON.stringify(next, null, 2) + '\n';
const tempPath = indexPath + '.tmp';
await writeFile(tempPath, output, 'utf8');
JSON.parse(await readFile(tempPath, 'utf8'));
await rename(tempPath, indexPath);
console.log('Generated and validated search-index.json with ' + next.length + ' HTML pages.');
