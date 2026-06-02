import { useMemo } from "react";
import type { PaperTrade, StockData, VirtualPosition } from "../types/trader";

// Simulated actor — the backend canister does not yet expose these trading methods.
// All stock data is generated client-side until bindgen produces the real interface.

const STOCK_SYMBOLS = [
  "AAPL",
  "TSLA",
  "MSFT",
  "NVDA",
  "AMZN",
  "GOOGL",
] as const;

const COMPANY_NAMES: Record<string, string> = {
  AAPL: "Apple Inc.",
  TSLA: "Tesla, Inc.",
  MSFT: "Microsoft Corporation",
  NVDA: "NVIDIA Corporation",
  AMZN: "Amazon.com, Inc.",
  GOOGL: "Alphabet Inc.",
};

const BASE_PRICES: Record<string, number> = {
  AAPL: 189.3,
  TSLA: 248.5,
  MSFT: 415.2,
  NVDA: 875.6,
  AMZN: 182.4,
  GOOGL: 172.1,
};

const MARKET_CAPS: Record<string, number> = {
  AAPL: 2950000000000,
  TSLA: 790000000000,
  MSFT: 3080000000000,
  NVDA: 2160000000000,
  AMZN: 1920000000000,
  GOOGL: 2150000000000,
};

const SECTORS: Record<string, string> = {
  AAPL: "Technology",
  TSLA: "Automotive",
  MSFT: "Technology",
  NVDA: "Semiconductors",
  AMZN: "Consumer Discretionary",
  GOOGL: "Communication Services",
};

function generatePriceHistory(
  basePrice: number,
): Array<{ timestamp: bigint; price: number }> {
  const points: Array<{ timestamp: bigint; price: number }> = [];
  const now = Date.now();
  let price = basePrice * (0.92 + Math.random() * 0.1);
  for (let i = 59; i >= 0; i--) {
    price = price * (0.997 + Math.random() * 0.006);
    points.push({
      timestamp: BigInt((now - i * 60_000) * 1_000_000),
      price: Math.round(price * 100) / 100,
    });
  }
  return points;
}

const _stockCache: Map<string, StockData> = new Map();

function getOrCreateStock(symbol: string): StockData {
  if (!_stockCache.has(symbol)) {
    const history = generatePriceHistory(BASE_PRICES[symbol] ?? 100);
    const currentPrice =
      history[history.length - 1]?.price ?? BASE_PRICES[symbol] ?? 100;
    _stockCache.set(symbol, {
      meta: {
        companyName: COMPANY_NAMES[symbol] ?? symbol,
        currentPrice,
        marketCap: MARKET_CAPS[symbol] ?? 0,
        sector: SECTORS[symbol] ?? "Equity",
      },
      priceHistory: history,
    });
  }
  // Tick the current price slightly each call to simulate live motion
  const stock = _stockCache.get(symbol)!;
  const prev = stock.meta.currentPrice;
  const newPrice =
    Math.round(prev * (0.999 + Math.random() * 0.002) * 100) / 100;
  const now = BigInt(Date.now() * 1_000_000);
  stock.meta.currentPrice = newPrice;
  stock.priceHistory = [
    ...stock.priceHistory.slice(-59),
    { timestamp: now, price: newPrice },
  ];
  return stock;
}

let _cashBalance = 100_000;
const _positions: Map<string, VirtualPosition> = new Map();
const _tradeHistory: PaperTrade[] = [];

export interface TraderActor {
  getAllStocks: () => Promise<Array<[string, StockData]>>;
  addStock: (
    symbol: string,
    companyName: string,
    sector: string,
    marketCap: number,
    initialPrice: number,
  ) => Promise<void>;
  getPaperPortfolio: () => Promise<[number, Array<[string, VirtualPosition]>]>;
  getPaperTradeHistory: () => Promise<PaperTrade[]>;
  placePaperTrade: (
    symbol: string,
    action: string,
    quantity: bigint,
  ) => Promise<string | null>;
  updatePriceAsync: (symbol: string, newPrice: number) => Promise<void>;
  processPriceChanges: () => Promise<void>;
}

function makeActor(): TraderActor {
  return {
    getAllStocks: async () => {
      return STOCK_SYMBOLS.map(
        (sym) => [sym, getOrCreateStock(sym)] as [string, StockData],
      );
    },
    getPaperPortfolio: async () => {
      const pos: Array<[string, VirtualPosition]> = [];
      for (const [sym, p] of _positions.entries()) {
        const stock = getOrCreateStock(sym);
        const currentPrice = stock.meta.currentPrice;
        const currentValue = Number(p.quantity) * currentPrice;
        const profitLoss = currentValue - Number(p.quantity) * p.avgCost;
        pos.push([sym, { ...p, currentValue, profitLoss }]);
      }
      return [_cashBalance, pos];
    },
    getPaperTradeHistory: async () => [..._tradeHistory],
    placePaperTrade: async (symbol, action, quantity) => {
      const stock = getOrCreateStock(symbol);
      const price = stock.meta.currentPrice;
      const total = Number(quantity) * price;
      if (action === "buy") {
        if (total > _cashBalance) return "Insufficient cash balance";
        _cashBalance -= total;
        const existing = _positions.get(symbol);
        if (existing) {
          const newQty = existing.quantity + quantity;
          const newAvg =
            (Number(existing.quantity) * existing.avgCost + total) /
            Number(newQty);
          _positions.set(symbol, {
            ...existing,
            quantity: newQty,
            avgCost: newAvg,
          });
        } else {
          _positions.set(symbol, {
            quantity,
            avgCost: price,
            currentValue: total,
            profitLoss: 0,
          });
        }
      } else {
        const existing = _positions.get(symbol);
        if (!existing || existing.quantity < quantity)
          return "Insufficient shares";
        const newQty = existing.quantity - quantity;
        _cashBalance += total;
        if (newQty === 0n) _positions.delete(symbol);
        else _positions.set(symbol, { ...existing, quantity: newQty });
      }
      _tradeHistory.push({
        symbol,
        action,
        quantity,
        price,
        totalValue: total,
        timestamp: BigInt(Date.now() * 1_000_000),
      });
      return null;
    },
    addStock: async (symbol, companyName, sector, marketCap, initialPrice) => {
      if (!_stockCache.has(symbol)) {
        const history = generatePriceHistory(initialPrice);
        const currentPrice = history[history.length - 1]?.price ?? initialPrice;
        _stockCache.set(symbol, {
          meta: { companyName, currentPrice, marketCap, sector },
          priceHistory: history,
        });
      }
    },
    updatePriceAsync: async () => {},
    processPriceChanges: async () => {},
  };
}

const _sharedActor = makeActor();

export function useActor(): { actor: TraderActor; isFetching: boolean } {
  const actor = useMemo(() => _sharedActor, []);
  return { actor, isFetching: false };
}
