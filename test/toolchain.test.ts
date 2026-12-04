import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';

import { it } from 'vite-plus/test';

import pkg from '../package.json' with { type: 'json' };

it('keeps the repository guidance free of generated Vite+ instructions', () => {
  const guidance = readFileSync(new URL('../AGENTS.md', import.meta.url), 'utf8');
  assert(guidance.trim(), 'AGENTS.md must contain the repository guidance');
  assert.doesNotMatch(guidance, /<!--\s*(?:VITE PLUS START|injected-by-vite-plus-)/);
});

it('keeps bundled tools managed by Vite+', () => {
  for (const [name, version] of Object.entries({ ...pkg.dependencies, ...pkg.devDependencies })) {
    if (name === 'vite' || name === 'vitest') {
      assert.equal(version, 'catalog:', name);
    }
    assert(!['oxlint', 'oxfmt', 'oxlint-tsgolint', 'tsdown'].includes(name), `Use the Vite+ copy of ${name}`);
  }
});

it('uses Vite+ commands in package scripts', () => {
  const directCommand =
    /(?:^|[;&|])\s*(?:npm|npx|pnpm|yarn|vitest|oxlint|oxfmt|tsdown|vp\s+(?:vitest|oxlint))(?=\s|[;&|]|$)/;
  for (const [name, command] of Object.entries(pkg.scripts)) {
    assert.doesNotMatch(command, directCommand, `Use Vite+ in scripts.${name}: ${command}`);
  }
});
