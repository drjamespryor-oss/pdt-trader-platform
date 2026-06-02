import { TrendingUp } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-20">
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-bull to-primary flex items-center justify-center shadow-bull-glow">
              <TrendingUp className="w-6 h-6 md:w-7 md:h-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                PDT <span className="text-bull">Trader</span>
              </h1>
              <p className="text-xs md:text-sm text-muted-foreground">
                Professional Day Trading Platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50">
              <div className="w-2 h-2 rounded-full bg-bull animate-pulse-bull" />
              <span className="text-sm text-muted-foreground">Live Market</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
