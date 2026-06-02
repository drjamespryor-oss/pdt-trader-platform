import * as Tabs from "@radix-ui/react-tabs";
import { Activity, BookOpen, FolderOpen, PieChart } from "lucide-react";
import { useState } from "react";
import { useGetAllStocks } from "../hooks/useQueries";
import type { StockData } from "../types/trader";
import Footer from "./Footer";
import Header from "./Header";
import { LearnTab } from "./LearnTab";
import { MyPortfolioTab } from "./MyPortfolioTab";
import PortfolioDashboard from "./PortfolioDashboard";
import StockGraph from "./StockGraph";
import StockGrid from "./StockGrid";
import { TradingFloorTab } from "./TradingFloorTab";
import { YourPortfolioTab } from "./YourPortfolioTab";

interface DashboardLayoutProps {
  activeTab: "your-portfolio" | "my-portfolio" | "trading-floor" | "learn";
  onTabChange: (
    tab: "your-portfolio" | "my-portfolio" | "trading-floor" | "learn",
  ) => void;
}

export default function DashboardLayout({
  activeTab,
  onTabChange,
}: DashboardLayoutProps) {
  const stocksQuery = useGetAllStocks();
  const stocks = stocksQuery.data as Array<[string, StockData]> | undefined;
  const isLoading = stocksQuery.isLoading;
  const error = stocksQuery.error;
  const refetch = stocksQuery.refetch;
  const [selectedStock, setSelectedStock] = useState<string | null>(null);

  const selectedStockData = stocks?.find(
    ([symbol]) => symbol === selectedStock,
  )?.[1];

  const errorMessage = error ? String(error) : null;
  const showSpinner = isLoading && !stocks?.length;

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background image with overlay */}
      <div
        className="fixed inset-0 z-0 opacity-10"
        style={{
          backgroundImage:
            "url(/assets/generated/dashboard-bg.dim_1920x1080.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-background via-background to-darker-bg" />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <main className="flex-1 container mx-auto px-4 py-6 md:py-8">
          <Tabs.Root
            value={activeTab}
            onValueChange={(value) =>
              onTabChange(
                value as
                  | "your-portfolio"
                  | "my-portfolio"
                  | "trading-floor"
                  | "learn",
              )
            }
            data-ocid="dashboard.tabs"
          >
            {/* Tab bar */}
            <Tabs.List
              data-ocid="dashboard.tab_list"
              className="flex items-center gap-1 border-b border-border/60 mb-6"
              aria-label="Dashboard sections"
            >
              <Tabs.Trigger
                value="your-portfolio"
                data-ocid="dashboard.your_portfolio.tab"
                className="tab-indicator tab-indicator-inactive data-[state=active]:tab-indicator-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-t flex items-center gap-2"
              >
                <FolderOpen className="w-4 h-4" />
                Your Portfolio
              </Tabs.Trigger>
              <Tabs.Trigger
                value="my-portfolio"
                data-ocid="dashboard.my_portfolio.tab"
                className="tab-indicator tab-indicator-inactive data-[state=active]:tab-indicator-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-t flex items-center gap-2"
              >
                <PieChart className="w-4 h-4" />
                My Portfolio
              </Tabs.Trigger>
              <Tabs.Trigger
                value="trading-floor"
                data-ocid="dashboard.trading_floor.tab"
                className="tab-indicator tab-indicator-inactive data-[state=active]:tab-indicator-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-t flex items-center gap-2"
              >
                <Activity className="w-4 h-4" />
                Trading Floor
              </Tabs.Trigger>
              <Tabs.Trigger
                value="learn"
                data-ocid="dashboard.learn.tab"
                className="tab-indicator tab-indicator-inactive data-[state=active]:tab-indicator-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-t flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Learn
              </Tabs.Trigger>
            </Tabs.List>

            {/* Your Portfolio — full trading dashboard */}
            <Tabs.Content
              value="your-portfolio"
              data-ocid="dashboard.your_portfolio.panel"
            >
              {showSpinner ? (
                <div
                  data-ocid="dashboard.your_portfolio.loading_state"
                  className="flex items-center justify-center h-96"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-full border-2 border-bull/30 border-t-bull animate-spin" />
                    <p className="text-muted-foreground text-sm">
                      Loading market data...
                    </p>
                  </div>
                </div>
              ) : errorMessage ? (
                <div
                  data-ocid="dashboard.your_portfolio.error_state"
                  className="flex items-center justify-center h-96"
                >
                  <p className="text-destructive text-base">{errorMessage}</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="w-full">
                    <PortfolioDashboard />
                  </div>
                  <div className="w-full">
                    <StockGraph
                      stockData={selectedStockData}
                      symbol={selectedStock}
                    />
                  </div>
                  <div className="w-full">
                    <StockGrid
                      stocks={stocks || []}
                      selectedStock={selectedStock}
                      onSelectStock={setSelectedStock}
                    />
                  </div>
                </div>
              )}
            </Tabs.Content>

            {/* My Portfolio — ClassTrack proficiency views */}
            <Tabs.Content
              value="my-portfolio"
              data-ocid="dashboard.my_portfolio.panel"
            >
              {showSpinner ? (
                <div
                  data-ocid="dashboard.my_portfolio.loading_state"
                  className="flex items-center justify-center h-96"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-full border-2 border-bull/30 border-t-bull animate-spin" />
                    <p className="text-muted-foreground text-sm">
                      Loading portfolio data...
                    </p>
                  </div>
                </div>
              ) : errorMessage ? (
                <div
                  data-ocid="dashboard.my_portfolio.error_state"
                  className="flex items-center justify-center h-96"
                >
                  <p className="text-destructive text-base">{errorMessage}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <MyPortfolioTab isLoading={isLoading} onRefresh={refetch} />
                  <YourPortfolioTab onRefresh={refetch} />
                </div>
              )}
            </Tabs.Content>

            {/* Trading Floor — pit simulation */}
            <Tabs.Content
              value="trading-floor"
              data-ocid="dashboard.trading_floor.panel"
            >
              <TradingFloorTab />
            </Tabs.Content>

            {/* Learn — reference & education */}
            <Tabs.Content value="learn" data-ocid="dashboard.learn.panel">
              <LearnTab />
            </Tabs.Content>
          </Tabs.Root>
        </main>

        <Footer />
      </div>
    </div>
  );
}
