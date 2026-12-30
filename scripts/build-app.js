#!/usr/bin/env node
// The ordered source sections intentionally share one IIFE and lexical scope.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const sections = [
  'src/app/sections/00-bootstrap-and-catalog.js',
  'src/app/sections/01-sharepoint-route-data.js',
  'src/app/sections/02-shared-rendering.js',
  'src/app/sections/03-route-indexes-and-search.js',
  'src/app/sections/04-static-content-pages.js',
  'src/app/sections/05-document-library-and-viewer.js',
  'src/app/sections/06-task-board.js',
  'src/app/sections/07-home-and-router.js'
];

const outputPath = path.join(root, 'src/app/main.js');
const missing = sections.filter((file) => !fs.existsSync(path.join(root, file)));
if (missing.length) {
  console.error('Missing app source section(s):\n' + missing.join('\n'));
  process.exit(1);
}

const output = sections.map((file) => fs.readFileSync(path.join(root, file), 'utf8')).join('');
if (!output.trimStart().startsWith('// Canopi Repository') ||
    !output.trimEnd().endsWith('})();')) {
  console.error('App source sections do not form a complete application IIFE.');
  process.exit(1);
}

if (process.argv.includes('--check')) {
  const current = fs.readFileSync(outputPath, 'utf8');
  if (current !== output) {
    console.error('src/app/main.js is out of date. Run: node scripts/build-app.js');
    process.exit(1);
  }
  console.log('App bundle matches all ' + sections.length + ' source sections.');
} else {
  fs.writeFileSync(outputPath, output);
  console.log('Built src/app/main.js from ' + sections.length + ' source sections.');
}
