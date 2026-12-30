#!/usr/bin/env node
// Ordered fragments intentionally share the original app IIFE and lexical scope.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const modules = [
  'src/app/modules/00-bootstrap-and-catalog.js',
  'src/app/modules/01-shared-and-route-data.js',
  'src/app/modules/02-knowledge-content.js',
  'src/app/modules/03-knowledge-details.js',
  'src/app/modules/04-uploads-and-viewer.js',
  'src/app/modules/05-task-center.js',
  'src/app/modules/06-home-and-router.js',
  'src/app/modules/07-home-and-router.js'
];
fs.writeFileSync(path.join(root, 'src/app/main.js'), modules.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join(''));
console.log('Built src/app/main.js from ' + modules.length + ' source fragments.');
