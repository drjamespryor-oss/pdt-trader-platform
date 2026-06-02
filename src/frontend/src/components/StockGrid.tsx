import type { StockData } from "../types/trader";
import StockCard from "./StockCard";

interface StockGridProps {
  stocks: Array<[string, StockData]>;
  selectedStock: string | null;
  onSelectStock: (symbol: string) => void;
}

export default function StockGrid({
  stocks,
  selectedStock,
  onSelectStock,
}: StockGridProps) {
  if (stocks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          No stocks available. Add stocks to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Market Overview</h2>
        <span className="text-sm text-muted-foreground">
          {stocks.length} stocks
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {stocks.map(([symbol, data]) => (
          <StockCard
            key={symbol}
            symbol={symbol}
            data={data}
            isSelected={selectedStock === symbol}
            onClick={() => onSelectStock(symbol)}
          />
        ))}
      </div>
    </div>
  );
}
