#!/usr/bin/env node
/**
 * Validates a generated ux-like-honey HTML audit mockup.
 * Usage: node scripts/check-mockup-html.mjs <path/to/mockup.html>
 */

import fs from 'node:fs';
import path from 'node:path';

const target = process.argv[2];
if (!target) {
  console.error('Usage: node check-mockup-html.mjs <path/to/mockup.html>');
  process.exit(1);
}

const fullPath = path.resolve(target);
if (!fs.existsSync(fullPath)) {
  console.error(`FAIL: File not found: ${fullPath}`);
  process.exit(1);
}

const html = fs.readFileSync(fullPath, 'utf8');
const lower = html.toLowerCase();
const errors = [];

// 1. No external resources
if (/<link[^>]+href=["']https?:\/\//i.test(html)) {
  errors.push('External stylesheet <link href="http..."> found. Keep all styles inline.');
}
if (/<script[^>]+src=["']https?:\/\//i.test(html)) {
  errors.push('External <script src="http..."> found. Keep all JS inline.');
}
if (/@import\s+url\(["']?https?:\/\//i.test(html)) {
  errors.push('External CSS @import found. Keep all styles inline.');
}

// 2. Inline JS syntax check
const scriptMatches = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
if (scriptMatches.length === 0) {
  errors.push('Missing inline <script> for Before/After toggle, highlights, and tabs.');
} else {
  scriptMatches.forEach((m, i) => {
    try {
      new Function(m[1]);
    } catch (err) {
      errors.push(`JS syntax error in inline <script> #${i + 1}: ${err.message}`);
    }
  });
}

// 3. Required UX audit sections and controls
const requiredConcepts = [
  { label: 'Before/After toggle', re: /before[\s\S]{0,120}after/i },
  { label: 'Highlights or pins toggle', re: /highlight|pin/i },
  { label: 'Scorecard tab', re: /scorecard/i },
  { label: 'KPI tab', re: /\bkpi\b/i },
  { label: 'Copy and state tab', re: /copy[\s\S]{0,40}state|global state/i },
  { label: 'Old code tab', re: /old code|unused code|dead code/i },
  { label: 'Shortcuts tab', re: /shortcut/i },
];

for (const item of requiredConcepts) {
  if (!item.re.test(lower)) {
    errors.push(`Missing required section or control: ${item.label}.`);
  }
}

if (errors.length > 0) {
  console.error(`FAIL (${errors.length} issue${errors.length === 1 ? '' : 's'} in ${path.basename(fullPath)}):`);
  for (const err of errors) {
    console.error(`- ${err}`);
  }
  process.exit(1);
}

console.log(`PASS: ${path.basename(fullPath)} passed all mockup checks.`);
