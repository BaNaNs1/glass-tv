// Run against app.js from a release ZIP, before or after applying the patch.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync(process.argv[2], 'utf8');
const start = source.indexOf('  if (document.fonts && document.fonts.ready');
const end = source.indexOf('  // Crash-recovery guard:', start);
assert(start >= 0 && end > start, 'font initialization block not found');
const block = source.slice(start, end);
for (const [name, fonts, expected] of [
  ['no font loading API', undefined, 0],
  ['legacy callable ready', { ready: function () {} }, 0],
  ['Promise-style ready', { ready: { then: function (cb) { cb(); } } }, 1],
]) {
  let layouts = 0;
  let frosts = 0;
  const context = {
    document: { fonts }, cachedTabMetrics: 'cached',
    positionTabLens() { layouts++; }, syncFrostPositions() { frosts++; },
  };
  vm.runInNewContext(block, context);
  assert.equal(layouts, expected, name);
  assert.equal(frosts, expected, name);
  assert.equal(context.cachedTabMetrics, expected ? null : 'cached', name);
  console.log('PASS:', name);
}
