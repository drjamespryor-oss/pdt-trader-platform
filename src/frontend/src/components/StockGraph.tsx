import { TrendingUp } from "lucide-react";
import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { StockData } from "../types/trader";

interface StockGraphProps {
  stockData?: StockData;
  symbol: string | null;
}

export default function StockGraph({ stockData, symbol }: StockGraphProps) {
  const chartData = useMemo(() => {
    if (!stockData || !stockData.priceHistory) return [];

    const history = stockData.priceHistory;

    return history.map((point) => {
      const date = new Date(Number(point.timestamp) / 1000000); // Convert nanoseconds to milliseconds
      return {
        time: date.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        price: point.price,
        timestamp: Number(point.timestamp),
      };
    });
  }, [stockData]);

  const priceRange = useMemo(() => {
    if (chartData.length === 0) return { min: 0, max: 100 };
    const prices = chartData.map((d) => d.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const padding = (max - min) * 0.1;
    return {
      min: Math.floor(min - padding),
      max: Math.ceil(max + padding),
    };
  }, [chartData]);

  const isPositiveTrend = useMemo(() => {
    if (chartData.length < 2) return true;
    return chartData[chartData.length - 1].price >= chartData[0].price;
  }, [chartData]);

  if (!symbol || !stockData) {
    return (
      <div className="w-full h-[400px] md:h-[500px] rounded-lg border border-border bg-card/80 backdrop-blur-sm flex items-center justify-center">
        <div className="text-center space-y-3">
          <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto" />
          <p className="text-muted-foreground">
            Select a stock to view its live chart
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{symbol}</h2>
          <p className="text-sm text-muted-foreground">
            {stockData.meta.companyName}
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold">
            ${stockData.meta.currentPrice.toFixed(2)}
          </div>
          <div
            className={`text-sm font-medium ${isPositiveTrend ? "text-bull" : "text-bear"}`}
          >
            {stockData.meta.sector}
          </div>
        </div>
      </div>

      <div className="w-full h-[400px] md:h-[500px] rounded-lg border border-border bg-card/80 backdrop-blur-sm p-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="oklch(0.75 0.28 142)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="oklch(0.75 0.28 142)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.28 0 0)"
              opacity={0.3}
            />
            <XAxis
              dataKey="time"
              stroke="oklch(0.65 0 0)"
              tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
              tickLine={{ stroke: "oklch(0.28 0 0)" }}
            />
            <YAxis
              domain={[priceRange.min, priceRange.max]}
              stroke="oklch(0.65 0 0)"
              tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
              tickLine={{ stroke: "oklch(0.28 0 0)" }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.19 0 0)",
                border: "1px solid oklch(0.28 0 0)",
                borderRadius: "8px",
                color: "oklch(0.95 0 0)",
              }}
              formatter={(value: number) => [`$${value.toFixed(2)}`, "Price"]}
              labelStyle={{ color: "oklch(0.65 0 0)" }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="oklch(0.75 0.28 142)"
              strokeWidth={2}
              fill="url(#colorPrice)"
              animationDuration={300}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
