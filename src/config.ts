import type { Address } from 'viem';
import type { SettlementToken } from './shared/agent/index.ts';
export interface ChainConfig {
    id: 4663;
    name: string;
    rpc: readonly string[];
    reads: readonly string[];
    explorer: string;
    multicall3: Address;
    dealsV2: Address;
    dealsV3: Address;
    lockup: Address;
    registry: Address;
    settlement: readonly SettlementToken[];
    listed: readonly {
        address: Address;
        symbol: string;
        decimals: number;
        roles: readonly ('settlement' | 'dealAsset')[];
    }[];
    anyone: boolean;
    logo: {
        dex: string;
        gt: string;
    };
}
export const ROBINHOOD: ChainConfig = {
    id: 4663,
    name: 'Robinhood Chain',
    rpc: ['https://rpc.mainnet.chain.robinhood.com'],
    reads: ['https://robinhood.drpc.org', 'https://robinhood-rpc.publicnode.com', 'https://rpc.mainnet.chain.robinhood.com'],
    explorer: 'https://robin.etherscan.io',
    multicall3: '0xcA11bde05977b3631167028862bE2a173976CA11',
    dealsV2: '0x8ca367d6101577ad4e7dAaB857594563e593c2e6',
    dealsV3: '0x2c5224c5e456B9E1CeE0E6F1ffF8106Cd383e449',
    lockup: '0x548129a58bC230549DF7F9e33f27E77F6779ff0f',
    registry: '0xb41a45AEE32806061DDe1341249170BE3559FB8c',
    settlement: [{ address: '0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168', symbol: 'USDG', decimals: 6 }],
    listed: [
        { address: '0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168', symbol: 'USDG', decimals: 6, roles: ['settlement'] },
        { address: '0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73', symbol: 'WETH', decimals: 18, roles: ['dealAsset'] },
    ],
    anyone: true,
    logo: { dex: 'robinhood', gt: 'robinhood' },
};
export const CHAINS = { 4663: ROBINHOOD } as const;
export type ChainId = keyof typeof CHAINS;
export const APP_ORIGIN = 'https://flaset.ai';
export const appUrl = (path: string) => `${APP_ORIGIN}/app${path}`;
export const DOCS_ORIGIN = 'https://flaset.ai';
export const IPFS_GATEWAY = 'https://ipfs.io/ipfs/';
export const FETCH_HOSTS: ReadonlySet<string> = new Set([
    'rpc.mainnet.chain.robinhood.com',
    'robinhood.drpc.org',
    'robinhood-rpc.publicnode.com',
    'api.dexscreener.com',
    'api.geckoterminal.com',
    'ipfs.io',
]);
export const LOGO_HOSTS: ReadonlySet<string> = new Set([
    'ipfs.io',
    'cdn.dexscreener.com',
    'dd.dexscreener.com',
    'assets.geckoterminal.com',
    'coin-images.coingecko.com',
    'assets.coingecko.com',
    'raw.githubusercontent.com',
    'flaset.ai',
]);
export const SERVER_NAME = 'flaset-flash-agent';
export const SERVER_VERSION = '0.1.0';
