import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const srcDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'src');

test('every source file can be imported', async () => {
  const files = readdirSync(srcDir, { recursive: true }).filter((f) =>
    f.endsWith('.js')
  );
  assert.ok(files.length > 0, 'no source files found');

  for (const file of files) {
    await import(pathToFileURL(join(srcDir, file)).href);
  }
});