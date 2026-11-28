// From the Flaset monorepo (@flaset/agent, agent/words), as the app and Flash Agent use it.
import { formatUnits } from 'viem';
import { NO_DEADLINE } from './deal.ts';
export function fmt(raw: bigint | string, decimals: number, max = 6): string {
    const s = formatUnits(BigInt(raw), decimals);
    const [w, f = ''] = s.split('.');
    const frac = f.slice(0, max).replace(/0+$/, '');
    return `${BigInt(w).toLocaleString('en-US')}${frac ? '.' + frac : ''}`;
}
export function money(amount: string, symbol: string): string {
    return symbol === 'USDG' || symbol === 'USDC' ? `$${amount} ${symbol}` : symbol ? `${amount} ${symbol}` : amount;
}
export const amountOf = (raw: bigint | string, t: {
    decimals: number;
    symbol: string;
}) => money(fmt(raw, t.decimals), t.symbol);
export const short = (a: string) => `${a.slice(0, 6)}…${a.slice(-4)}`;
export function until(deadline: number): string {
    if (deadline >= NO_DEADLINE || deadline > 253402300799)
        return 'No expiry';
    return `${new Date(deadline * 1000).toLocaleString('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })} UTC`;
}
export const CHAIN_NAME: Record<number, string> = { 4663: 'Robinhood Chain', 46630: 'Testnet', 31337: 'Local devnet' };
