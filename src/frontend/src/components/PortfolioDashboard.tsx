import {
  DollarSign,
  History,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import {
  useGetAllStocks,
  usePaperPortfolio,
  usePaperTradeHistory,
} from "../hooks/useQueries";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

export default function PortfolioDashboard() {
  const { data: portfolioData } = usePaperPortfolio();
  const { data: tradeHistory } = usePaperTradeHistory();
  const { data: stocks } = useGetAllStocks();

  const [cashBalance, positions] = portfolioData || [0, []];

  // Calculate total portfolio value
  const totalPositionValue = positions.reduce(
    (sum, [_, position]) => sum + position.currentValue,
    0,
  );
  const totalPortfolioValue = cashBalance + totalPositionValue;
  const totalProfitLoss = positions.reduce(
    (sum, [_, position]) => sum + position.profitLoss,
    0,
  );
  const totalProfitLossPercent =
    totalPositionValue > 0
      ? (totalProfitLoss / (totalPositionValue - totalProfitLoss)) * 100
      : 0;

  // Get recent trades (last 5)
  const recentTrades = tradeHistory?.slice(-5).reverse() || [];

  // Get stock names for display
  const getStockName = (symbol: string) => {
    const stock = stocks?.find(([s]) => s === symbol);
    return stock?.[1].meta.companyName || symbol;
  };

  return (
    <div className="space-y-4">
      {/* Portfolio Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Cash Balance */}
        <Card className="bg-card/80 border-border hover:border-bull/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Cash Balance
            </CardTitle>
            <Wallet className="h-4 w-4 text-bull" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${cashBalance.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Available to trade
            </p>
          </CardContent>
        </Card>

        {/* Total Portfolio Value */}
        <Card className="bg-card/80 border-border hover:border-bull/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Portfolio Value
            </CardTitle>
            <DollarSign className="h-4 w-4 text-bull" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${totalPortfolioValue.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Total assets</p>
          </CardContent>
        </Card>

        {/* Position Value */}
        <Card className="bg-card/80 border-border hover:border-bull/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Position Value
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-bull" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${totalPositionValue.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Current holdings
            </p>
          </CardContent>
        </Card>

        {/* Total P/L */}
        <Card className="bg-card/80 border-border hover:border-bull/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total P/L
            </CardTitle>
            {totalProfitLoss >= 0 ? (
              <TrendingUp className="h-4 w-4 text-bull" />
            ) : (
              <TrendingDown className="h-4 w-4 text-bear" />
            )}
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${totalProfitLoss >= 0 ? "text-bull" : "text-bear"}`}
            >
              {totalProfitLoss >= 0 ? "+" : ""}${totalProfitLoss.toFixed(2)}
            </div>
            <p
              className={`text-xs font-medium mt-1 ${totalProfitLoss >= 0 ? "text-bull" : "text-bear"}`}
            >
              {totalProfitLoss >= 0 ? "+" : ""}
              {totalProfitLossPercent.toFixed(2)}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Positions and Recent Trades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Current Positions */}
        <Card className="bg-card/80 border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Current Positions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px] pr-4">
              {positions.length === 0 ? (
                <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                  No positions yet. Start trading!
                </div>
              ) : (
                <div className="space-y-3">
                  {positions.map(([symbol, position]) => {
                    if (position.quantity === 0n) return null;
                    const profitLossPercent =
                      position.avgCost > 0
                        ? (position.profitLoss /
                            (position.avgCost * Number(position.quantity))) *
                          100
                        : 0;
                    return (
                      <div
                        key={symbol}
                        className="p-3 rounded-lg bg-background/50 border border-border/50"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="font-bold text-sm">{symbol}</div>
                            <div className="text-xs text-muted-foreground">
                              {getStockName(symbol)}
                            </div>
                          </div>
                          <div
                            className={`text-sm font-semibold ${position.profitLoss >= 0 ? "text-bull" : "text-bear"}`}
                          >
                            {position.profitLoss >= 0 ? "+" : ""}$
                            {position.profitLoss.toFixed(2)}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-muted-foreground">Qty:</span>
                            <span className="ml-1 font-medium">
                              {position.quantity.toString()}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">
                              Avg Cost:
                            </span>
                            <span className="ml-1 font-medium">
                              ${position.avgCost.toFixed(2)}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">
                              Value:
                            </span>
                            <span className="ml-1 font-medium">
                              ${position.currentValue.toFixed(2)}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">P/L:</span>
                            <span
                              className={`ml-1 font-medium ${position.profitLoss >= 0 ? "text-bull" : "text-bear"}`}
                            >
                              {position.profitLoss >= 0 ? "+" : ""}
                              {profitLossPercent.toFixed(2)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Recent Trades */}
        <Card className="bg-card/80 border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <History className="h-5 w-5" />
              Recent Trades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px] pr-4">
              {recentTrades.length === 0 ? (
                <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                  No trades yet
                </div>
              ) : (
                <div className="space-y-3">
                  {recentTrades.map((trade) => {
                    const date = new Date(Number(trade.timestamp) / 1000000);
                    return (
                      <div
                        key={trade.timestamp.toString()}
                        className="p-3 rounded-lg bg-background/50 border border-border/50"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm">
                                {trade.symbol}
                              </span>
                              <span
                                className={`text-xs font-semibold px-2 py-0.5 rounded ${
                                  trade.action === "buy"
                                    ? "bg-bull/20 text-bull"
                                    : "bg-bear/20 text-bear"
                                }`}
                              >
                                {trade.action.toUpperCase()}
                              </span>
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {date.toLocaleDateString()}{" "}
                              {date.toLocaleTimeString()}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-semibold">
                              ${trade.totalValue.toFixed(2)}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>
                            {trade.quantity.toString()} shares @ $
                            {trade.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
