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

const v2Script = read('v2ex-claude.user.js').toString();
const v2Style = read('v2ex-claude.user.css').toString();
const styles = [];
runInNewContext(v2Script, { GM_addStyle: s => styles.push(s) }, { timeout: 1000 });
assert.equal(styles.length, 1);
const [v2] = styles;
const hosts = ['https://www.v2ex.com/', 'https://v2ex.com/'];
assert.deepEqual([...v2Script.matchAll(/@match\s+(\S+)/g)].map(m => m[1]), hosts.map(h => h + '*'));
assert.deepEqual([...v2Script.matchAll(/@grant\s+(\S+)/g)].map(m => m[1]), ['GM_addStyle']);
const scope = hosts.map(h => `url-prefix("${h}")`).join(', ');
assert.equal(v2Style.slice(v2Style.indexOf('@-moz-document')), `@-moz-document ${scope} {\n${v2}\n}\n`);
for (const [source, ext] of [[v2Script, 'js'], [v2Style, 'css']]) {
  const url = 'https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/v2ex-claude.user.' + ext;
  assert.equal(source.match(/@updateURL\s+(\S+)/)[1], url);
  if (ext === 'js') assert.equal(source.match(/@downloadURL\s+(\S+)/)[1], url);
  assert.equal(source.match(/@name\s+(.+)/)[1], 'Claude Paper for V2EX');
  assert.equal(source.match(/@namespace\s+(\S+)/)[1], 'local.v2ex-claude-paper');
}
assert.equal(v2Script.match(/@version\s+(\S+)/)[1], v2Style.match(/@version\s+(\S+)/)[1]);
assert.doesNotMatch(v2, /@import|url\s*\(|@font-face/i);
for (const [, property, value] of v2.matchAll(/(?<=[{;])\s*([\w-]+)\s*:\s*([^;{}]+);?/g)) {
  assert.match(property, /^(?:--vc-[\w-]+|--[\w-]+-color|--v2p-color-[\w-]+|--color-[\w-]+|color|background-color|border(?:-left)?-color|background-image)$/);
  if (property === 'background-image') assert.match(value, /^linear-gradient\(/);
}
assert(v2.includes('data-v2p-theme="dark-default"'));
assert(v2.includes('data-site-theme="dark"') && v2.includes('prefers-color-scheme: dark'));
console.log('PASS: V2EX scope, shared color rules and independent update URLs.');
