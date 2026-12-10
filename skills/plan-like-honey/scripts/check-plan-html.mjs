#!/usr/bin/env node
/**
 * Validates a generated plan-like-honey HTML file.
 * Usage: node scripts/check-plan-html.mjs <path/to/plan.html>
 */

import fs from 'node:fs';
import path from 'node:path';

const target = process.argv[2];
if (!target) {
  console.error('Usage: node check-plan-html.mjs <path/to/plan.html>');
  process.exit(1);
}

const fullPath = path.resolve(target);
if (!fs.existsSync(fullPath)) {
  console.error(`FAIL: File not found: ${fullPath}`);
  process.exit(1);
}

const html = fs.readFileSync(fullPath, 'utf8');
const errors = [];

function stripTags(str) {
  return str
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordCount(str) {
  const clean = stripTags(str);
  return clean ? clean.split(/\s+/).length : 0;
}

function extractById(source, id) {
  const re = new RegExp(`<([a-z0-9-]+)[^>]*\\bid=["']${id}["'][^>]*>`, 'i');
  const match = re.exec(source);
  if (!match) return null;
  const tag = match[1].toLowerCase();
  const startIdx = match.index + match[0].length;
  const openRe = new RegExp(`<${tag}\\b[^>]*>`, 'gi');
  const closeRe = new RegExp(`</${tag}>`, 'gi');
  let depth = 1;
  let pos = startIdx;
  while (depth > 0 && pos < source.length) {
    openRe.lastIndex = pos;
    closeRe.lastIndex = pos;
    const nextOpen = openRe.exec(source);
    const nextClose = closeRe.exec(source);
    if (!nextClose) return source.slice(startIdx);
    if (nextOpen && nextOpen.index < nextClose.index) {
      depth++;
      pos = nextOpen.index + nextOpen[0].length;
    } else {
      depth--;
      if (depth === 0) return source.slice(startIdx, nextClose.index);
      pos = nextClose.index + nextClose[0].length;
    }
  }
  return null;
}

// 1. No external resources
if (/<link[^>]+href=["']https?:\/\//i.test(html)) {
  errors.push('External stylesheet <link href="http..."> found. Keep all styles inline.');
}
if (/<script[^>]+src=["']https?:\/\//i.test(html)) {
  errors.push('External <script src="http..."> found. Keep all JS inline.');
}
if (/@import\s+url\(["']?https?:\/\//i.test(html)) {
  errors.push('External CSS @import found. Remove external font or style imports.');
}

// 2. No unfilled placeholders
const placeholders = html.match(/__[A-Z0-9_]+__|<!--\s*SLOT:[A-Z0-9_]+/g);
if (placeholders) {
  errors.push(`Unfilled template placeholder(s): ${[...new Set(placeholders)].join(', ')}`);
}

// 3. Inline JS syntax check
const scriptMatches = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
if (scriptMatches.length === 0) {
  errors.push('Missing inline <script> for tabs and Before/After toggles.');
} else {
  scriptMatches.forEach((m, i) => {
    try {
      new Function(m[1]);
    } catch (err) {
      errors.push(`JS syntax error in inline <script> #${i + 1}: ${err.message}`);
    }
  });
}

// 4. Required tabs and toggles
for (const tab of ['before-after', 'how-it-works', 'rollout-prs', 'decisions']) {
  if (!new RegExp(`data-tab=["']${tab}["']`, 'i').test(html)) {
    errors.push(`Missing tab button for "${tab}".`);
  }
  if (!new RegExp(`id=["']panel-${tab}["']`, 'i').test(html)) {
    errors.push(`Missing tab panel "panel-${tab}".`);
  }
}

if (!/id=["']toggle-problems["']/i.test(html)) {
  errors.push('Missing Problems toggle (#toggle-problems).');
}

// 5. Before & After UI + problem/fix pins
const beforeUi = extractById(html, 'before-ui');
const afterUi = extractById(html, 'after-ui');

if (!beforeUi || stripTags(beforeUi).length < 5) {
  errors.push('Before UI (#before-ui) is missing or empty.');
}
if (!afterUi || stripTags(afterUi).length < 5) {
  errors.push('After UI (#after-ui) is missing or empty.');
}

if (beforeUi && !/class=["'][^"']*\bpin-problem\b/i.test(beforeUi)) {
  errors.push('Before UI (#before-ui) has zero red problem pins (.pin-problem).');
}
if (afterUi && !/class=["'][^"']*\bpin-fix\b/i.test(afterUi)) {
  errors.push('After UI (#after-ui) has zero green fix pins (.pin-fix).');
}

function looksLikeBareTextList(inner) {
  if (!inner) return false;
  const hasList = /<(ul|ol)\b/i.test(inner);
  const hasUiChrome = /<(svg|table|input|select|textarea|form|header|nav)\b|mock-|btn|card|screen|modal|chat|slack|node|box/i.test(
    inner
  );
  return hasList && !hasUiChrome;
}

if (looksLikeBareTextList(beforeUi)) {
  errors.push('Before UI (#before-ui) looks like a plain text list instead of mocked UI or a visual diagram.');
}
if (looksLikeBareTextList(afterUi)) {
  errors.push('After UI (#after-ui) looks like a plain text list instead of mocked UI or a visual diagram.');
}

// 6. Anti-verbosity checks outside the mocked UI canvases
let chromeHtml = html;
if (beforeUi) chromeHtml = chromeHtml.replace(beforeUi, '');
if (afterUi) chromeHtml = chromeHtml.replace(afterUi, '');

const longParagraphs = [];
for (const m of chromeHtml.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
  const wc = wordCount(m[1]);
  if (wc > 22) {
    longParagraphs.push(`(${wc} words) "${stripTags(m[1]).slice(0, 70)}..."`);
  }
}
if (longParagraphs.length > 0) {
  errors.push(`Paragraphs over 22 words outside UI mockup:\n  - ${longParagraphs.join('\n  - ')}`);
}

const longBullets = [];
for (const m of chromeHtml.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
  if (/decision-item/i.test(m[0])) continue;
  if (/<ul|<ol|<details/i.test(m[1])) continue;
  const wc = wordCount(m[1]);
  if (wc > 20) {
    longBullets.push(`(${wc} words) "${stripTags(m[1]).slice(0, 70)}..."`);
  }
}
if (longBullets.length > 0) {
  errors.push(`Bullets over 20 words outside UI mockup:\n  - ${longBullets.join('\n  - ')}`);
}

const tab1 = extractById(chromeHtml, 'panel-before-after');
if (tab1) {
  const tab1Words = wordCount(tab1);
  if (tab1Words > 240) {
    errors.push(`Tab 1 text outside UI mockups is ${tab1Words} words (limit: 240). Cut bloat.`);
  }
}

if (errors.length > 0) {
  console.error(`FAIL (${errors.length} issue${errors.length === 1 ? '' : 's'} in ${path.basename(fullPath)}):`);
  for (const err of errors) {
    console.error(`- ${err}`);
  }
  process.exit(1);
}

console.log(`PASS: ${path.basename(fullPath)} passed all layout, pin, JS, and brevity checks.`);
