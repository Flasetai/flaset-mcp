// Builds dist/flaset-mcp-stdio.mjs (the stdio server, one file), dist/worker.mjs (the Worker, for a size check; wrangler
// bundles it itself on deploy) and dist/test-entry.mjs (what the tests import).
import { build } from 'esbuild';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = join(dirname(fileURLToPath(import.meta.url)), '..');
const common = { bundle: true, format: 'esm', target: 'es2022', logLevel: 'info', legalComments: 'none', absWorkingDir: here };
await build({ ...common, entryPoints: ['src/stdio.ts'], outfile: 'dist/flaset-mcp-stdio.mjs', platform: 'node' });
await build({ ...common, entryPoints: ['src/worker.ts'], outfile: 'dist/worker.mjs', platform: 'browser', conditions: ['workerd', 'worker', 'browser'], minify: true });
await build({ ...common, entryPoints: ['test/entry.ts'], outfile: 'dist/test-entry.mjs', platform: 'node' });
