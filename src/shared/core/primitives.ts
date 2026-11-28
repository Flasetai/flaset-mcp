// From the Flaset monorepo (@flaset/shared, primitives), as the app and Flash Agent use it.
import { z } from 'zod';
z.config({ jitless: true });
export const address = z.string().regex(/^0x[0-9a-fA-F]{40}$/, 'expected a 20-byte hex address');
export const bytes32 = z.string().regex(/^0x[0-9a-fA-F]{64}$/, 'expected 32 bytes of hex');
export const uintString = z.string().regex(/^(0|[1-9][0-9]*)$/, 'expected a non-negative integer string');
export const positiveUint = uintString.refine((v) => BigInt(v) > 0n, 'must be greater than zero');
export const uint64 = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
export const chainId = z.union([z.literal(4663), z.literal(46630), z.literal(31337)]);
export const bps = z.number().int().min(0).max(10000);
