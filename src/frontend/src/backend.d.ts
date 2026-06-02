import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface VirtualPosition {
    profitLoss: number;
    avgCost: number;
    currentValue: number;
    quantity: bigint;
}
export interface StockPrice {
    timestamp: bigint;
    price: number;
}
export interface StockMeta {
    currentPrice: number;
    marketCap: number;
    sector: string;
    companyName: string;
    symbol: string;
}
export interface StockData {
    meta: StockMeta;
    priceHistory: Array<StockPrice>;
}
export interface PaperTrade {
    action: string;
    totalValue: number;
    timestamp: bigint;
    quantity: bigint;
    price: number;
    symbol: string;
}
export interface backendInterface {
    addStock(symbol: string, companyName: string, sector: string, marketCap: number, initialPrice: number): Promise<void>;
    getAllStocks(): Promise<Array<[string, StockData]>>;
    getPaperPortfolio(): Promise<[number, Array<[string, VirtualPosition]>]>;
    getPaperTradeHistory(): Promise<Array<PaperTrade>>;
    /**
     * / Paper Trading Functions
     */
    placePaperTrade(symbol: string, action: string, quantity: bigint): Promise<string | null>;
    processPriceChanges(): Promise<void>;
    updatePriceAsync(symbol: string, newPrice: number): Promise<void>;
}
