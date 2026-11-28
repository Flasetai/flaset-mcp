// From the Flaset monorepo (@flaset/shared, chains), as the app and Flash Agent use it.
export type Address = `0x${string}`;
export interface ChainInfo {
    id: number;
    name: string;
    kind: 'mainnet' | 'testnet' | 'local';
    rpc: string;
    explorer: string | null;
    rpcFallbacks?: string[];
    flasetDeployAllowed: boolean;
    native?: {
        name: string;
        symbol: string;
        decimals: number;
    };
}
export const CHAINS = {
    robinhood: {
        id: 4663,
        name: 'Robinhood Chain',
        kind: 'mainnet',
        rpc: 'https://rpc.mainnet.chain.robinhood.com',
        explorer: 'https://robin.etherscan.io',
        flasetDeployAllowed: false,
    },
    robinhoodTestnet: {
        id: 46630,
        name: 'Testnet',
        kind: 'testnet',
        rpc: 'https://rpc.testnet.chain.robinhood.com',
        explorer: 'https://explorer.testnet.chain.robinhood.com',
        flasetDeployAllowed: true,
    },
    base: {
        id: 8453,
        name: 'Base',
        kind: 'mainnet',
        rpc: 'https://base-rpc.publicnode.com',
        rpcFallbacks: ['https://mainnet.base.org'],
        explorer: 'https://basescan.org',
        flasetDeployAllowed: false,
    },
    bnbChain: {
        id: 56,
        name: 'BNB Chain',
        kind: 'mainnet',
        rpc: 'https://bsc-rpc.publicnode.com',
        rpcFallbacks: ['https://bsc-dataseed.bnbchain.org'],
        explorer: 'https://bscscan.com',
        flasetDeployAllowed: false,
        native: { name: 'BNB', symbol: 'BNB', decimals: 18 },
    },
    ethereum: {
        id: 1,
        name: 'Ethereum',
        kind: 'mainnet',
        rpc: 'https://rpc.mevblocker.io',
        rpcFallbacks: ['https://ethereum-rpc.publicnode.com'],
        explorer: 'https://etherscan.io',
        flasetDeployAllowed: false,
    },
    local: {
        id: 31337,
        name: 'Local devnet (anvil)',
        kind: 'local',
        rpc: 'http://127.0.0.1:8545',
        explorer: null,
        flasetDeployAllowed: true,
    },
} as const satisfies Record<string, ChainInfo>;
export type ChainKey = keyof typeof CHAINS;
export function chainById(id: number): ChainInfo | undefined {
    return Object.values(CHAINS).find((c) => c.id === id);
}
export const ROBINHOOD_MAINNET = {
    verifiedAtBlock: 108053501,
    tokens: {
        USDG: { address: '0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168', decimals: 6, symbol: 'USDG', name: 'Global Dollar' },
        WETH: { address: '0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73', decimals: 18, symbol: 'WETH', name: 'WETH' },
    },
    uniswap: {
        v2Factory: '0x8bceaa40b9acdfaedf85adf4ff01f5ad6517937f',
        v2Router: '0x89e5db8b5aa49aa85ac63f691524311aeb649eba',
        v3Factory: '0x1f7d7550B1b028f7571E69A784071F0205FD2EfA',
        v3SwapRouter02: '0xCaf681a66D020601342297493863E78C959E5cb2',
        v3QuoterV2: '0x33e885eD0Ec9bF04EcfB19341582aADCb4c8A9E7',
        v4PoolManager: '0x8366a39CC670B4001A1121B8F6A443A643e40951',
        v4PositionManager: '0x58daec3116aae6d93017baaea7749052e8a04fa7',
        v4StateView: '0xf3334192d15450cdd385c8b70e03f9a6bd9e673b',
        v4Quoter: '0x8dc178efb8111bb0973dd9d722ebeff267c98f94',
        universalRouter: '0x8876789976decbfcbbbe364623c63652db8c0904',
    },
    pons: {
        factory: '0x7eD598BcEf8bd9Edd8C97A195C6d13f40801EC7e',
        memeHook: '0xE5e702641Ea86F4ae6cC3cDaeD2B886f976Be044',
    },
    zeroEx: {
        allowanceHolder: '0x0000000000001fF3684f28c67538d4D072C22734',
        settlerRegistry: '0x00000000000004533Fe15556B1E086BB1A72cEae',
    },
    common: {
        permit2: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
        multicall3: '0xcA11bde05977b3631167028862bE2a173976CA11',
    },
} as const;
export const ROBINHOOD_TESTNET = {
    verifiedAtBlock: 149788767,
    tokens: {
        WETH: { address: '0x7943e237c7F95DA44E0301572D358911207852Fa', decimals: 18, symbol: 'WETH', name: 'WETH' },
    },
    common: {
        permit2: '0x000000000022D473030F116dDEE9F6B43aC78BA3',
        multicall3: '0xcA11bde05977b3631167028862bE2a173976CA11',
        v4PoolManager: '0x8366a39CC670B4001A1121B8F6A443A643e40951',
        universalRouter: '0x8876789976decbfcbbbe364623c63652db8c0904',
    },
} as const;
