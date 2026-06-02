// ── Stock / Paper-Trading types (local — backend has no generated bindings) ──

export interface PricePoint {
  timestamp: bigint;
  price: number;
}

export interface StockMeta {
  companyName: string;
  currentPrice: number;
  marketCap: number;
  sector: string;
}

export interface StockData {
  meta: StockMeta;
  priceHistory: PricePoint[];
}

export interface VirtualPosition {
  quantity: bigint;
  avgCost: number;
  currentValue: number;
  profitLoss: number;
}

export interface PaperTrade {
  symbol: string;
  action: string;
  quantity: bigint;
  price: number;
  totalValue: number;
  timestamp: bigint;
}

// ── Trader / ClassTrack types ──

export interface DomainProficiency {
  domainName: string;
  proficiencyScore: number;
  sessionsCompleted: number;
  skills: string[];
}

export const TRADING_DOMAINS: DomainProficiency[] = [
  {
    domainName: "Technical Analysis",
    proficiencyScore: 0.85,
    sessionsCompleted: 12,
    skills: ["Candlestick Patterns", "Moving Averages", "RSI & MACD"],
  },
  {
    domainName: "Risk Management",
    proficiencyScore: 0.72,
    sessionsCompleted: 8,
    skills: ["Position Sizing", "Stop Loss Strategy", "Portfolio Hedging"],
  },
  {
    domainName: "Options Trading",
    proficiencyScore: 0.45,
    sessionsCompleted: 5,
    skills: ["Call & Put Options", "Greeks Explained", "Spreads"],
  },
  {
    domainName: "Chart Patterns",
    proficiencyScore: 0.68,
    sessionsCompleted: 10,
    skills: ["Head & Shoulders", "Double Top/Bottom", "Wedges"],
  },
  {
    domainName: "Fundamental Analysis",
    proficiencyScore: 0.55,
    sessionsCompleted: 7,
    skills: ["Earnings Analysis", "P/E Ratios", "Sector Analysis"],
  },
];

// ── Pit Simulation types ──

export interface PitOrder {
  id: string;
  side: "bid" | "ask";
  price: number;
  quantity: number;
  traderType: string;
  timestamp: number;
  filled: boolean;
}

// ── Trader Persona types ──

export interface TraderPersona {
  id: string;
  name: string;
  description: string;
  strategy: string;
  riskLevel: "high" | "medium" | "low";
  maxPositionSize: number;
  preferredHoldTime: string;
  mechanics: string;
}

export const TRADER_PERSONAS: TraderPersona[] = [
  {
    id: "floor-broker",
    name: "Floor Broker",
    description:
      "Carries out trades on behalf of clients according to orders given by them. Works as a salaried employee or independent professional receiving commissions.",
    strategy:
      "Execute client orders with minimal discretion, focusing on best execution price.",
    riskLevel: "low",
    maxPositionSize: 10000,
    preferredHoldTime: "Intraday",
    mechanics:
      "Receives orders from account executives, executes in the pit via open outcry, records trades separately for confirmation.",
  },
  {
    id: "scalper",
    name: "Scalper",
    description:
      "Independent trader who looks for temporary imbalances in order flow to earn quick profits. Provides liquidity and depth to the market.",
    strategy:
      "Capture small price movements by buying at the bid and selling at the ask rapidly.",
    riskLevel: "medium",
    maxPositionSize: 500,
    preferredHoldTime: "Seconds to minutes",
    mechanics:
      "Holds limited-size positions to reduce downside risk, purchases at bid price and sells at asking price for predictable immediacy.",
  },
  {
    id: "position-trader",
    name: "Position Trader",
    description:
      "Takes larger positions than a scalper and holds them for longer periods. Must ensure higher profit margins due to greater risk.",
    strategy:
      "Hold significant positions over days or weeks to capture larger price swings.",
    riskLevel: "high",
    maxPositionSize: 50000,
    preferredHoldTime: "Days to weeks",
    mechanics:
      "Trades on the floor to save brokerage fees and access information more readily. Lower turnover results in greater risk exposure.",
  },
  {
    id: "spreader",
    name: "Spreader",
    description:
      "Takes opposing or offsetting positions in two or more related commodities. Creates interlinkages between prices in related markets.",
    strategy:
      "Profit from price differentials between related markets, maturities, or instruments.",
    riskLevel: "medium",
    maxPositionSize: 20000,
    preferredHoldTime: "Varies by spread",
    mechanics:
      "Spread between different maturities, cash vs futures markets, options vs futures, or different commodity types to increase liquidity.",
  },
  {
    id: "hedger",
    name: "Hedger",
    description:
      "Floor trader who represents a commercial firm. Reduces risk by taking opposite positions in related markets.",
    strategy:
      "Offset existing commercial exposure by taking opposite positions in futures or options markets.",
    riskLevel: "low",
    maxPositionSize: 100000,
    preferredHoldTime: "Weeks to months",
    mechanics:
      "Represents commercial firms on the floor, taking positions opposite to their physical market exposure to lock in prices and reduce risk.",
  },
  {
    id: "specialist",
    name: "Specialist",
    description:
      "A floor broker's broker and dealer. Allows floor brokers to execute orders for assets traded at specific remote locations.",
    strategy:
      "Facilitate order execution for floor brokers at specific trading posts and maintain orderly markets.",
    riskLevel: "medium",
    maxPositionSize: 25000,
    preferredHoldTime: "Intraday",
    mechanics:
      "Acts as intermediary when floor brokers operate from specific trading locations, enabling execution for remotely traded assets.",
  },
];
