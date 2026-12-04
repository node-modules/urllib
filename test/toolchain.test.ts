import { strict as assert } from 'node:assert';

import { it } from 'vite-plus/test';

import pkg from '../package.json' with { type: 'json' };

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
