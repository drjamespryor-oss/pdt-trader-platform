import { Button } from "@/components/ui/button";
import { BookOpen, Bookmark, ChevronRight, RefreshCw } from "lucide-react";
import { useState } from "react";
import { type DomainProficiency, TRADING_DOMAINS } from "../types/trader";

function scoreBadgeClass(score: number): string {
  if (score > 0.7)
    return "bg-[oklch(0.75_0.28_142/0.15)] text-[oklch(0.75_0.28_142)] border border-[oklch(0.75_0.28_142/0.3)]";
  if (score >= 0.5)
    return "bg-[oklch(0.63_0.27_304/0.15)] text-[oklch(0.63_0.27_304)] border border-[oklch(0.63_0.27_304/0.3)]";
  return "bg-[oklch(0.58_0.24_27/0.15)] text-[oklch(0.58_0.24_27)] border border-[oklch(0.58_0.24_27/0.3)]";
}

function scoreLabel(score: number): string {
  if (score > 0.7) return "Proficient";
  if (score >= 0.5) return "Developing";
  return "Beginner";
}

interface DomainCardProps {
  domain: DomainProficiency;
  index: number;
}

function DomainCard({ domain, index }: DomainCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pct = Math.round(domain.proficiencyScore * 100);

  return (
    <div
      data-ocid={`your_portfolio.item.${index + 1}`}
      className="card-interactive rounded-xl border border-border/50 bg-card overflow-hidden"
    >
      <button
        type="button"
        data-ocid={`your_portfolio.toggle.${index + 1}`}
        className="w-full flex items-center justify-between px-5 py-4 gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-primary" />
          </div>
          <span className="font-bold text-foreground truncate">
            {domain.domainName}
          </span>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${scoreBadgeClass(domain.proficiencyScore)}`}
          >
            {pct}% · {scoreLabel(domain.proficiencyScore)}
          </span>
          <ChevronRight
            className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
              isOpen ? "rotate-90" : ""
            }`}
          />
        </div>
      </button>

      {/* Expandable skill list */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: isOpen ? `${domain.skills.length * 56}px` : "0px" }}
      >
        <ul className="px-5 pb-4 space-y-2">
          {domain.skills.map((skill) => (
            <li
              key={skill}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-secondary/60 hover:bg-secondary transition-colors duration-150"
            >
              <Bookmark className="w-4 h-4 flex-shrink-0 text-[#3b82f6]" />
              <span className="text-sm text-foreground/90">{skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

interface YourPortfolioTabProps {
  onRefresh?: () => void;
}

export function YourPortfolioTab({ onRefresh }: YourPortfolioTabProps) {
  return (
    <div data-ocid="your_portfolio.panel" className="space-y-3 py-4">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Domain Skills Library
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Expand any domain to explore skills and track your progress
          </p>
        </div>
        {onRefresh && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            data-ocid="your_portfolio.refresh_button"
            onClick={onRefresh}
            className="gap-1.5 border-border/60 bg-secondary hover:bg-accent text-foreground"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {TRADING_DOMAINS.map((domain, i) => (
          <DomainCard key={domain.domainName} domain={domain} index={i} />
        ))}
      </div>
    </div>
  );
}
