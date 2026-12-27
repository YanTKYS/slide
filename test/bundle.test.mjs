// 配布するバンドルの中身と THIRD-PARTY-NOTICES.txt の版が一致することを確かめる。
//
//   npm ci && npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => readFileSync(root + file, 'utf8');

// esbuildが実際にバンドルへ取り込むパッケージ。ブラウザ向けの指定で空になるものは除く。
const { metafile } = await build({
  absWorkingDir: root,
  entryPoints: ['build/entry.js'],
  bundle: true,
  platform: 'browser',
  format: 'iife',
  write: false,
  metafile: true,
  logLevel: 'error',
});
const lock = JSON.parse(read('package-lock.json')).packages;
const bundled = new Map();
for (const input of Object.keys(metafile.inputs)) {
  const path = !input.startsWith('(disabled):') && input.match(/^.*node_modules\/(?:@[^/]+\/)?[^/]+/)?.[0];
  if (path) bundled.set(path.replace(/^.*node_modules\//, ''), lock[path].version);
}

test('THIRD-PARTY-NOTICES.txt の一覧と本文の版が、同梱内容と一致する', () => {
  const notices = read('THIRD-PARTY-NOTICES.txt');
  // github-markdown-css はMarp Coreのビルド時に取り込まれるため、この方法では検出できない。
  const names = (pattern) => [...notices.matchAll(pattern)].map((m) => m[1])
    .filter((name) => !name.startsWith('github-markdown-css@')).sort();
  const expected = [...bundled].map(([name, version]) => `${name}@${version}`).sort();

  assert.deepEqual(names(/^- (\S+) \(/gm), expected);
  assert.deepEqual(names(/^={10,}\r?\n(\S+)\r?\nLicense:/gm), expected);
});
