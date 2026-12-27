// Checks that .aic-provider-mark reads --aic-provider-disc with --aic-chip as fallback,
// so dark themes that darken --aic-chip can keep the provider logo discs light (#1726).

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const stylesCss = readFileSync(new URL('./styles.css', import.meta.url), 'utf8');

function blockAfter(css: string, selector: string): string {
  const start = css.indexOf(selector);
  assert.notEqual(start, -1, `Expected selector ${selector} to exist`);
  const open = css.indexOf('{', start);
  const close = css.indexOf('}', open);
  assert.ok(open !== -1 && close !== -1, `Expected braces for ${selector}`);
  return css.slice(open + 1, close);
}

test('.aic-provider-mark background uses --aic-provider-disc with --aic-chip fallback', () => {
  const block = blockAfter(stylesCss, '.aic-provider-mark {');
  assert.match(
    block,
    /background:\s*var\(--aic-provider-disc,\s*var\(--aic-chip\)\)\s*;/,
    'Expected .aic-provider-mark background to read var(--aic-provider-disc, var(--aic-chip))',
  );
});
