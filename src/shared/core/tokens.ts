// From the Flaset monorepo (@flaset/shared, tokens), as the app and Flash Agent use it.
import { ROBINHOOD_MAINNET, type Address } from './chains.ts';
export type TokenRole = 'settlement' | 'checkoutSource' | 'dealAsset';
export interface PolicyToken {
    chainId: number;
    address: Address;
    symbol: string;
    decimals: number;
    roles: readonly TokenRole[];
    note: string;
}
export const V1_ALLOWLIST: readonly PolicyToken[] = [
    {
        chainId: 4663,
        ...pick(ROBINHOOD_MAINNET.tokens.USDG),
        roles: ['settlement'],
        note: 'Paxos Global Dollar. Upgradeable and pausable: a pause makes Flaset settlements revert, never settle partly.',
    },
    {
        chainId: 4663,
        ...pick(ROBINHOOD_MAINNET.tokens.WETH),
        roles: ['checkoutSource'],
        note: 'Canonical L2 WETH (Arbitrum token bridge).',
    },
];
function pick(t: {
    address: string;
    symbol: string;
    decimals: number;
}) {
    return { address: t.address as Address, symbol: t.symbol, decimals: t.decimals };
}
export type Classification = {
    allowed: true;
    token: PolicyToken;
} | {
    allowed: false;
    reason: 'unclassified-treated-as-rwa' | 'role-not-allowed';
};
export function classifyToken(chainId: number, address: string, role: TokenRole, extra: readonly PolicyToken[] = []): Classification {
    const token = [...V1_ALLOWLIST, ...extra].find((t) => t.chainId === chainId && t.address.toLowerCase() === address.toLowerCase());
    if (!token)
        return { allowed: false, reason: 'unclassified-treated-as-rwa' };
    if (!token.roles.includes(role))
        return { allowed: false, reason: 'role-not-allowed' };
    return { allowed: true, token };
}
