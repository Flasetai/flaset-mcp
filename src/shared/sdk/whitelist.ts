// From the Flaset monorepo (@flaset/sdk, whitelist), as the app and Flash Agent use it.
import { concat, encodeAbiParameters, getAddress, keccak256, type Address, type Hex } from 'viem';
export const whitelistLeaf = (a: Address): Hex => keccak256(keccak256(encodeAbiParameters([{ type: 'address' }], [getAddress(a)])));
const cmp = (a: Hex, b: Hex) => (BigInt(a) < BigInt(b) ? -1 : BigInt(a) > BigInt(b) ? 1 : 0);
const hashPair = (a: Hex, b: Hex): Hex => keccak256(cmp(a, b) <= 0 ? concat([a, b]) : concat([b, a]));
export interface Whitelist {
    root: Hex;
    has: (a: Address) => boolean;
    proof: (a: Address) => Hex[] | null;
}
export function whitelistTree(list: readonly Address[]): Whitelist {
    if (list.length === 0)
        throw new Error('a whitelist needs at least one wallet');
    const leaves = [...new Set(list.map((a) => getAddress(a)))].map(whitelistLeaf).sort(cmp);
    const tree: Hex[] = new Array(2 * leaves.length - 1);
    leaves.forEach((leaf, i) => { tree[tree.length - 1 - i] = leaf; });
    for (let i = tree.length - 1 - leaves.length; i >= 0; i--)
        tree[i] = hashPair(tree[2 * i + 1], tree[2 * i + 2]);
    const at = (a: Address) => tree.lastIndexOf(whitelistLeaf(a), tree.length - 1) >= tree.length - leaves.length ? tree.lastIndexOf(whitelistLeaf(a)) : -1;
    return {
        root: tree[0],
        has: (a) => at(a) >= 0,
        proof: (a) => {
            let i = at(a);
            if (i < 0)
                return null;
            const proof: Hex[] = [];
            while (i > 0) {
                proof.push(tree[i % 2 === 0 ? i - 1 : i + 1]);
                i = Math.floor((i - 1) / 2);
            }
            return proof;
        },
    };
}
export function whitelistVerify(proof: readonly Hex[], root: Hex, a: Address): boolean {
    return proof.reduce((h, p) => hashPair(h, p), whitelistLeaf(a)) === root;
}
