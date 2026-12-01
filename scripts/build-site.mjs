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

  // Provide size-specific optical favicon artwork.
  const faviconLinks = [...html.matchAll(/<link\b[^>]*>/gi)]
    .filter(match => /\brel=["'][^"']*\bicon\b[^"']*["']/i.test(match[0]));
  const faviconMarkup = [
    '<link rel="icon" type="image/png" sizes="16x16" href="assets/favicon-16.png?v=20261201-1">',
    '<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png?v=20261201-1">',
    '<link rel="icon" type="image/png" sizes="48x48" href="assets/favicon-48.png?v=20261201-1">',
    '<link rel="icon" type="image/png" sizes="96x96" href="assets/favicon-96.png?v=20261201-1">'
  ].join('\n  ');
  if (faviconLinks.length === 0) {
    if (!/<\/head>/i.test(html)) {
      throw new Error(fileName + ': cannot add the global favicon without a closing head tag');
    }
    html = html.replace(/<\/head>/i, '  ' + faviconMarkup + '\n</head>');
  } else {
    if (faviconLinks.length > 4) {
      throw new Error(fileName + ': expected at most four size-specific favicon links; found ' + faviconLinks.length);
    }
    html = html.replace(faviconLinks.map(match => match[0]).join(''), faviconMarkup);
  }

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
    ['href="assets/site.css"', 'href="assets/site.css?v=20261130-5"'],
    ["href='assets/site.css'", "href='assets/site.css?v=20261130-5'"],
    ['src="assets/site.js"', 'src="assets/site.js?v=20261121-1"'],
    ["src='assets/site.js'", "src='assets/site.js?v=20261121-1'"],
    ['src="assets/ask.js"', 'src="assets/ask.js?v=20261121-1"'],
    ["src='assets/ask.js'", "src='assets/ask.js?v=20261121-1'"]
  ]) html = html.replaceAll(from, to);

  if ((html.match(/<header\b/gi) ?? []).length !== 1 ||
      (html.match(/<footer\b/gi) ?? []).length !== 1) {
    throw new Error(fileName + ': generated page must contain exactly one header and footer');
  }

  const generatedFavicons = [...html.matchAll(/<link\\b[^>]*>/gi)].filter(match =>
    /\\brel=["'][^"']*\\bicon\\b[^"']*["']/i.test(match[0]) &&
    /\\bhref=["']assets\\/favicon-(?:16|32|48|96)\\.png(?:\\?[^"']*)?["']/i.test(match[0]));
  if (generatedFavicons.length !== 4) {
    throw new Error(fileName + ': generated page must contain exactly four size-specific PNG favicon links; found ' + generatedFavicons.length);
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
    html = html.replace(/<\/body>/i, '  <script src="assets/site.js?v=20261121-1"></script>\n</body>');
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

  const copied = [];
  for (const name of ['assets', 'materials']) {
    if (await copyIfPresent(path.join(root, name), path.join(outputDir, name))) copied.push(name + '/');
  }
  for (const name of ['robots.txt', 'sitemap.xml', 'search-index.json']) {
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
