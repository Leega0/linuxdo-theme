import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { installInlineReplies } from './inline-replies.mjs';
import { installLocalIdentity } from './local-identity.mjs';

const file = (name) => fileURLToPath(new URL(name, import.meta.url));
const original = readFileSync(file('vendor/kiy-components.css'), 'utf8').replaceAll('\r\n', '\n');
const overrides = `${readFileSync(file('claude.css'), 'utf8')}\n${readFileSync(file('inline-replies.css'), 'utf8')}\n${readFileSync(file('local-identity.css'), 'utf8')}`;
// Pinned upstream sources close top-level blocks at column zero.
const darkBlocks = original.match(/^html\.scheme-dark \{[\s\S]*?^\}/gm);
assert.equal(darkBlocks?.length, 4, 'Review the theme selectors after changing the pinned upstream');
const manual = ':root:has(link.dark-scheme[media="all"])';
const automatic = ':root:has(link.dark-scheme[media="(prefers-color-scheme: dark)"])';
// Keep native text sizes while preserving the pinned component source.
const base = original.replaceAll('html.scheme-dark', manual).replace(/^\s*font-size:[^;]+;\n/gm, '');
const autoDark = darkBlocks.join('\n').replaceAll('html.scheme-dark', automatic);
const reference = readFileSync(file('vendor/v2ex-claude-v1.6.0.tokens.css'), 'utf8');
const tokens = reference.split(':root:root {')[1].split('/*')[0].match(/^\s*--vc-[^;]+;/gm);
assert.equal(tokens?.length, 20, 'Review the pinned reference tokens');
assert(!/^\s*--vc-[\w-]+\s*:/m.test(overrides), 'Do not override reference palette values');
const activeTokens = tokens.filter(token => !/^\s*--vc-(ui|reading|mono):/.test(token));
// Discourse also consumes comma-separated RGB channels in translucent colors.
const channelMap = {
  primary: 'ink', secondary: 'sheet', tertiary: 'clay', highlight: 'clay-tint',
  'primary-low': 'line', 'primary-very-low': 'fill',
  header_primary: 'ink', header_background: 'sheet',
};
const channels = [0, 1].map(index => Object.entries(channelMap).map(([name, token]) => {
  const declaration = tokens.find(value => value.trimStart().startsWith(`--vc-${token}:`));
  const colors = declaration.match(/#[0-9a-f]{6}/g);
  const rgb = colors[index].slice(1).match(/../g).map(value => parseInt(value, 16)).join(', ');
  return `--${name}-rgb: ${rgb};`;
}).join('\n'));
const channelCss = `:root:root { ${channels[0]} }\n${manual} { ${channels[1]} }\n@media (prefers-color-scheme: dark) { ${automatic} { ${channels[1]} } }`;
const css = `/* Adapted from KIY7086/LINUX-DO-Theme, commit 811a879b78fc99cf556c4d03494ad55fb985e857. GPL-3.0. */\n/* Palette reference: https://cdn.jsdelivr.net/gh/yuyinws/v2ex-theme@v1.6.0/v2ex-claude.css */\n${base}\n@media (prefers-color-scheme: dark) {\n${autoDark}\n}\n:root:root {\n${activeTokens.join('\n')}\n}\n${channelCss}\n${overrides}`;
assert(!css.includes('html.scheme-dark'), 'No JavaScript theme watcher should be required');
assert(!/@import\b/i.test(css), 'Do not load remote CSS');
assert(!/url\s*\(/i.test(css), 'Keep theme CSS self-contained');

const displayName = 'Claude Paper for LinuxDo';
const usercss = `/* ==UserStyle==
@name         ${displayName}
@namespace    local.linux-do-claude-paper
@version      1.5.1
@description  Warm paper and terracotta theme, adapted from KIY7086/LINUX-DO-Theme.
@author       Local adaptation, component styles by KIY7086
@license      GPL-3.0
@homepageURL  https://github.com/Leega0/linuxdo-theme
@updateURL    https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.css
==/UserStyle== */

@-moz-document url-prefix("https://linux.do/") {
${css}
}
`;
// Keep the original userscript identity for upgrades. Localize only its display name.
const userscript = `// ==UserScript==
// @name         LD Claude Theme
// @name:en      ${displayName}
// @name:zh      ${displayName}
// @name:zh-CN   ${displayName}
// @name:zh-TW   ${displayName}
// @name:zh-HK   ${displayName}
// @namespace    local.linux-do-claude-paper
// @version      1.5.1
// @description  Warm paper theme with on-demand inline replies and local title/flair overrides for LINUX DO.
// @author       Local adaptation, component styles by KIY7086
// @license      GPL-3.0
// @homepageURL  https://github.com/Leega0/linuxdo-theme
// @updateURL    https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.js
// @downloadURL  https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/linux-do-claude.user.js
// @match        https://linux.do/*
// @grant        GM_addStyle
// @run-at       document-start
// @noframes
// ==/UserScript==

GM_addStyle(${JSON.stringify(css)});

(() => {
  const inlineReplies = ${installInlineReplies.toString()};
  const localIdentity = ${installLocalIdentity.toString()};
  const start = () => { inlineReplies(); localIdentity(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
`;
writeFileSync(file('linux-do-claude.user.css'), usercss);
writeFileSync(file('linux-do-claude.user.js'), userscript);

// V2EX switches data-site-theme independently of the OS. Resolve the shared
// light-dark pairs here so we never change color-scheme or native controls.
const v2Rules = readFileSync(file('v2ex.css'), 'utf8');
const pairs = [...v2Rules.matchAll(/var\((--vc-[\w-]+)\)/g)].map(m => m[1]);
const palette = [...new Set(pairs)].map(name => {
  const token = tokens.find(t => t.trimStart().startsWith(name + ':'));
  const [, light, dark] = token.match(/light-dark\((#\w+), (#\w+)\)/);
  return [name, light, dark];
});
const colors = index => palette.map(row => `  ${row[0]}: ${row[index]};`).join('\n');
const v2CSS = `:root {
${colors(1)}
}
:root[data-v2p-theme="dark-default"],
:root:not([data-v2p-theme])[data-site-theme="dark"] {
${colors(2)}
}
@media (prefers-color-scheme: dark) {
  :root:not([data-v2p-theme]):not([data-site-theme="light"]) {
${colors(2).replace(/^/gm, '  ')}
  }
}
${v2Rules}`;
const v2Root = 'https://raw.githubusercontent.com/Leega0/linuxdo-theme/main/v2ex-claude.user.';
const v2Meta = `@name         Claude Paper for V2EX
@namespace    local.v2ex-claude-paper
@version      1.0.1
@description  Paper colors for V2EX, following the site's light, dark or automatic theme.
@license      GPL-3.0
@homepageURL  https://github.com/Leega0/linuxdo-theme
@updateURL    ${v2Root}`;
writeFileSync(file('v2ex-claude.user.css'), `/* ==UserStyle==
${v2Meta}css
==/UserStyle== */

@-moz-document url-prefix("https://www.v2ex.com/"), url-prefix("https://v2ex.com/") {
${v2CSS}
}
`);
writeFileSync(file('v2ex-claude.user.js'), `// ==UserScript==
${v2Meta.replace(/^/gm, '// ')}js
// @downloadURL  ${v2Root}js
// @match        https://www.v2ex.com/*
// @match        https://v2ex.com/*
// @grant        GM_addStyle
// @run-at       document-start
// @noframes
// ==/UserScript==

GM_addStyle(${JSON.stringify(v2CSS)});
`);
console.log('Built separate Stylus and Tampermonkey installers for LinuxDo and V2EX.');
