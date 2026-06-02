import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { PitOrder, TraderPersona } from "@/types/trader";
import { TRADER_PERSONAS } from "@/types/trader";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Briefcase,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const STOCK_SYMBOLS = [
  "AAPL",
  "GOOGL",
  "MSFT",
  "TSLA",
  "AMZN",
  "NVDA",
  "META",
  "NFLX",
];

const BASE_PRICES: Record<string, number> = {
  AAPL: 175.5,
  GOOGL: 140.25,
  MSFT: 380.75,
  TSLA: 245.3,
  AMZN: 155.8,
  NVDA: 495.2,
  META: 320.1,
  NFLX: 445.6,
};

function generateMockOrder(): PitOrder {
  const symbol =
    STOCK_SYMBOLS[Math.floor(Math.random() * STOCK_SYMBOLS.length)];
  const basePrice = BASE_PRICES[symbol];
  const side = Math.random() > 0.5 ? "bid" : "ask";
  const priceOffset = (Math.random() - 0.5) * (basePrice * 0.02);
  const price = Number((basePrice + priceOffset).toFixed(2));
  const quantity = Math.floor(Math.random() * 500) + 10;
  const persona =
    TRADER_PERSONAS[Math.floor(Math.random() * TRADER_PERSONAS.length)];

  return {
    id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    side,
    price,
    quantity,
    traderType: persona.name,
    timestamp: Date.now(),
    filled: Math.random() > 0.7,
  };
}

const RISK_ICONS: Record<string, React.ReactNode> = {
  high: <TrendingUp className="w-3 h-3" />,
  medium: <BarChart3 className="w-3 h-3" />,
  low: <Shield className="w-3 h-3" />,
};

const RISK_BADGE_STYLES: Record<string, string> = {
  high: "bg-destructive/15 text-destructive border-destructive/30",
  medium: "bg-accent/15 text-accent-foreground border-accent/30",
  low: "bg-bull/15 text-bull border-bull/30",
};

