// From the Flaset monorepo (@flaset/agent, agent/types), as the app and Flash Agent use it.
import type { Hex, PublicClient } from 'viem';
import type { DealV2Terms } from '../core/index.ts';
import type { AgentToolName, CalcInputs, CalcUtility, Utility } from './tools.ts';
export type AgentChainId = 4663 | 46630 | 31337;
type Address = `0x${string}`;
export interface PickedToken {
    address: Address;
    symbol: string;
    decimals: number;
    source: 'picked' | 'pasted';
}
export interface SettlementToken {
    address: Address;
    symbol: string;
    decimals: number;
}
export interface ListLine {
    line: number;
    text: string;
}
export type AttachedFile = {
    id: string;
    kind: 'address-list';
    addresses: readonly string[];
    invalid: readonly ListLine[];
    duplicates: number;
} | {
    id: string;
    kind: 'amount-table' | 'text';
};
export interface DraftContext {
    chainId: AgentChainId;
    now: number;
    self?: Address;
    asset?: PickedToken;
    buyer?: Address;
    whitelist?: Address[];
    dealLink?: string;
    files?: readonly AttachedFile[];
    deployment: {
        dealsV2?: Address;
        dealsV3?: Address;
        settlement?: readonly SettlementToken[];
        anyone?: boolean;
    };
}
export type DraftResult = {
    ok: true;
    plan: AgentPlan;
} | {
    ok: false;
    missing: ('asset' | 'buyer' | 'whitelist' | 'dealLink' | 'wallet')[];
} | {
    ok: false;
    reason: string;
};
export type DealShape = 'none' | 'linear' | 'cliff' | 'steps' | 'monthly' | 'after';
interface PlanBase {
    v: 1;
    planId: string;
    chainId: AgentChainId;
    createdAt: number;
}
export interface DealPlan extends PlanBase {
    kind: 'deal';
    tool: 'draft_deal';
    dealsVersion: 2 | 3;
    contract: Address;
    asset: PickedToken;
    pay: SettlementToken;
    terms: DealV2Terms;
    whitelist: Address[] | null;
    fromFile?: {
        id: string;
        invalid: ListLine[];
        duplicates: number;
    } | null;
    share?: {
        l: string;
    } | null;
    shape: DealShape;
    linkHours: number | null;
}
export interface ReadDealPlan extends PlanBase {
    kind: 'read_deal';
    tool: 'read_deal';
    dealsVersion: 2 | 3;
    contract: Address;
    terms: DealV2Terms;
    sellerSig: Hex;
    whitelist: Address[] | null;
    taker: Address | null;
    link: {
        d: string;
        l?: string;
    };
    takerSig?: Hex;
}
export interface RoutePlan extends PlanBase {
    kind: 'route';
    tool: Exclude<AgentToolName, 'draft_deal' | 'read_deal'>;
    route: Handoff['route'];
    prefill: Record<string, string>;
    utility?: Utility | CalcUtility;
    inputs?: CalcInputs;
}
export type AgentPlan = DealPlan | ReadDealPlan | RoutePlan;
export interface ChainReader extends Pick<PublicClient, 'readContract' | 'call' | 'getCode' | 'getBalance' | 'getBlock'> {
}
export interface PlanCheck {
    ok: boolean;
    at: number;
    checks: {
        id: string;
        ok: boolean;
        text: string;
    }[];
    receipt: {
        k: string;
        v: string;
        key?: boolean;
    }[];
    limits: {
        k: string;
        v: string;
    }[];
    list?: PlanList;
}
export interface PlanList {
    from: 'file' | 'field' | 'link';
    file?: string;
    wallets: Address[];
    root: Hex;
    left: ListLine[];
    leftMore: number;
    duplicates: number;
}
export interface Handoff {
    route: '/deal/new' | '/deal/open' | '/vestings' | '/credit' | '/builder' | '/checkout/new';
    prefill: Record<string, string>;
    planId: string;
}
