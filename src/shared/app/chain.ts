// From the Flaset monorepo (the Flaset app, lib/chain), as the app and Flash Agent use it.
import { erc20Abi, type Address, type PublicClient } from 'viem';
export async function tokenLabel(client: PublicClient, token: Address): Promise<{
    symbol: string;
    decimals: number;
}> {
    try {
        const [symbol, decimals] = await Promise.all([
            client.readContract({ address: token, abi: erc20Abi, functionName: 'symbol' }),
            client.readContract({ address: token, abi: erc20Abi, functionName: 'decimals' }),
        ]);
        return { symbol, decimals };
    }
    catch {
        return { symbol: token.slice(0, 8), decimals: 0 };
    }
}
export function formatUnits(raw: string, decimals: number): string {
    const v = BigInt(raw);
    const base = 10n ** BigInt(decimals);
    const whole = v / base;
    const frac = (v % base).toString().padStart(decimals, '0').replace(/0+$/, '');
    return `${whole.toLocaleString('en-US')}${frac ? '.' + frac.slice(0, 8) : ''}`;
}
export const PROOF_RECEIPTS = [
    { kind: 'Flash Deal', text: 'Buyer paid 10,000 mUSDG. 70% of the tokens now, 30% into vesting.', tx: '0xd2c5fdd539e5e702fb453c4d5d204539eca69270e3d16ac1501c8aecf7b6be35' },
    { kind: 'Flash Checkout', text: 'Invoice for 500 mUSDG, paid with 200 mUSDG and converted mWETH.', tx: '0xd7657d00c33ebcab8ff9153680172e6ab706f27507eaed50a2839f2df45fd224' },
    { kind: 'Refinance', text: 'A loan of 10,000 mUSDG moved from the 77% to the 86% market.', tx: '0x5aea0b1bfe83ad91f08db0eb2674dd05ed76d317d2b70d195929dd4977529385' },
    { kind: 'Leverage', text: '5 mWETH from the wallet plus a 10,000 mUSDG flash loan.', tx: '0x9e1d2742d4bb47b3c848fbd231d003cee385868ac4a54808713a74b03aeb9bbb' },
    { kind: 'Collateral swap', text: 'Collateral swapped from mWETH to mWBTC, with the loan moved along.', tx: '0xaf876fc780486cd5e47d68c6db89bfb95fec7d51f34ac344d2735ba1955201c7' },
    { kind: 'Close', text: 'A position closed with its own collateral.', tx: '0xf264975e00e8d70a6a4da6da997c63d23f49af31b6c71cd6a6a4828aabbcdb98' },
    { kind: 'Move supply', text: 'A deposit moved from the 77% to the 86% market.', tx: '0x50d44f667dbd81549ef4c31aadc870af4c84e8c6848d89153b8ea59348ec2704' },
] as const;
