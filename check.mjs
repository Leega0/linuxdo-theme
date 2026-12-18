import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = name => readFileSync(new URL(name, import.meta.url));
const payloads = [];
const script = read('linux-do-claude.user.js').toString();
let initializers = 0;
runInNewContext(script, {
  GM_addStyle: css => payloads.push(css),
  document: { readyState: 'loading', addEventListener: (event, start, options) => {
    assert.equal(event, 'DOMContentLoaded');
    assert.equal(typeof start, 'function');
    assert.equal(options.once, true);
    initializers++;
  } },
}, { timeout: 1000 });
assert.equal(initializers, 1);
assert.equal(payloads.length, 1);
const css = payloads[0];
const usercss = read('linux-do-claude.user.css').toString();
assert.equal(usercss.slice(usercss.indexOf('@-moz-document')).replace(/^@-moz-document[^\n]+\n/, '').replace(/\n}\n$/, ''), css);
const reference = read('vendor/v2ex-claude-v1.6.0.tokens.css').toString();
const tokens = reference.match(/^\s*--vc-[^;]+;/gm);
assert.equal(tokens.length, 20);
const preservedTokens = tokens.filter(token => !/^\s*--vc-(ui|reading|mono):/.test(token));
assert.equal(preservedTokens.length, 17);
for (const token of preservedTokens) assert(css.includes(token.trim()));
assert.equal((reference.match(/light-dark\(#[0-9a-f]{6}, #[0-9a-f]{6}\)/g) || []).length, 13);
assert(!/@import\b/i.test(css));
assert(script.includes('// @match        https://linux.do/*'));
assert.doesNotMatch(css, /@font-face|font-family\s*:|--vc-(ui|reading|mono)\b|url\s*\(/i);
for (const property of ['--background-color', '--d-content-background', '--d-sidebar-background', '--d-sidebar-footer-fade']) {
  assert(css.includes(property + ': var(--vc-sheet)'), property);
}
const displayName = 'Claude Paper for LinuxDo';
assert.match(script, /^\/\/ @name\s+LD Claude Theme$/m);
for (const locale of ['en', 'zh', 'zh-CN', 'zh-TW', 'zh-HK']) {
  assert.equal(script.match(new RegExp('@name:' + locale + '\\s+(.+)'))[1], displayName);
}
assert.equal(usercss.match(/^@name\s+(.+)$/m)[1], displayName);
assert.equal(script.match(/@version\s+(\S+)/)[1], usercss.match(/@version\s+(\S+)/)[1]);
for (const [source, ext] of [[script, 'js'], [usercss, 'css']]) {
  const url = 'https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.' + ext;
  assert.equal(source.match(/@namespace\s+(\S+)/)[1], 'local.linux-do-claude-paper');
  if (ext === 'js') assert.equal(script.match(/@downloadURL\s+(\S+)/)[1], url);
  assert.equal(source.match(/@updateURL\s+(\S+)/)[1], url);
}
console.log('PASS: shared CSS, 13 palette pairs, unified paper, native fonts and update URLs.');