export function TradingFloorTab() {
  const [activePersona, setActivePersona] = useState<TraderPersona>(
    TRADER_PERSONAS[0],
  );
  const [orders, setOrders] = useState<PitOrder[]>([]);
  const [bidPrice, setBidPrice] = useState("");
  const [bidQty, setBidQty] = useState("");
  const [askPrice, setAskPrice] = useState("");
  const [askQty, setAskQty] = useState("");

  useEffect(() => {
    const initial: PitOrder[] = [];
    for (let i = 0; i < 12; i++) {
      initial.push(generateMockOrder());
    }
    setOrders(initial);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((prev) => {
        const newOrder = generateMockOrder();
        const updated = [newOrder, ...prev];
        return updated.length > 12 ? updated.slice(0, 12) : updated;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const handlePlaceBid = useCallback(() => {
    const price = Number.parseFloat(bidPrice);
    const qty = Number.parseInt(bidQty, 10);
    if (Number.isNaN(price) || Number.isNaN(qty) || price <= 0 || qty <= 0) {
      toast.error("Please enter a valid price and quantity");
      return;
    }
    if (qty > activePersona.maxPositionSize) {
      toast.error(
        `Max position size for ${activePersona.name} is ${activePersona.maxPositionSize.toLocaleString()}`,
      );
      return;
    }
    const order: PitOrder = {
      id: `user-${Date.now()}`,
      side: "bid",
      price,
      quantity: qty,
      traderType: activePersona.name,
      timestamp: Date.now(),
      filled: false,
    };
    setOrders((prev) => [order, ...prev].slice(0, 12));
    toast.success(
      `Bid placed: ${qty.toLocaleString()} shares @ ${price.toFixed(2)}`,
    );
    setBidPrice("");
    setBidQty("");
  }, [bidPrice, bidQty, activePersona]);

  const handlePlaceAsk = useCallback(() => {
    const price = Number.parseFloat(askPrice);
    const qty = Number.parseInt(askQty, 10);
    if (Number.isNaN(price) || Number.isNaN(qty) || price <= 0 || qty <= 0) {
      toast.error("Please enter a valid price and quantity");
      return;
    }
    if (qty > activePersona.maxPositionSize) {
      toast.error(
        `Max position size for ${activePersona.name} is ${activePersona.maxPositionSize.toLocaleString()}`,
      );
      return;
    }
    const order: PitOrder = {
      id: `user-${Date.now()}`,
      side: "ask",
      price,
      quantity: qty,
      traderType: activePersona.name,
      timestamp: Date.now(),
      filled: false,
    };
    setOrders((prev) => [order, ...prev].slice(0, 12));
    toast.success(
      `Ask placed: ${qty.toLocaleString()} shares @ ${price.toFixed(2)}`,
    );
    setAskPrice("");
    setAskQty("");
  }, [askPrice, askQty, activePersona]);

  return (
    <div className="space-y-6" data-ocid="trading_floor.page">
      {/* Persona Selector */}
      <section data-ocid="trading_floor.persona_section">
        <h2 className="text-lg font-semibold text-foreground mb-3">
          Select Your Trader Persona
        </h2>
        <div className="trader-persona-select">
          {TRADER_PERSONAS.map((persona) => (
            <button
              key={persona.id}
              data-ocid={`trading_floor.persona_card.${persona.id}`}
              type="button"
              onClick={() => setActivePersona(persona)}
              className={`trader-card trader-card-risk-${persona.riskLevel} text-left w-full ${
                activePersona.id === persona.id
                  ? "ring-2 ring-bull bg-card/80"
                  : ""
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-sm text-foreground">
                  {persona.name}
                </h3>
                <Badge
                  variant="outline"
                  className={`text-[10px] px-1.5 py-0 ${RISK_BADGE_STYLES[persona.riskLevel]}`}
                >
                  <span className="flex items-center gap-1">
                    {RISK_ICONS[persona.riskLevel]}
                    <span className="capitalize">{persona.riskLevel}</span>
                  </span>
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                {persona.description}
              </p>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground">
                  Max: {persona.maxPositionSize.toLocaleString()}
                </span>
                <span className="text-muted-foreground">
                  {persona.preferredHoldTime}
                </span>
              </div>
              <Button
                size="sm"
                variant={
                  activePersona.id === persona.id ? "default" : "outline"
                }
                className="w-full mt-2 text-xs h-8"
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePersona(persona);
                }}
                data-ocid={`trading_floor.persona_select_button.${persona.id}`}
              >
                {activePersona.id === persona.id ? "Active" : "Select"}
              </Button>
            </button>
          ))}
        </div>
      </section>

      {/* Pit Simulator */}
      <section data-ocid="trading_floor.pit_section">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="w-4 h-4 text-bull" />
              Pit Simulator — Live Order Stream
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="pit-scroll-container">
              <ScrollArea className="h-full">
                <div className="space-y-0">
                  {orders.map((order, index) => (
                    <div
                      key={order.id}
                      data-ocid={`trading_floor.pit_order.item.${index + 1}`}
                      className={`pit-order-item ${
                        order.side === "bid" ? "pit-order-bid" : "pit-order-ask"
                      } ${order.filled ? "opacity-50" : "opacity-100"}`}
                      style={
                        index === 0
                          ? {
                              animation: "pitFadeIn 0.4s ease-out",
                            }
                          : undefined
                      }
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {order.side === "bid" ? (
                          <ArrowUp className="w-3 h-3 shrink-0" />
                        ) : (
                          <ArrowDown className="w-3 h-3 shrink-0" />
                        )}
                        <span className="font-bold uppercase shrink-0">
                          {order.side}
                        </span>
                        <span className="text-muted-foreground truncate">
                          ${order.price.toFixed(2)}
                        </span>
                        <span className="text-muted-foreground shrink-0">
                          × {order.quantity.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-muted-foreground hidden sm:inline">
                          {order.traderType}
                        </span>
                        {order.filled && (
                          <Badge
                            variant="secondary"
                            className="text-[10px] bg-bull/20 text-bull border-bull/30"
                          >
                            FILLED
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Order Entry */}
      <section data-ocid="trading_floor.order_entry_section">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-bull" />
              Order Entry — {activePersona.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bid Panel */}
              <div className="space-y-3" data-ocid="trading_floor.bid_panel">
                <div className="flex items-center gap-2 mb-1">
                  <ArrowUp className="w-4 h-4 text-bull" />
                  <h3 className="font-semibold text-sm text-bull">Place Bid</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="bid-price" className="text-xs">
                      Price ($)
                    </Label>
                    <Input
                      id="bid-price"
                      type="number"
                      step="0.01"
                      min={40}
                      max={450}
                      placeholder="175.50"
                      value={bidPrice}
                      onChange={(e) => setBidPrice(e.target.value)}
                      data-ocid="trading_floor.bid_price.input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bid-qty" className="text-xs">
                      Quantity
                    </Label>
                    <Input
                      id="bid-qty"
                      type="number"
                      min={1}
                      max={activePersona.maxPositionSize}
                      placeholder={`Max ${activePersona.maxPositionSize.toLocaleString()}`}
                      value={bidQty}
                      onChange={(e) => setBidQty(e.target.value)}
                      data-ocid="trading_floor.bid_qty.input"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Hold time: {activePersona.preferredHoldTime} • Max:{" "}
                  {activePersona.maxPositionSize.toLocaleString()} shares
                </p>
                <Button
                  className="w-full bg-bull hover:bg-bull/90"
                  onClick={handlePlaceBid}
                  data-ocid="trading_floor.place_bid.button"
                >
                  Place Bid
                </Button>
              </div>

              {/* Ask Panel */}
              <div className="space-y-3" data-ocid="trading_floor.ask_panel">
                <div className="flex items-center gap-2 mb-1">
                  <ArrowDown className="w-4 h-4 text-bear" />
                  <h3 className="font-semibold text-sm text-bear">Place Ask</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="ask-price" className="text-xs">
                      Price ($)
                    </Label>
                    <Input
                      id="ask-price"
                      type="number"
                      step="0.01"
                      min={40}
                      max={450}
                      placeholder="175.50"
                      value={askPrice}
                      onChange={(e) => setAskPrice(e.target.value)}
                      data-ocid="trading_floor.ask_price.input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ask-qty" className="text-xs">
                      Quantity
                    </Label>
                    <Input
                      id="ask-qty"
                      type="number"
                      min={1}
                      max={activePersona.maxPositionSize}
                      placeholder={`Max ${activePersona.maxPositionSize.toLocaleString()}`}
                      value={askQty}
                      onChange={(e) => setAskQty(e.target.value)}
                      data-ocid="trading_floor.ask_qty.input"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Strategy: {activePersona.strategy}
                </p>
                <Button
                  variant="outline"
                  className="w-full border-bear text-bear hover:bg-bear/10"
                  onClick={handlePlaceAsk}
                  data-ocid="trading_floor.place_ask.button"
                >
                  Place Ask
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <style>{`
        @keyframes pitFadeIn {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
