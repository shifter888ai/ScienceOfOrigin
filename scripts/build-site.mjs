#!/usr/bin/env node
/**
 * Dependency-free static-site builder.
 * Existing root-level HTML pages remain the editable source. The build
 * assembles shared header/footer wrappers into complete HTML under dist/.
 */
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const componentsDir = path.join(root, 'src', 'components');
const outputDir = path.join(root, 'dist');

function count(source, token) {
  return source.split(token).length - 1;
}

function requireOne(source, token, label, file) {
  const occurrences = count(source, token);
  if (occurrences !== 1) {
    throw new Error(file + ': expected exactly one ' + label + '; found ' + occurrences);
  }
}

async function collectRootHtml() {
  const entries = await readdir(root, { withFileTypes: true });
  return entries
    .filter(entry => entry.isFile() && entry.name.toLowerCase().endsWith('.html'))
    .map(entry => entry.name)
    .sort((a, b) => a.localeCompare(b));
}

function markCurrentPage(nav, fileName) {
  const doubleQuotedHref = 'href="' + fileName + '"';
  const singleQuotedHref = "href='" + fileName + "'";
  let matches = 0;
  const updated = nav.replace(/<a\b[^>]*>/gi, anchor => {
    if (!anchor.includes(doubleQuotedHref) && !anchor.includes(singleQuotedHref)) return anchor;
    matches += 1;
    if (matches > 1) {
      throw new Error(fileName + ': navigation contains more than one link to the current page');
    }
    if (/\baria-current\s*=/.test(anchor)) {
      return anchor.replace(/\baria-current\s*=\s*(["'])[^"']*\1/i, 'aria-current="page"');
    }
    return anchor.replace(/>$/, ' aria-current="page">');
  });
  return updated;
}

async function buildPage(fileName, headerTemplate, footerTemplate) {
  const sourcePath = path.join(root, fileName);
  const outputPath = path.join(outputDir, fileName);
  let html = await readFile(sourcePath, 'utf8');

  // Replace any legacy or duplicate favicon declarations with one canonical SVG link.
  const faviconMarkup = '<link rel="icon" type="image/svg+xml" href="assets/logo4.svg?v=20261201-8">';
  html = html.replace(/<link\b[^>]*>/gi, tag =>
    /\brel=["'][^"']*\bicon\b[^"']*["']/i.test(tag) ? '' : tag
  );
  if (!/<\/head>/i.test(html)) {
    throw new Error(fileName + ': cannot add the global favicon without a closing head tag');
  }
  html = html.replace(/<\/head>/i, '  ' + faviconMarkup + '\n</head>');

  const headers = [...html.matchAll(/<header\b[^>]*>[\s\S]*?<\/header>/gi)];
  const footers = [...html.matchAll(/<footer\b[^>]*>([\s\S]*?)<\/footer>/gi)];
  if (headers.length !== 1) {
    throw new Error(fileName + ': expected exactly one source header; found ' + headers.length);
  }
  if (footers.length !== 1) {
    throw new Error(fileName + ': expected exactly one source footer; found ' + footers.length);
  }

  const headerContent = headers[0][0];
  const brandMatches = [...headerContent.matchAll(/<a\b[^>]*class=["'][^"']*\bbrand\b[^"']*["'][^>]*>[\s\S]*?<\/a>/gi)];
  const navMatches = [...headerContent.matchAll(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi)];
  if (brandMatches.length !== 1) {
    throw new Error(fileName + ': expected exactly one brand link in the header; found ' + brandMatches.length);
  }
  if (navMatches.length !== 1) {
    throw new Error(fileName + ': expected exactly one navigation element in the header; found ' + navMatches.length);
  }

  const navigation = markCurrentPage(navMatches[0][0], fileName);
  const header = headerTemplate.replace('{{NAVIGATION}}', navigation);
  const footer = footerTemplate;

  if (count(header, '{{NAVIGATION}}')) {
    throw new Error(fileName + ': the shared navigation slot was not replaced');
  }

  html = html.replace(headers[0][0], header).replace(footers[0][0], footer);

  // Version shared assets on every generated page so browsers/CDNs do not retain
  // stale positioning rules or the previous chat script after a deployment.
  for (const [from, to] of [
    ['href="assets/site.css"', 'href="assets/site.css?v=20261202-4"'],
    ["href='assets/site.css'", "href='assets/site.css?v=20261202-4'"],
    ['src="assets/site.js"', 'src="assets/site.js?v=20261202-3"'],
    ["src='assets/site.js'", "src='assets/site.js?v=20261202-3'"],
    ['src="assets/ask.js"', 'src="assets/ask.js?v=20261121-1"'],
    ["src='assets/ask.js'", "src='assets/ask.js?v=20261121-1'"]
  ]) html = html.replaceAll(from, to);

  if ((html.match(/<header\b/gi) ?? []).length !== 1 ||
      (html.match(/<footer\b/gi) ?? []).length !== 1) {
    throw new Error(fileName + ': generated page must contain exactly one header and footer');
  }

  const generatedFavicons = [...html.matchAll(/<link\b[^>]*>/gi)].filter(match =>
    /\brel=["'][^"']*\bicon\b[^"']*["']/i.test(match[0]) &&
    match[0].includes('assets/logo4.svg'));
  if (generatedFavicons.length !== 1) {
    throw new Error(fileName + ': generated page must contain exactly one Logo 4 SVG favicon link; found ' + generatedFavicons.length);
  }

  const generatedHeader = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/i)?.[0] ?? '';
  if (!/<a\b[^>]*href=["']search\.html["'][^>]*aria-label=["']Search["']/i.test(generatedHeader) ||
      !/<a\b[^>]*href=["']ask\.html["'][^>]*aria-label=["']Ask AI["']/i.test(generatedHeader)) {
    throw new Error(fileName + ': generated global header is missing Search or Ask quick access');
  }

  const generatedFooter = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/i)?.[0] ?? '';
  if (!/<a\b[^>]*href=["']contact\.html["'][^>]*aria-label=["']Contact["']/i.test(generatedFooter)) {
    throw new Error(fileName + ': generated global footer is missing its accessible Contact link');
  }
  // The Return-to-Top control is shared site chrome, so add it during generation
  // rather than requiring every individual source page to duplicate the markup.
  if (!/<button\b[^>]*id=["']back-to-top["']/i.test(html)) {
    const control = '  <button class="back-to-top" id="back-to-top" type="button" aria-label="Return to top" title="Return to top" hidden>\n' +
      '    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 6-6 6 6"></path></svg>\n' +
      '  </button>\n';
    if (!/<\/body>/i.test(html)) {
      throw new Error(fileName + ': cannot insert the global Return-to-Top control without a closing body tag');
    }
    html = html.replace(/<\/body>/i, control + '</body>');
  }

  // Load the shared script on every generated page; the query string is intentional
  // and must be accepted by the validation below.
  if (!/<script\b[^>]*src=["']assets\/site\.js(?:\?[^"']*)?["']/i.test(html)) {
    if (!/<\/body>/i.test(html)) {
      throw new Error(fileName + ': cannot insert the global site script without a closing body tag');
    }
    html = html.replace(/<\/body>/i, '  <script src="assets/site.js?v=20261202-3"></script>\n</body>');
  }

  if (!/<button\b[^>]*id=["']back-to-top["'][^>]*aria-label=["']Return to top["']/i.test(html) ||
      !/<script\b[^>]*src=["']assets\/site\.js(?:\?[^"']*)?["']/i.test(html)) {
    throw new Error(fileName + ': generated page is missing the global Return-to-Top control');
  }

  await writeFile(outputPath, html, 'utf8');
  return fileName;
}

async function copyIfPresent(source, destination) {
  try {
    await cp(source, destination, { recursive: true });
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}


function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

function cleanText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--([\s\S]*?)-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

async function generateDiscoveryIndexes(pages) {
  const existingIndexPath = path.join(root, 'search-index.json');
  let existingIndex = [];
  try {
    existingIndex = JSON.parse(await readFile(existingIndexPath, 'utf8'));
    if (!Array.isArray(existingIndex)) throw new Error('search-index.json must contain an array');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }

  const indexedByUrl = new Map(existingIndex.map(item => [item.url, item]));
  const pageRecords = [];
  for (const fileName of pages) {
    const html = await readFile(path.join(root, fileName), 'utf8');
    const title = cleanText(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? fileName.replace(/\.html$/i, ''));
    const description = cleanText(html.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i)?.[1] ?? '');
    const headings = [...html.matchAll(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/gi)].map(match => cleanText(match[1]));
    const bodyText = cleanText(html).slice(0, 12000);
    const prior = indexedByUrl.get(fileName);
    const keywords = prior?.keywords || [title, description, ...headings, bodyText].filter(Boolean).join(' ').slice(0, 1800);
    pageRecords.push({ title: prior?.title || title, url: fileName, keywords });
  }
  pageRecords.sort((a, b) => a.title.localeCompare(b.title));
  await writeFile(path.join(outputDir, 'search-index.json'), JSON.stringify(pageRecords, null, 2) + '\n', 'utf8');

  const baseUrl = 'https://scienceoforigin.org/';
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ['index.html', ...pages.filter(file => file !== 'index.html')]
      .map(file => '  <url><loc>' + escapeXml(new URL(file, baseUrl).href) + '</loc></url>')
      .join('\n') +
    '\n</urlset>\n';
  await writeFile(path.join(outputDir, 'sitemap.xml'), xml, 'utf8');

  let humanSitemap = await readFile(path.join(root, 'sitemap.html'), 'utf8');
  const livePages = new Set(pages);
  // Remove curated sitemap list items whose local HTML targets no longer exist.
  humanSitemap = humanSitemap.replace(/<li\\b[^>]*>[\\s\\S]*?<\\/li>/gi, item => {
    const links = [...item.matchAll(/href=["']([^"'#?]+\\.html)(?:[?#][^"']*)?["']/gi)].map(match => match[1]);
    return links.some(target => !target.includes('/') && !livePages.has(target)) ? '' : item;
  });
  const linked = new Set([...humanSitemap.matchAll(/href=["']([^"'#?]+\\.html)(?:[?#][^"']*)?["']/gi)].map(match => match[1]));
  const unlisted = pageRecords.filter(page => !linked.has(page.url) && page.url !== 'sitemap.html');
  const additional = unlisted.length
    ? '<section id="auto-published-pages"><h2>Other published pages</h2><p>Automatically generated from the current published HTML pages. New root-level pages are included here on every build unless already listed above.</p><ul>' +
      unlisted.map(page => '<li><a href="' + page.url + '">' + page.title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;') + '</a></li>').join('') +
      '</ul></section>\n'
    : '';
  humanSitemap = humanSitemap.replace(/<section id="auto-published-pages">[\s\S]*?<\/section>\s*/i, '');
  if (additional) {
    const insertion = humanSitemap.lastIndexOf('<p class="note">');
    if (insertion >= 0) humanSitemap = humanSitemap.slice(0, insertion) + additional + humanSitemap.slice(insertion);
    else humanSitemap = humanSitemap.replace('</main>', additional + '</main>');
  }
  humanSitemap = humanSitemap.replace(/The site currently contains \d+ root-level HTML pages\. /, '');
  await writeFile(path.join(outputDir, 'sitemap.html'), humanSitemap, 'utf8');

  console.log('Generated Search index (' + pageRecords.length + ' pages), XML sitemap (' + pages.length + ' pages), and human sitemap (including ' + unlisted.length + ' additional pages).');
}

async function main() {
  const [headerTemplate, footerTemplate] = await Promise.all([
    readFile(path.join(componentsDir, 'header.html'), 'utf8'),
    readFile(path.join(componentsDir, 'footer.html'), 'utf8')
  ]);
  for (const [template, slot, file] of [
    [headerTemplate, '{{NAVIGATION}}', 'header.html']
  ]) {
    if (count(template, slot) !== 1) {
      throw new Error(file + ' must contain exactly one ' + slot + ' slot');
    }
  }

  if (!/<a\b[^>]*href=["']contact\.html["'][^>]*aria-label=["']Contact["']/i.test(footerTemplate)) {
    throw new Error('Shared footer template must contain an accessible Contact link');
  }

  const pages = await collectRootHtml();
  if (!pages.length) throw new Error('No root-level HTML source pages found');

  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });
  const built = [];
  for (const page of pages) built.push(await buildPage(page, headerTemplate, footerTemplate));

  await generateDiscoveryIndexes(pages);

  const copied = [];
  for (const name of ['assets', 'materials']) {
    if (await copyIfPresent(path.join(root, name), path.join(outputDir, name))) copied.push(name + '/');
  }
  for (const name of ['robots.txt']) {
    if (await copyIfPresent(path.join(root, name), path.join(outputDir, name))) copied.push(name);
  }

  console.log('Built ' + built.length + ' HTML page(s) into dist/:');
  for (const page of built) console.log('  - ' + page);
  console.log('Verified Search and Ask header icons, Contact footer link, and Return-to-Top control on all ' + built.length + ' generated page(s).');
  console.log('Copied public resources: ' + (copied.join(', ') || 'none'));
  console.log('Source HTML remains in the repository root; generated output is disposable.');
}

main().catch(error => {
  console.error('Build failed: ' + error.message);
  process.exitCode = 1;
});
