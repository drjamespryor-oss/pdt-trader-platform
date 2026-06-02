import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw } from "lucide-react";
import { TRADING_DOMAINS } from "../types/trader";

function progressBarColor(score: number): string {
  if (score > 0.7) return "#22c55e"; // green-500 — bull trend
  if (score > 0.5) return "#f97316"; // orange-500
  return "#ef4444"; // red-500
}

function scoreTextColor(score: number): string {
  if (score > 0.7) return "text-bull";
  if (score > 0.5) return "text-[#f97316]";
  return "text-bear";
}

interface MyPortfolioTabProps {
  isLoading?: boolean;
  onRefresh?: () => void;
}

function SkeletonRow() {
  return (
    <div className="space-y-2.5">
      <div className="flex justify-between items-center">
        <Skeleton className="h-4 w-36 bg-muted" />
        <Skeleton className="h-4 w-10 bg-muted" />
      </div>
      <Skeleton className="h-2.5 w-full rounded-full bg-muted" />
      <Skeleton className="h-3.5 w-28 bg-muted" />
    </div>
  );
}

export function MyPortfolioTab({
  isLoading = false,
  onRefresh,
}: MyPortfolioTabProps) {
  return (
    <div data-ocid="my_portfolio.panel" className="py-4 space-y-5">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Trader Proficiency Breakdown
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Your current domain scores at a glance
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          data-ocid="my_portfolio.refresh_button"
          onClick={onRefresh}
          disabled={isLoading}
          className="gap-1.5 border-border/60 bg-secondary hover:bg-accent text-foreground"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Loading skeleton */}
      {isLoading ? (
        <div data-ocid="my_portfolio.loading_state" className="space-y-6">
          {Array.from({ length: 5 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton rows have no natural key
            <SkeletonRow key={i} />
          ))}
        </div>
      ) : (
        <div data-ocid="my_portfolio.list" className="space-y-6">
          {TRADING_DOMAINS.map((domain, index) => {
            const pct = Math.round(domain.proficiencyScore * 100);
            return (
              <div
                key={domain.domainName}
                data-ocid={`my_portfolio.item.${index + 1}`}
                className="space-y-2"
              >
                {/* Domain name + percentage — Flutter Row(mainAxisAlignment: spaceBetween) */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-medium text-foreground">
                    {domain.domainName}
                  </span>
                  <span
                    className={`text-sm font-bold tabular-nums ${scoreTextColor(domain.proficiencyScore)}`}
                  >
                    {pct}%
                  </span>
                </div>

                {/* Progress bar — Flutter LinearProgressIndicator, h=10px */}
                <div
                  role="progressbar"
                  tabIndex={0}
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${domain.domainName} proficiency`}
                  className="relative w-full rounded-full overflow-hidden"
                  style={{ height: "10px", backgroundColor: "#374151" }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: progressBarColor(
                        domain.proficiencyScore,
                      ),
                    }}
                  />
                </div>

                {/* Sessions metadata */}
                <p className="text-xs text-muted-foreground">
                  Sessions Completed:{" "}
                  <span className="font-medium text-foreground/80">
                    {domain.sessionsCompleted}
                  </span>
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
