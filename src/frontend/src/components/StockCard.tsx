import { TrendingDown, TrendingUp } from "lucide-react";
import { useState } from "react";
import { usePaperPortfolio } from "../hooks/useQueries";
import type { StockData } from "../types/trader";
import TradeModal from "./TradeModal";
import { Button } from "./ui/button";

interface StockCardProps {
  symbol: string;
  data: StockData;
  isSelected: boolean;
  onClick: () => void;
}

export default function StockCard({
  symbol,
  data,
  isSelected,
  onClick,
}: StockCardProps) {
  const { meta, priceHistory } = data;
  const currentPrice = meta.currentPrice;
  const { data: portfolioData } = usePaperPortfolio();
  const [cashBalance, positions] = portfolioData || [0, []];

  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [tradeAction, setTradeAction] = useState<"buy" | "sell">("buy");

  // Calculate price change
  const previousPrice =
    priceHistory.length > 1 ? priceHistory[1].price : currentPrice;
  const priceChange = currentPrice - previousPrice;
  const priceChangePercent =
    previousPrice !== 0 ? (priceChange / previousPrice) * 100 : 0;
  const isPositive = priceChange >= 0;

  // Get owned shares for this stock
  const ownedShares =
    positions.find(([s]) => s === symbol)?.[1]?.quantity || 0n;

  const handleBuyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTradeAction("buy");
    setIsTradeModalOpen(true);
  };

  const handleSellClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTradeAction("sell");
    setIsTradeModalOpen(true);
  };

  return (
    <>
      <div
        className={`
          w-full text-left p-5 rounded-lg border transition-all duration-300
          ${
            isSelected
              ? "bg-card border-bull shadow-bull-glow"
              : "bg-card/80 border-border hover:border-bull/50"
          }
        `}
      >
        <button type="button" onClick={onClick} className="w-full text-left">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold tracking-tight">{symbol}</h3>
                {isPositive && (
                  <img
                    src="/assets/generated/bull-icon.dim_64x64.png"
                    alt="Bull trend"
                    className="w-5 h-5 opacity-80"
                  />
                )}
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1">
                {meta.companyName}
              </p>
            </div>

            <div
              className={`p-2 rounded-lg ${isPositive ? "bg-bull/10" : "bg-bear/10"}`}
            >
              {isPositive ? (
                <TrendingUp className="w-5 h-5 text-bull" />
              ) : (
                <TrendingDown className="w-5 h-5 text-bear" />
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">
                ${currentPrice.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`text-sm font-semibold ${isPositive ? "text-bull" : "text-bear"}`}
              >
                {isPositive ? "+" : ""}
                {priceChange.toFixed(2)}
              </span>
              <span
                className={`text-xs font-medium ${isPositive ? "text-bull" : "text-bear"}`}
              >
                ({isPositive ? "+" : ""}
                {priceChangePercent.toFixed(2)}%)
              </span>
            </div>

            <div className="pt-2 border-t border-border/50">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Market Cap</span>
                <span className="font-medium">
                  ${(meta.marketCap / 1000000000).toFixed(2)}B
                </span>
              </div>
            </div>
          </div>
        </button>

        {/* Trade Buttons */}
        <div className="flex gap-2 mt-4 pt-3 border-t border-border/50">
          <Button
            onClick={handleBuyClick}
            className="flex-1 bg-bull hover:bg-bull/90 text-white font-semibold"
            size="sm"
          >
            Buy
          </Button>
          <Button
            onClick={handleSellClick}
            className="flex-1 bg-bear hover:bg-bear/90 text-white font-semibold"
            size="sm"
            disabled={ownedShares === 0n}
          >
            Sell
          </Button>
        </div>
      </div>

      <TradeModal
        isOpen={isTradeModalOpen}
        onClose={() => setIsTradeModalOpen(false)}
        symbol={symbol}
        companyName={meta.companyName}
        currentPrice={currentPrice}
        action={tradeAction}
        availableCash={cashBalance}
        ownedShares={ownedShares}
      />
    </>
  );
}
