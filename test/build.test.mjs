import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { cp, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), 'portfolio-build-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const path = name => join(dir, name);
  for (const name of ['build.mjs', 'src', 'simple', 'ui']) {
    await cp(new URL('../' + name, import.meta.url), path(name), { recursive: true });
  }
  const build = () => execFileSync(process.execPath, ['build.mjs'], { cwd: dir, stdio: 'pipe' });
  return { path, build };
}

test('rebuilding removes deleted and renamed assets from both editions', async t => {
  const { path, build } = await fixture(t);
  await writeFile(path('src/old.txt'), 'default');
  await writeFile(path('simple/old.txt'), 'simple');
  build();
  assert.equal(await readFile(path('dist/old.txt'), 'utf8'), 'default');
  assert.equal(await readFile(path('dist/simple/old.txt'), 'utf8'), 'simple');

  await rm(path('src/old.txt'));
  await rename(path('simple/old.txt'), path('simple/new.txt'));
  build();
  assert.equal(existsSync(path('dist/old.txt')), false);
  assert.equal(existsSync(path('dist/simple/old.txt')), false);
  assert.equal(await readFile(path('dist/simple/new.txt'), 'utf8'), 'simple');
});

test('failed validation leaves the previous output intact and removes staging files', async t => {
  const { path, build } = await fixture(t);
  build();
  const home = await readFile(path('dist/index.html'), 'utf8');
  const files = await readdir(path('.'));
  await writeFile(path('src/index.html'), 'invalid page');
  assert.throws(build, /Check canonical and preview URLs/);
  assert.equal(await readFile(path('dist/index.html'), 'utf8'), home);
  assert.deepEqual(await readdir(path('.')), files);
});

test('the simple edition shares brand assets and keeps its own navigation and scripts', async t => {
  const { path, build } = await fixture(t);
  build();
  const home = await readFile(path('dist/simple/index.html'), 'utf8');
  for (const file of ['archive.css', 'assets/xjh-logo.svg', 'assets/xu-jinghui.jpeg', 'assets/xu-jinghui-mask.png',
    'simple/styles.css', 'simple/script.js']) {
    assert.ok(home.includes('="/' + file + '"'), file);
    assert.ok(existsSync(path('dist/' + file)), file);
  }
  assert.ok(home.includes('href="/simple/career/"'));
  assert.ok(!home.includes('/simple/assets/'));
  const original = await readFile(path('dist/index.html'), 'utf8');
  assert.ok(!original.includes('/simple/styles.css'));
  assert.ok(!original.includes('/simple/script.js'));
});
