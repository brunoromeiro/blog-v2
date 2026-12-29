import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const base = process.env.EXPECTED_BASE || '/';
const read = (rel) => readFileSync(join(dist, rel), 'utf8');

test('home and all public routes exist', () => {
  ['index.html', 'blog/index.html', 'blog/angular-com-jest/index.html',
    'blog/como-atualizar-um-repositorio-forkado-com-git-rebase/index.html',
    '404.html', 'rss.xml', 'sitemap-index.xml', 'images/bruno.jpg', 'favicon.svg'].forEach(path => {
    assert.ok(existsSync(join(dist, path)), path);
  });
});

test('home includes real migrated posts, accessible links and metadata', () => {
  const html = read('index.html');
  assert.match(html, /<html lang="pt-BR"/);
  assert.match(html, /Bruno Romeiro/);
  assert.ok(html.includes(`href="${base}blog/angular-com-jest/"`));
  assert.ok(html.includes(`href="${base}blog/como-atualizar-um-repositorio-forkado-com-git-rebase/"`));
  assert.ok(html.includes(`src="${base}images/bruno.jpg"`));
  assert.match(html, /id="main"/);
});

test('article contents and post discovery are present', () => {
  const angular = read('blog/angular-com-jest/index.html');
  const git = read('blog/como-atualizar-um-repositorio-forkado-com-git-rebase/index.html');
  const archive = read('blog/index.html');
  assert.match(angular, /Angular com Jest/);
  assert.match(angular, /Nota do arquivo/);
  assert.match(git, /git fetch upstream/);
  assert.match(archive, /aria-label="Buscar artigos"/);
  assert.match(read('rss.xml'), /Angular com Jest/);
});
