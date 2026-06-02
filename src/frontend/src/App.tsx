import { useState } from "react";
import { useEffect } from "react";
import DashboardLayout from "./components/DashboardLayout";
import { Toaster } from "./components/ui/sonner";
import { useActor } from "./hooks/useActor";

function AppContent() {
  const { actor } = useActor();
  const [activeTab, setActiveTab] = useState<
    "your-portfolio" | "my-portfolio" | "trading-floor" | "learn"
  >("your-portfolio");

  useEffect(() => {
    const initializeStocks = async () => {
      if (!actor) return;

      try {
        const existingStocks = await actor.getAllStocks();
        if (existingStocks.length === 0) {
          // Initialize with demo stocks
          await actor.addStock(
            "AAPL",
            "Apple Inc.",
            "Technology",
            2800000000000,
            175.5,
          );
          await actor.addStock(
            "GOOGL",
            "Alphabet Inc.",
            "Technology",
            1700000000000,
            140.25,
          );
          await actor.addStock(
            "MSFT",
            "Microsoft Corporation",
            "Technology",
            2500000000000,
            380.75,
          );
          await actor.addStock(
            "TSLA",
            "Tesla Inc.",
            "Automotive",
            800000000000,
            245.3,
          );
          await actor.addStock(
            "AMZN",
            "Amazon.com Inc.",
            "E-commerce",
            1500000000000,
            155.8,
          );
          await actor.addStock(
            "NVDA",
            "NVIDIA Corporation",
            "Technology",
            1200000000000,
            495.2,
          );
        }
      } catch (error) {
        console.error("Failed to initialize stocks:", error);
      }
    };

    initializeStocks();
  }, [actor]);

  return (
    <>
      <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab} />
      <Toaster />
    </>
  );
}

export default function App() {
  return <AppContent />;
}
