// kit: save as tests/smoke.test.js and point it at the placeholder's main file, then delete this line. For a project that isn't a web page, write a smoke test that fits it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('the main page exists and has a title', async () => {
  const html = await readFile(new URL('../app/index.html', import.meta.url), 'utf8');
  assert.match(html, /<title>[^<]+<\/title>/);
});
